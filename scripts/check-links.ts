/**
 * Checks every internal link in content/docs, and the English link on each static Bangla page.
 *   missing page:   the path is not a docs page, app route, guide, blog post or file in public/
 *   missing anchor: the #fragment matches no heading or id on the target docs page
 *   redirect:       the link works but goes through a redirect in next.config.ts (warning only)
 * Runs as prebuild and exits 1 on any broken link.  --json: print the report as JSON.
 */
import { TUTORIALS } from "../src/lib/tutorials.ts";
import { DESIGNER_GUIDES } from "../src/lib/designer-guides.ts";
import { TEACHER_GUIDES } from "../src/lib/teacher-guides.ts";
import { CHROME_GUIDES } from "../src/lib/chrome-guides.ts";
import { HR_GUIDES } from "../src/lib/hr-guides.ts";
import { MARKETER_GUIDES } from "../src/lib/marketer-guides.ts";
import { MICROSOFT_GUIDES } from "../src/lib/microsoft-guides.ts";
import { blogPosts } from "../src/data/blog-posts.ts";
import { englishPathFor } from "../src/lib/i18n/english-path.ts";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, posix } from "node:path";

const DOCS_DIR = "content/docs";

interface Problem {
  file: string;
  line: number;
  link: string;
  reason: string;
}

function walk(dir: string, ext: string): string[] {
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(ext))
    .map((f) => join(dir, f));
}

/** Docs URL -> source file, e.g. /docs/foundations/claude-md -> content/docs/foundations/claude-md.mdx */
const docsPages = new Map<string, string>();
for (const file of walk(DOCS_DIR, ".mdx")) {
  const slug = file.slice(DOCS_DIR.length + 1, -".mdx".length).replace(/(^|\/)index$/, "");
  docsPages.set(slug ? `/docs/${slug}` : "/docs", file);
}

/** Static app routes from src/app (route groups in parentheses drop out of the URL). */
const routes = new Set<string>(docsPages.keys());
for (const file of walk("src/app", "page.tsx")) {
  const segments = dirname(file).split("/").slice(2).filter((s) => !/^\(.*\)$/.test(s));
  if (segments.some((s) => s.startsWith("["))) continue;
  routes.add("/" + segments.join("/"));
}

/** Dynamic routes whose slugs live in data files. */
const guideRoutes: Array<[string, Record<string, { slug?: string }>]> = [
  ["/tutorials", TUTORIALS],
  ["/for-designers", DESIGNER_GUIDES],
  ["/for-teachers", TEACHER_GUIDES],
  ["/for-chrome", CHROME_GUIDES],
  ["/for-hr", HR_GUIDES],
  ["/for-marketers", MARKETER_GUIDES],
  ["/for-microsoft", MICROSOFT_GUIDES],
];
for (const [prefix, guides] of guideRoutes) {
  for (const [key, guide] of Object.entries(guides)) {
    routes.add(`${prefix}/${guide.slug ?? key}`);
  }
}
for (const post of blogPosts) routes.add(`/blog/${post.slug}`);

/** Redirect sources in next.config.ts, which resolve but cost a hop. */
const nextConfig = readFileSync("next.config.ts", "utf8");
const redirects = new Map<string, string>();
for (const m of nextConfig.matchAll(/source:\s*'([^']+)',\s*\n\s*destination:\s*'([^']+)'/g)) redirects.set(m[1], m[2]);
for (const m of nextConfig.matchAll(/\['(\/[^']+)',\s*'([^']+)',\s*'[^']+'\]/g)) redirects.set(m[1], m[2]);

/** github-slugger rules, which Fumadocs uses for heading ids. */
function slugify(heading: string): string {
  return heading
    .replace(/`/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_~]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, "")
    .replace(/ /g, "-");
}

/** Yields each line outside fenced code blocks, with its 1-based number. */
function* proseLines(text: string): Generator<[number, string]> {
  let inFence = false;
  for (const [i, line] of text.split("\n").entries()) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) yield [i + 1, line];
  }
}

const anchorCache = new Map<string, Set<string>>();
function anchorsOf(file: string): Set<string> {
  const cached = anchorCache.get(file);
  if (cached) return cached;
  const out = new Set<string>();
  const seen = new Map<string, number>();
  for (const [, line] of proseLines(readFileSync(file, "utf8"))) {
    const h = line.match(/^#{1,6}\s+(.*?)\s*$/);
    if (h) {
      const custom = h[1].match(/\[#([^\]]+)\]\s*$/);
      if (custom) out.add(custom[1]);
      else {
        const slug = slugify(h[1]);
        const n = seen.get(slug) ?? 0;
        seen.set(slug, n + 1);
        out.add(n === 0 ? slug : `${slug}-${n}`);
      }
    }
    for (const m of line.matchAll(/\bid=["']([^"']+)["']/g)) out.add(m[1]);
  }
  anchorCache.set(file, out);
  return out;
}

function linksIn(line: string): string[] {
  const prose = line.replace(/`[^`]*`/g, "");
  const links = [
    ...[...prose.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((m) => m[1]),
    ...[...prose.matchAll(/\b(?:href|src|image)=\{?["'`]([^"'`]+)["'`]/g)].map((m) => m[1]),
  ];
  const fm = prose.match(/^image:\s*["']?([^"'\s]+)/);
  if (fm) links.push(fm[1]);
  return links.filter((l) => !/^[a-z][a-z0-9+.-]*:/i.test(l) && !l.startsWith("//"));
}

const errors: Problem[] = [];
const warnings: Problem[] = [];
let checked = 0;

for (const file of walk(DOCS_DIR, ".mdx").sort()) {
  for (const [line, text] of proseLines(readFileSync(file, "utf8"))) {
    for (const link of linksIn(text)) {
      checked++;
      const [rawPath, fragment = ""] = link.split("#", 2);
      let path = rawPath.split("?")[0];
      let target: string | undefined;

      if (path === "") target = file;
      else {
        if (!path.startsWith("/")) {
          path = posix.normalize(posix.join("/docs", dirname(file.slice(DOCS_DIR.length + 1)), path));
        }
        path = path.replace(/\/+$/, "") || "/";
        const publicFile = join("public", path);
        if (/\.mdx?$/.test(path)) {
          errors.push({ file, line, link, reason: "links to a source file, use the page URL" });
          continue;
        } else if (existsSync(publicFile) && statSync(publicFile).isFile()) {
          // Static asset.
        } else if (docsPages.has(path)) target = docsPages.get(path);
        else if (routes.has(path)) {
          // App route; its anchors are not checked.
        } else if (redirects.has(path)) {
          const dest = redirects.get(path)!.split("?")[0];
          warnings.push({ file, line, link, reason: `redirects to ${dest}` });
          target = docsPages.get(dest);
        } else {
          errors.push({ file, line, link, reason: "missing page" });
          continue;
        }
      }

      if (fragment && target && !anchorsOf(target).has(fragment)) {
        errors.push({ file, line, link, reason: "missing anchor" });
      }
    }
  }
}

/** "Read in English" on every static Bangla page must open a real page. */
for (const route of routes) {
  const english = englishPathFor(route);
  if (english === null) continue;
  checked++;
  if (!routes.has(english)) errors.push({ file: "src/lib/i18n/english-path.ts", line: 1, link: english, reason: `no English page for ${route}` });
}

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ checked, errors, warnings }, null, 2));
} else {
  const show = (p: Problem) => `  ${p.file}:${p.line}  ${p.link}  (${p.reason})`;
  if (warnings.length) console.log(`Links through a redirect:\n${warnings.map(show).join("\n")}`);
  if (errors.length) console.error(`Broken internal links:\n${errors.map(show).join("\n")}`);
  console.log(`check:links: ${checked} internal links, ${errors.length} broken, ${warnings.length} via redirect.`);
}
if (errors.length) process.exit(1);
