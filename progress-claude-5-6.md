---
created: 2026-12-22
type: plan
status: complete
tags: [ccg, claude-5-6, long-task, site-factory]
---

# CCG update for Opus 5.6 and Sonnet 5.6

```text
TASK:   claudecodeguide.dev names Opus 5.6 and Sonnet 5.6 as current wherever it names a 5.5 model as current, with the verified prices, defaults and v2.1.354 catches.
OUTPUT: https://claudecodeguide.dev, through a PR on mshadmanrahman/claudecode-guide; change list at factory/changes/2026-12-22-claude-5-6.md
CHECKS: 1. python3 factory/check-5-6.py exits 0 (no "Opus 5.5", "Sonnet 5.5", claude-opus-5-5, claude-sonnet-5-5 in content/docs or src/components except lines marked factory:allow-5.5).
        2. npm run build exits 0 (prebuild runs check:bn and check:links).
        3. Factory link gate green on the PR.
        4. curl of live /docs/foundations/model-selection and /docs/foundations/changelog finds "claude-opus-5-6" and "2.1.354".
SCOPE:  _opensource/claudecode-guide only. src/data/blog-posts.ts and src/data/youtube-videos.ts untouched. content/docs-bn updates via bn-sync, never by hand.
LIMIT:  Shadman OKs the change list before any edit; ask before merging to main. 3 build attempts per phase, then stop and report.
```

Builder: Claude helpers (Shadman, 2026-12-22), not Antigravity.

## Verified facts (read 2026-12-22 from platform.claude.com models/overview, pricing, release-notes; Claude Code CHANGELOG 2.1.354)

- Opus 5.6: `claude-opus-5-6`, $4 in / $20 out per MTok (same as Opus 5.5), 1M context, 128K output, Oct 2026 cutoff, default effort medium, thinking adaptive always on. Batch $2/$10. Fast mode $8/$40. Requires 30-day retention unless ZDR-eligible. Code for 5.5 can break if it edits system prompt, tools or earlier messages; thinking summaries arrive after reasoning ends.
- Sonnet 5.6: `claude-sonnet-5-6`, $2 / $10, 1M context, 128K output, Oct 2026 cutoff. Thinking always on, default effort medium (Sonnet 5.5 defaulted to high). Code that turns thinking off breaks.
- Cache hit: Opus 5.6 and 5.5 $0.20; Sonnet 5.6 and 5.5 $0.10.
- No Haiku 5.6. Haiku 5.5 stays current. Fable 5.2 still top tier ($8/$40).
- Anthropic's own advice: start with Opus 5.6 for most workloads; Fable 5.2 when Opus 5.6 at higher effort falls short.
- Claude Code 2.1.354: Opus 5.6 and Sonnet 5.6 are the default Opus/Sonnet on most plans and providers. Saved 5.5 picks move to 5.6; model IDs in settings stay; go back with `/model claude-opus-5-5`. Effort starts at medium on both; saved effort or auto-compact window for 5.5 does not carry over (`/effort`, `/autocompact`). Enterprise: 5.6 off until an admin enables it, default stays Opus 5.5. Fast mode sessions stay on Opus 5.5 where Opus 5.6 can't run fast. Not on Bedrock Mantle yet. Foundry default is Sonnet 5.6. Claude apps gateway stays on 5.5 until admin lists 5.6.

## Starting results (2026-12-22)

1. CHECK 1: FAIL, 108 lines in 28 files.
2. CHECK 2: PASS, npm run build exit 0. bn-sync 5/5 docs in sync. A stale Bangla page only warns (fails only with --strict, not used by prebuild); bn-sync.yml re-translates on push to main.
3. CHECK 3: FAIL, no PR open.
4. CHECK 4: FAIL, both live pages lack claude-opus-5-6 and 2.1.354.

## Phases

1. Change list: helper reads all 28 files plus the 6 extra hits, writes factory/changes/2026-12-22-claude-5-6.md. Result: file exists, every CHECK 1 hit has a line (edit or allow).
2. Shadman OKs the change list.
3. Build A: content/docs/foundations core pages + changelog. CHECK 1 hits in foundations = 0, CHECK 2 green.
4. Build B: content/docs/comparisons, patterns, workflows. CHECK 1 hits there = 0, CHECK 2 green.
5. Build C: src/components mocks. CHECK 1 = 0, CHECK 2 green.
6. Branch, PR, gate green (CHECK 3), merge after Shadman's yes, curl live (CHECK 4).

## Log
- 2026-12-22: Phase 1 change list drafted: SWAP 70, REWRITE 16, KEEP 23, ADD 3, factory/changes/2026-12-22-claude-5-6.md
- 2026-12-22: Shadman OK'd the change list as drafted (KEEPs stay credited to 5.5). Branch feat/claude-5-6. Build A, B, C run in parallel helpers; helpers do not run npm run build, the manager does.
- 2026-12-22: Build C done: 6 files edited, components hits 0. tsc before 0 errors, after 0 errors. No deviation (change list had SWAPs only in components, no KEEP/REWRITE, so no factory:allow-5.5 markers added).
- 2026-12-22: Build B done: 8 files edited, comparisons/patterns/workflows hits 0. No deviation; vs-deepseek had 5 Opus hits (not 6), vs-glm 8 (not 9), same lines as the list.
- 2026-12-22: Manager verified Build C: 6 files, 15 lines, all name swaps, components hits 0 (check-5-6.py). Waiting on A and B before the build.
- 2026-12-22: Manager verified Build B: 8 files, 25 lines, hits 0, 5 allow markers on prose lines (none in code or tables). 5.6 'thinking always on' claims match models/overview 'Adaptive (always on)'. Waiting on A.
- 2026-12-22: Build A done: 15 files edited, foundations hits 0. Deviations: frontmatter KEEP lines (working-with-claude-5 L6,7,10,11) use YAML comment "# factory:allow-5.5"; table-row marks sit inside the last cell; extra allow marks on model-selection upgrade lines naming 5.5 and fast-mode L43 and L19; 2.1.353 has MCP-skills GA and a few small items, none added per list.
- 2026-12-22: Manager verified Build A (15 foundations files). After all builds: CHECK 1 PASS (0 lines in 0 files, exit 0). CHECK 2 PASS (npm run build exit 0; check:links 234 internal links, 0 broken; bn-sync warns docs/foundations/what-is-claude-code stale, expected, bn-sync.yml fixes on push). 29 files changed, +144 -114. 0 factory:allow markers leak into .next HTML (3512 files scanned).
- 2026-12-22: CHECK 4 gap: model-selection.mdx never listed model IDs, so "claude-opus-5-6" can't appear there as built. Proposed to Shadman: add one line with the pin IDs (claude-opus-5-6, claude-sonnet-5-6) next to the rollback bullet, rather than change CHECK 4. Waiting on his call.
- 2026-12-22: Shadman OK'd the pin-ID line. Added it to model-selection (list intro now 'What changes:'). CHECK 1 PASS, CHECK 2 PASS (build exit 0, 234 links 0 broken), built model-selection has claude-opus-5-6. Commit e039689 on feat/claude-5-6, pushed. PR https://github.com/mshadmanrahman/claudecode-guide/pull/32 open: 1 check passing, 2 pending (CHECK 3 not yet). Next: gate green -> Shadman's yes -> merge -> bn-sync runs -> curl live (CHECK 4).
- 2026-12-22: Gate green. Squash-merged PR 32 as 6aee021. CHECK 4 PASS: live model-selection (200) has claude-opus-5-6 x2 and the Upgrading section, live changelog (200) has 2.1.354 x18, no marker leak. Live 90s after merge.
