# CLAUDE.md - Claude Code Guide

Documentation site at the root of the `claudecode-guide` repo.
Stack: Next.js 16, Fumadocs, Tailwind CSS 4, Vercel.
Live: https://claudecodeguide.dev

## Product and design direction

`PRODUCT.md` and `DESIGN.md` at the project root are the current, code-verified source of truth for audience, voice, and the visual system. Read them before changing tone, copy, or UI.

An earlier "Dub.co-inspired" redesign brief used to live in this file. It never matched what shipped (fonts, dark-mode background, and tone all diverged) and has been removed. Recover it from git history if you ever need it.

## Verify

Before you say a change is done, and before every commit, merge or deploy, run the verify skill in `.claude/skills/verify/SKILL.md`:

```
node .claude/skills/verify/verify.mjs
```

It uses the site the way a visitor would, in a real browser. If a check fails, fix the site, not the check.

GitHub runs the same check on every pull request. Merge one only when both `pr-gate` jobs, `gate` and `verify`, are green on its latest commit. Never merge while one is failing, still running or missing.

## Build Commands
```
npm run dev      # Dev server with Turbopack
npm run build    # Production build (runs check:bn and check:links first)
npm run check:links  # Fail on broken internal links in content/docs
vercel --prod    # Deploy to production
```

## Bangla pages (`/bn`)

Every tutorial and designer guide has a Bangla version in `src/lib/i18n/bn/`. Style rules: `src/lib/i18n/bn/STYLE.md`.

- To change English content, edit it as usual. On push to main, `.github/workflows/bn-sync.yml` has Claude re-translate the drifted pages and commits the result.
- To check drift locally, run `npm run check:bn`. It reports stale, missing and orphaned Bangla pages; add `--strict` to fail on any drift.
- To add a new tutorial or guide, ship the English page; the Action adds the Bangla version.
