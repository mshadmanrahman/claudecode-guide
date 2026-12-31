/**
 * Writes src/data/content-dates.json: when each page was first published and when its words last
 * changed, read from git history. The sitemap (lastmod) and the Article JSON-LD use it.
 *
 * A change counts only when letters or digits change, so formatting and punctuation sweeps do not
 * make a page look new. Frontmatter counts for its title and description only.
 * Needs full history. On a shallow clone it stops instead of writing wrong dates.
 *
 *   node --no-warnings scripts/content-dates.ts            # write the file
 *   node --no-warnings scripts/content-dates.ts --changed  # also print the paths whose date moved
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT = "src/data/content-dates.json";
type Dates = Record<string, { published: string; modified: string }>;

const git = (...args: string[]) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] });

if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
  console.error("content-dates: this clone is shallow. Run `git fetch --unshallow` first.");
  process.exit(2);
}

const words = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "");

/** Commits that touched a file, oldest first, as [hash, UTC date]. */
function commits(file: string): [string, string][] {
  return git("log", "--reverse", "--format=%H %cI", "--", file)
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [hash, iso] = line.split(" ");
      return [hash, new Date(iso).toISOString().slice(0, 10)];
    });
}

function show(hash: string, file: string): string | null {
  try {
    return git("show", `${hash}:${file}`);
  } catch {
    return null; // deleted in this commit
  }
}

const dates: Dates = {};
const last: Record<string, string> = {};

function record(path: string, text: string, day: string) {
  const now = words(text);
  if (last[path] === now) return;
  last[path] = now;
  dates[path] = { published: dates[path]?.published ?? day, modified: day };
}

/* ---- MDX pages: one file per page ---- */

function mdxText(source: string): string {
  const [, front = "", body = source] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const shown = front.split("\n").filter((l) => /^(title|description):/.test(l));
  return [...shown, body.replace(/^import .*$/gm, "")].join("\n");
}

for (const [dir, base] of [
  ["content/docs", "/docs"],
  ["content/docs-bn", "/bn/docs"],
  ["content/pm-pilot", "/pm-pilot/guide"],
]) {
  for (const file of readdirSync(dir, { recursive: true, encoding: "utf8" })) {
    if (!file.endsWith(".mdx")) continue;
    const slug = file.replace(/\.mdx$/, "").replace(/(^|\/)index$/, "");
    const path = slug ? `${base}/${slug}` : base;
    for (const [hash, day] of commits(`${dir}/${file}`)) {
      const source = show(hash, `${dir}/${file}`);
      if (source) record(path, mdxText(source), day);
    }
  }
}

/* ---- Pages kept as records in a TypeScript file ---- */

/** Splits a data file into its records: `  "slug": { ... }` or `  { slug: "slug", ... }`. */
function records(source: string): Record<string, string> {
  const found: Record<string, string> = {};
  for (const m of source.matchAll(/^ {2}(?:["']?([a-z0-9-]+)["']?: )?\{\n([\s\S]*?)^ {2}\},?$/gm)) {
    const slug = m[1] ?? m[2].match(/^ {4}slug: ["']([a-z0-9-]+)["']/m)?.[1];
    if (slug) found[slug] = m[2];
  }
  return found;
}

/** [files, oldest location first; the last one is current] -> site path */
const DATA: [string[], string][] = [
  [["src/app/(home)/tutorials/[slug]/page.tsx", "src/lib/tutorials.ts"], "/tutorials"],
  [["src/lib/designer-guides.ts"], "/for-designers"],
  [["src/lib/teacher-guides.ts"], "/for-teachers"],
  [["src/lib/marketer-guides.ts"], "/for-marketers"],
  [["src/lib/hr-guides.ts"], "/for-hr"],
  [["src/lib/chrome-guides.ts"], "/for-chrome"],
  [["src/lib/microsoft-guides.ts"], "/for-microsoft"],
  [["src/data/blog-posts.ts"], "/blog"],
];

for (const [files, base] of DATA) {
  for (const file of files) {
    for (const [hash, day] of commits(file)) {
      for (const [slug, text] of Object.entries(records(show(hash, file) ?? ""))) record(`${base}/${slug}`, text, day);
    }
  }
  const current = records(readFileSync(files.at(-1)!, "utf8"));
  if (Object.keys(current).length === 0) throw new Error(`content-dates: no records found in ${files.at(-1)}`);
  for (const path of Object.keys(dates)) {
    if (path.startsWith(`${base}/`) && !current[path.slice(base.length + 1)]) delete dates[path];
  }
}

/* ---- Write ---- */

let before: Dates = {};
try {
  before = JSON.parse(readFileSync(OUT, "utf8"));
} catch {
  // first run
}
const sorted: Dates = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync(OUT, `${JSON.stringify(sorted, null, 2)}\n`);
if (process.argv.includes("--changed")) {
  for (const [path, d] of Object.entries(sorted)) if (before[path]?.modified !== d.modified) console.log(path);
} else {
  console.log(`content-dates: ${Object.keys(sorted).length} pages`);
}
