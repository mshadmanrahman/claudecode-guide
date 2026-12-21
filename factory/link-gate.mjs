#!/usr/bin/env node
/**
 * Broken-link gate for a built Claude Code Guide.
 *
 * Reads the sitemap from --target (a local `next start` in CI), fetches every page it lists,
 * collects every internal <a href> on those pages, and requests each distinct target once.
 *   red:   a sitemap page or a linked internal page answers 4xx/5xx, or the request fails
 *   green: every sitemap page and every internal link resolves (redirects followed)
 * External links are not checked: other people's sites going down must not block a PR.
 *
 * Exit 0 green, 1 red, 2 the gate could not run (no sitemap, server down).
 * Usage: node factory/link-gate.mjs --target http://localhost:3000 [--concurrency 8] [--report out.json]
 */
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CANONICAL = "https://claudecodeguide.dev";
const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const target = (opt("target") ?? "http://localhost:3000").replace(/\/$/, "");
const concurrency = Number(opt("concurrency") ?? 8);
const reportPath = opt("report") ?? "factory/out/link-report.json";

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');

/** Internal href -> path on the target, or null for external, mailto, hash-only and similar. */
function internalPath(href, fromPath) {
  if (!href || href.startsWith("#") || /^(mailto|tel|javascript|data):/i.test(href)) return null;
  let u;
  try {
    u = new URL(href, CANONICAL + fromPath);
  } catch {
    return null;
  }
  if (u.origin !== CANONICAL && u.origin !== target) return null;
  return u.pathname || "/";
}

async function get(path) {
  try {
    const res = await fetch(target + path, { redirect: "follow", headers: { "user-agent": "factory-link-gate" } });
    const body = (res.headers.get("content-type") ?? "").includes("text/html") ? await res.text() : "";
    return { status: res.status, body };
  } catch (e) {
    return { status: 0, body: "", error: e.message };
  }
}

async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]);
    }),
  );
}

const problems = [];
const started = Date.now();

const sitemap = await get("/sitemap.xml");
if (sitemap.status !== 200) {
  console.error(`gate could not run: /sitemap.xml answered ${sitemap.status} ${sitemap.error ?? ""}`);
  process.exit(2);
}
const sitemapText = await (await fetch(target + "/sitemap.xml")).text();
const pages = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => internalPath(decode(m[1]).trim(), "/"));
if (pages.length === 0 || pages.includes(null)) {
  console.error("gate could not run: sitemap is empty or lists a URL off this site");
  process.exit(2);
}

// path -> pages that link to it
const linkedFrom = new Map();
const pageStatus = new Map();
await pool(pages, concurrency, async (path) => {
  const { status, body, error } = await get(path);
  pageStatus.set(path, status);
  if (status === 0 || status >= 400) {
    problems.push({ kind: "sitemap page", path, from: "/sitemap.xml", problem: error ?? `HTTP ${status}` });
    return;
  }
  for (const m of body.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    const to = internalPath(decode(m[1]), path);
    if (!to) continue;
    if (!linkedFrom.has(to)) linkedFrom.set(to, new Set());
    linkedFrom.get(to).add(path);
  }
});

const toCheck = [...linkedFrom.keys()].filter((p) => !pageStatus.has(p));
await pool(toCheck, concurrency, async (path) => {
  const { status } = await get(path);
  pageStatus.set(path, status);
});
for (const [to, from] of linkedFrom) {
  const status = pageStatus.get(to);
  if (status === 0 || status >= 400) {
    problems.push({ kind: "broken link", path: to, from: [...from].slice(0, 3).join(", "), problem: `HTTP ${status}`, pages: from.size });
  }
}

const green = problems.length === 0;
const secs = Math.round((Date.now() - started) / 1000);
const lines = [
  `## Link gate: ${green ? "GREEN" : "RED"}`,
  "",
  `${pages.length} sitemap pages fetched, ${linkedFrom.size} distinct internal links followed, ${secs}s.`,
  "",
  green
    ? "No broken internal links."
    : ["| Kind | Target | Linked from | Problem |", "|---|---|---|---|", ...problems.map((p) => `| ${p.kind} | \`${p.path}\` | ${p.from}${p.pages > 3 ? ` (+${p.pages - 3} more)` : ""} | ${p.problem} |`)].join("\n"),
];
const summary = lines.join("\n");
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
mkdirSync(dirname(reportPath), { recursive: true });
writeFileSync(reportPath, JSON.stringify({ green, pages: pages.length, links: linkedFrom.size, problems }, null, 2));
process.exit(green ? 0 : 1);
