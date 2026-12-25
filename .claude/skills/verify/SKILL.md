---
name: verify
description: Use Claude Code Guide the way a visitor would, in a real browser, before saying a change is done. Run after any change to pages, components, data or styles, and before every commit, merge or deploy of this repo.
---

# Verify Claude Code Guide

From the repo folder, run:

```bash
node .claude/skills/verify/verify.mjs
```

It takes about one minute, starts and stops its own server, and leaves the live site alone. Exit 0 means every check passed.

## What it does

1. On a computer and a phone, it goes from the home page to marketers, teachers and designers, opens a guide, fills in a blank and copies the prompt. The copied text must hold what the reader typed.
2. On a phone, it goes from the Bangla home page to each Bangla job page and opens a guide.
3. It opens every page in the sitemap. Each must answer.
4. It tries made-up guides, which must be refused.
5. It fails on any page error or a phone page wider than the screen.

## Rules

1. If a check fails, fix the site and run the whole script again. Do not loosen the check to get a pass.
2. If you add or change something a visitor uses, add a step for it in `verify.mjs`. Then break it on purpose once, and confirm the step fails.
3. The script covers the main paths only. Also open the page you changed and try the edge cases: empty, very long, wrong input, 390px wide.
4. Report the pass and fail counts from this run, plus anything you did not check.

## Good to know

- It checks the production build, because the dev server dropped pages at random on a busy computer.
- It needs a browser. If it says there is none, such as in a new cloud session, run `npx playwright install --with-deps chromium` and try again.
- GitHub runs it on every pull request too, as the `verify` job in `.github/workflows/pr-gate.yml`.
- It cannot tell whether a fact is true. Check facts about Claude, Codex or Gemini against the maker's own page.
