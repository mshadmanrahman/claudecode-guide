#!/usr/bin/env node
/**
 * Decides which factory issue an agent may work on next. The agent never picks for itself.
 *
 * Some factory repos are public, so anyone can open an issue. Only these count:
 *   - factory:sensor issues opened by GitHub Actions or the owner
 *   - factory:bug and factory:growth issues opened by the owner's account (Grok posts through it)
 * A growth issue needs two lines in its body:
 *   Page: /docs/comparisons/vs-claude-web
 *   Change: search-title | page-content
 * A search-title change waits until 28 days after the page's last title or description change.
 * When the title's age cannot be read from git (page built from a data file), the issue is
 * returned with titleAge "unknown" and the agent must check it before writing anything.
 * An issue labeled factory:needs-shadman was checked and handed back; it stays put.
 * An issue that already has a PR from the owner's account is left alone, whatever became of the PR.
 *
 * Prints JSON: { next, waiting, ignored }. `next` is null when there is nothing to do.
 * --apply also posts one comment on each held or malformed issue, saying why.
 *   node factory/pickup.mjs [--apply]
 * Same file in every factory repo, with pickup.test.mjs.
 * Uses GitHub's REST API only: Claude cloud sessions block GraphQL, which `gh issue` and `gh pr` need.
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

/** titleChangedAt(page) returns ms, or null when git cannot tell. */
export function decide(issues, prs, titleChangedAt, now) {
  const ready = [];
  const waiting = [];
  const ignored = [];
  for (const issue of [...issues].sort((a, b) => a.number - b.number)) {
    const labels = issue.labels.map((l) => l.name);
    const growth = labels.includes("factory:growth");
    const sensor = labels.includes("factory:sensor");
    const bug = labels.includes("factory:bug");
    if (!growth && !sensor && !bug) continue;
    const { number, title } = issue;
    const author = issue.author.login;
    if (author !== OWNER && (growth || bug || author !== BOT)) {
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
      ready.push({ number, title, type: bug ? "bug" : "sensor", createdAt: issue.createdAt });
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
        ready.push({ number, title, type: "growth", page, change, titleAge: "unknown", createdAt: issue.createdAt });
        continue;
      }
      const until = changed + HOLD_DAYS * DAY;
      if (now < until) {
        const d = (ms) => new Date(ms).toISOString().slice(0, 10);
        waiting.push({ number, title, kind: "hold", reason: `search title or description last changed ${d(changed)}; one change per ${HOLD_DAYS} days, so this waits until ${d(until)}` });
        continue;
      }
    }
    ready.push({ number, title, type: "growth", page, change, createdAt: issue.createdAt });
  }
  // Broken things before growth ideas, oldest first within each.
  const late = (i) => (i.type === "growth" ? 1 : 0);
  ready.sort((a, b) => late(a) - late(b) || a.number - b.number);
  const [next = null, ...queued] = ready;
  for (const q of queued) waiting.push({ number: q.number, title: q.title, kind: "queued", reason: "one issue per run" });
  return { next, waiting, ignored };
}

const run = (cmd, ...a) => execFileSync(cmd, a, { encoding: "utf8" });

function titleChangedAt(page) {
  const path = page.replace(/\/$/, "");
  const file = [`content${path}.mdx`, `content${path}/index.mdx`, `src/app${path}/page.tsx`].find((f) => existsSync(f));
  if (!file) return null;
  const secs = run("git", "log", "-1", "--format=%ct", "-G", "^[[:space:]]*(title|seoTitle|description):", "origin/main", "--", file).trim();
  return secs ? Number(secs) * 1000 : null;
}

/** REST names differ from what decide() reads: user, not author; "x[bot]", not "app/x"; merged is a date. */
const login = (user) => (user?.type === "Bot" ? `app/${user.login.replace(/\[bot\]$/, "")}` : (user?.login ?? "ghost"));
export const fromIssue = (i) => ({ number: i.number, title: i.title, body: i.body, author: { login: login(i.user) }, labels: i.labels, createdAt: i.created_at });
export const fromPr = (p) => ({ number: p.number, body: p.body, state: p.merged_at ? "MERGED" : p.state.toUpperCase(), author: { login: login(p.user) } });

function getAll(path) {
  const all = [];
  for (let page = 1; ; page++) {
    const rows = JSON.parse(run("gh", "api", `repos/{owner}/{repo}/${path}${path.includes("?") ? "&" : "?"}per_page=100&page=${page}`));
    all.push(...rows);
    if (rows.length < 100) return all;
  }
}

function main() {
  run("git", "fetch", "--quiet", "origin", "main");
  const list = (label) => getAll(`issues?state=open&labels=${encodeURIComponent(label)}`).filter((i) => !i.pull_request).map(fromIssue);
  const issues = [...new Map(["factory:sensor", "factory:bug", "factory:growth"].flatMap(list).map((i) => [i.number, i])).values()];
  const prs = getAll("pulls?state=all").map(fromPr);
  const result = decide(issues, prs, titleChangedAt, Date.now());
  if (process.argv.includes("--apply")) {
    for (const w of result.waiting.filter((x) => ["hold", "malformed"].includes(x.kind))) {
      const comments = getAll(`issues/${w.number}/comments`);
      if (comments.some((c) => c.user?.login === OWNER && c.body.includes(marker(w.kind)))) continue;
      run("gh", "api", `repos/{owner}/{repo}/issues/${w.number}/comments`, "-f", `body=Not started: ${w.reason}.\n\n${marker(w.kind)}`);
    }
  }
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
