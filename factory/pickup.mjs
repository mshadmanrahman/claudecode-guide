#!/usr/bin/env node
/**
 * Decides which factory issue an agent may work on next. The agent never picks for itself.
 *
 * This repo is public, so anyone can open an issue. Only these count:
 *   - factory:sensor issues opened by GitHub Actions or the owner
 *   - factory:growth issues opened by the owner's account (Grok posts through it)
 * A growth issue needs two lines in its body:
 *   Page: /docs/comparisons/vs-claude-web
 *   Change: search-title | page-content
 * A search-title change waits until 28 days after the page's last title or description change.
 * An issue labeled factory:needs-shadman was checked and handed back; it stays put.
 * An issue that already has a PR from the owner's account is left alone, whatever became of the PR.
 *
 * Prints JSON: { next, waiting, ignored }. `next` is null when there is nothing to do.
 * --apply also posts one comment on each held or malformed issue, saying why.
 *   node factory/pickup.mjs [--apply]
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const OWNER = "mshadmanrahman";
const BOT = "app/github-actions";
const HOLD_DAYS = 28;
const DAY = 86_400_000;
const CHANGES = ["search-title", "page-content"];
const marker = (kind) => `<!-- factory-pickup: ${kind} -->`;

const field = (body, name) => body.match(new RegExp(`^${name}:[ \\t]*(\\S+)[ \\t]*\\r?$`, "mi"))?.[1] ?? null;

/** titleChangedAt(page) returns ms, or null when the page has no known source file. */
export function decide(issues, prs, titleChangedAt, now) {
  const ready = [];
  const waiting = [];
  const ignored = [];
  for (const issue of [...issues].sort((a, b) => a.number - b.number)) {
    const labels = issue.labels.map((l) => l.name);
    const growth = labels.includes("factory:growth");
    const sensor = labels.includes("factory:sensor");
    if (!growth && !sensor) continue;
    const { number, title } = issue;
    const author = issue.author.login;
    if (author !== OWNER && (growth || author !== BOT)) {
      ignored.push({ number, reason: `opened by ${author}, not a trusted account` });
      continue;
    }
    if (labels.includes("factory:needs-shadman")) {
      waiting.push({ number, title, kind: "needs-shadman", reason: "checked once, waiting on Shadman; remove the label to retry" });
      continue;
    }
    const pr = prs.find((p) => p.author.login === OWNER && new RegExp(`\\bFixes #${number}\\b`, "i").test(p.body ?? ""));
    if (pr) {
      waiting.push({ number, title, kind: "has-pr", reason: `PR #${pr.number} is ${pr.state.toLowerCase()}` });
      continue;
    }
    if (!growth) {
      ready.push({ number, title, type: "sensor" });
      continue;
    }
    const page = field(issue.body ?? "", "Page");
    const change = field(issue.body ?? "", "Change")?.toLowerCase();
    if (!page || !/^\/[a-z0-9/-]*$/.test(page) || !CHANGES.includes(change)) {
      waiting.push({ number, title, kind: "malformed", reason: `needs a "Page: /path" line and a "Change: ${CHANGES.join(" or ")}" line` });
      continue;
    }
    if (change === "search-title") {
      const changed = titleChangedAt(page);
      if (changed === null) {
        waiting.push({ number, title, kind: "no-source", reason: `no source file found for ${page}, so the ${HOLD_DAYS}-day rule cannot be checked` });
        continue;
      }
      const until = changed + HOLD_DAYS * DAY;
      if (now < until) {
        const d = (ms) => new Date(ms).toISOString().slice(0, 10);
        waiting.push({ number, title, kind: "hold", reason: `search title or description last changed ${d(changed)}; one change per ${HOLD_DAYS} days, so this waits until ${d(until)}` });
        continue;
      }
    }
    ready.push({ number, title, type: "growth", page, change });
  }
  // Broken things before growth ideas, oldest first within each.
  ready.sort((a, b) => (a.type === b.type ? a.number - b.number : a.type === "sensor" ? -1 : 1));
  const [next = null, ...queued] = ready;
  for (const q of queued) waiting.push({ number: q.number, title: q.title, kind: "queued", reason: "one issue per run" });
  return { next, waiting, ignored };
}

const run = (cmd, ...a) => execFileSync(cmd, a, { encoding: "utf8" });

function titleChangedAt(page) {
  const file = [`content${page}.mdx`, `content${page}/index.mdx`].find((f) => existsSync(f));
  if (!file) return null;
  const secs = run("git", "log", "-1", "--format=%ct", "-G", "^(title|seoTitle|description):", "origin/main", "--", file).trim();
  return secs ? Number(secs) * 1000 : null;
}

function main() {
  run("git", "fetch", "--quiet", "origin", "main");
  const list = (label) => JSON.parse(run("gh", "issue", "list", "--state", "open", "--label", label, "--limit", "200", "--json", "number,title,body,author,labels"));
  const issues = [...new Map([...list("factory:sensor"), ...list("factory:growth")].map((i) => [i.number, i])).values()];
  const prs = JSON.parse(run("gh", "pr", "list", "--state", "all", "--author", OWNER, "--limit", "300", "--json", "number,body,state,author"));
  const result = decide(issues, prs, titleChangedAt, Date.now());
  if (process.argv.includes("--apply")) {
    for (const w of result.waiting.filter((x) => ["hold", "malformed", "no-source"].includes(x.kind))) {
      const { comments } = JSON.parse(run("gh", "issue", "view", String(w.number), "--json", "comments"));
      if (comments.some((c) => c.author.login === OWNER && c.body.includes(marker(w.kind)))) continue;
      run("gh", "issue", "comment", String(w.number), "--body", `Not started: ${w.reason}.\n\n${marker(w.kind)}`);
    }
  }
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
