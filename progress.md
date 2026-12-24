---
created: 2026-10-19
type: plan
status: in-progress
tags: [ccg, docs-watch, long-task]
---

```text
TASK:   Apply the 48 remaining UPDATE items to 13 CCG doc pages. Each edit is checked against the live code.claude.com page first, and the changelog.mdx edit gets committed too.
OUTPUT: content/docs/{foundations,patterns}/*.mdx (14 files), committed on main in the claudecode-guide repo
CHECKS: 1. Every one of the 48 items in progress.md is marked applied (with the live URL) or skipped (with a reason)
        2. `npm run build` exits 0, check:bn included
        3. The changed .mdx files contain 0 em dashes
        4. Shadman approves each file's diff before the commit
SCOPE:  Only the 14 .mdx files named above. Weekly file, Bangla pages and rest of repo read-only.
LIMIT:  Stop at 15 files' worth of diffs or 3 hours. Ask before committing, pushing, or editing a Bangla page if check:bn fails.
```

Source for weekly file: [[2026-10-19-learn]]. Not committed (working file).

## Log
- Baseline: build exit 0 (with changelog edit); changelog.mdx 0 em dashes; 0/48 items applied. Next: verify live pages.
- Live pages fetched (env-vars, settings-reference, prompt-caching, hooks, interactive-mode, sub-agents, desktop, mcp) and all 15 non-changelog claims confirmed. Note: env-vars still says fork mode is interactive-only; changelog 2.1.302 supersedes it.
- hooks.mdx: applied 31 (hooks#hooks-that-start-a-background-process), 32, 35, 38, 39 (changelog 2.1.299-2.1.302). Skipped 33, 34 (mod-only hooks, page covers settings hooks), 36 (28,000-level nesting limit, no reader hits it), 37 (plugin/mod hook delivery edge case). Next: mcp-servers.
- mcp-servers.mdx: applied 40, 41, 42, 43 (mcp, errors, env-vars), 45, 46 (changelog 2.1.299). Skipped 44 (connector-proxy redirects, admin detail) and 47 (cloud/RC protocol negotiation, no reader action). Next: which-interface.
- which-interface.mdx: applied 17, 18, 19, 20 (desktop#ssh-sessions), 22, 24 (vs-code + changelog 2.1.300/301). Skipped 21 (Claude Design is not on this surface map; notice is on changelog page) and 23 (Get more usage link, cosmetic). Next: agents.
- agents.mdx: applied 25, 26 (changelog 2.1.302; sub-agents#fork-the-current-conversation). Skipped 27, 28 (agent view is background sessions, not subagents) and 29 (mod hook). Next: remaining 9 pages.
- permissions.mdx: applied 7, 8, 9, 10 (changelog 2.1.299/2.1.302; permission-modes row for claude -p is stale vs 2.1.302). Next: session-lifecycle.
- session-lifecycle.mdx: applied 11, 13 (changelog 2.1.300). Skipped 12 (Workflow handoff resume in background sessions, page does not cover workflows). Next: environment-variables.
- environment-variables.mdx: applied 4, 5, 6 (env-vars + changelog 2.1.299/2.1.300); count 25 -> 28 in title, seoTitle, intro, heading. Next: shortcuts.
- shortcuts.mdx: applied 14 (interactive-mode#you-should-know-suggestions), 15 (changelog 2.1.301). Next: cost-optimization.
- context-window.mdx: applied 1 (prompt-caching, env-vars, changelog 2.1.290/2.1.302). Dropped the PreCompact/PostCompact part: not found on the saved hooks or prompt-caching pages.
- subagent-context-isolation.mdx: applied 16 (sub-agents line 1091).
- cost-optimization.mdx: applied 3 (changelog 2.1.299). Skipped 2 (Chrome instructions moved within the system prompt; automatic, no reader action).
- skills.mdx: applied 48 (changelog 2.1.299).
- headless-mode.mdx: applied 30 (changelog 2.1.301). All 48 items logged. Next: build + em-dash check.
- Build: npm run build exit 0, bn-sync 23/23 + 11/11 in sync. Em dashes: 0 in all 14 files. Next: per-file diff review.
