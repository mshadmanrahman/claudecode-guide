---
created: 2026-12-21
type: reference
status: in-progress
tags: [factory, pr-gate, links]
---

# Factory gate

Since 2026-12-24 the daily Claude job merges its own pull request when every check is green, confirms the change on the live site and closes the issue. It pings Shadman only when something needs him. A red or missing check is never merged. Pull requests from anyone else still wait for Shadman.

## The loop

1. Every night at 04:37 UTC, `sensor.yml` crawls https://claudecodeguide.dev and opens one issue per broken internal link or failing sitemap page, labeled `factory:sensor` and `factory:broken-link`.
2. An agent opens one PR that says `Fixes #N`.
3. `pr-gate.yml` builds the PR and runs the link gate against it. If it is green, the job merges it.
4. The next night the sensor checks again and closes the issue once the link works.

## Growth issues

Grok watches the search numbers. When a page needs work it opens an issue labeled `factory:growth`, with two lines the picker reads:

```text
Page: /docs/comparisons/vs-claude-web
Change: search-title
```

`Change` is `search-title` or `page-content`. One change per issue. Something broken or wrong gets the label `factory:bug` instead and needs no such lines. This repo is public, so traffic numbers stay out of issues and pull requests.

A daily Claude job runs `node factory/pickup.mjs --apply` and works on the one issue it returns, or stops. The picker ignores issues from any account but the owner's (and GitHub Actions for sensor issues). It holds a `search-title` change until 28 days after the last one on that page. If the advice is wrong, Claude comments why, adds `factory:needs-shadman` and opens no PR. Remove that label to have it tried again.

A link that never answered (timeout, reset) is unsure: it neither opens nor closes an issue.

## Files

| File | What it does |
|---|---|
| `.github/workflows/pr-gate.yml` | On every PR into main: `npm ci`, build (the prebuild runs `check:links` and `check:bn`), serve, then the link gate |
| `link-gate.mjs` | Fetches every sitemap page from a running site, follows every internal link once, fails on any 4xx, 5xx or no answer |
| `faults.json` | 5 known-bad changes the gate must catch |
| `drill.mjs` | Plants each fault in a scratch worktree, builds, serves, runs the gate, writes `DRILL.md` |
| `sensor-links.mjs` | Nightly sensor: runs the link gate against the live site and writes findings |
| `pickup.mjs` | Decides which issue the daily Claude job may work on; tests in `pickup.test.mjs` |
| `sensor-sync.mjs` | Turns findings into GitHub issues and closes them when the sensor stops seeing the problem |

## Run it

```bash
node factory/link-gate.mjs --target http://localhost:3000
```

```bash
node factory/drill.mjs --workdir /tmp/drill-ccg
```

```bash
node factory/sensor-links.mjs && node factory/sensor-sync.mjs
```

External links are not checked. The gate exits 0 green, 1 red, 2 when it could not run.
