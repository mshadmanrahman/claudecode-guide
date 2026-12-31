<div align="center">

<img src="public/hero.png" alt="Claude Code Guide" width="800" />

<br />
<br />

# Claude Code Guide

**Free, open guides to Claude and Claude Code, for people who use them at work.**

Pick your job, copy a prompt, leave with finished work. Developers get the full Claude Code docs.

[![Live Site](https://img.shields.io/badge/claudecodeguide.dev-000?style=for-the-badge&logo=vercel&logoColor=white)](https://claudecodeguide.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=for-the-badge)](https://github.com/mshadmanrahman/claudecode-guide/pulls)
[![Stars](https://img.shields.io/github/stars/mshadmanrahman/claudecode-guide?style=for-the-badge&logo=github)](https://github.com/mshadmanrahman/claudecode-guide/stargazers)

</div>

---

**The guide lives at [claudecodeguide.dev](https://claudecodeguide.dev).** Nothing to install, no account, no paywall. This repo holds the content and the site.

It is independent and not made by Anthropic. Facts about plans, prices and features are checked against official sources.

## Start here

| You are | Start with |
|---|---|
| New to Claude | [Start here](https://claudecodeguide.dev/start) |
| New to Claude Code | [What is Claude Code?](https://claudecodeguide.dev/docs/foundations/what-is-claude-code), then the [9-step setup guide](https://claudecodeguide.dev/guide) |
| Moving from ChatGPT | [Coming from ChatGPT](https://claudecodeguide.dev/tutorials/coming-from-chatgpt) |
| Worried about your data | [What is safe to paste into Claude](https://claudecodeguide.dev/tutorials/what-is-safe-to-paste) |
| Reading in Bangla | [বাংলা সংস্করণ](https://claudecodeguide.dev/bn) |

## Guides by job

The job guides start in the normal Claude app. You don't need a terminal or any code.

| Job | Guides |
|---|---|
| [Teachers](https://claudecodeguide.dev/for-teachers) | Lesson plans, quizzes, rubrics, student feedback, parent emails |
| [Marketers](https://claudecodeguide.dev/for-marketers) | Brand voice, social posts, blog posts, email campaigns, ad copy, market research |
| [HR teams](https://claudecodeguide.dev/for-hr) | Job descriptions, interview questions, onboarding plans, policies, exit interviews |
| [Designers](https://claudecodeguide.dev/for-designers) | Briefs, heuristic evaluation, research synthesis, Figma handoff, Git for designers |
| [Word, Excel and PowerPoint users](https://claudecodeguide.dev/for-microsoft) | Documents, formulas, data analysis, slides, Outlook emails |
| [Chrome users](https://claudecodeguide.dev/for-chrome) | Page summaries, Gmail, Google Docs, research |
| [Product managers](https://claudecodeguide.dev/docs/frameworks/for-pms) | PRDs, roadmap updates, discovery readouts, stakeholder briefs |

There are also [step-by-step tutorials](https://claudecodeguide.dev/tutorials), each ending in one finished thing.

## Claude Code docs

| Section | Good first pages |
|---|---|
| Foundations | [CLAUDE.md](https://claudecodeguide.dev/docs/foundations/claude-md), [context window](https://claudecodeguide.dev/docs/foundations/context-window), [permissions](https://claudecodeguide.dev/docs/foundations/permissions), [usage limits](https://claudecodeguide.dev/docs/foundations/usage-limits), [troubleshooting](https://claudecodeguide.dev/docs/foundations/troubleshooting) |
| Patterns | [Skills](https://claudecodeguide.dev/docs/patterns/skills), [hooks](https://claudecodeguide.dev/docs/patterns/hooks), [subagents](https://claudecodeguide.dev/docs/patterns/agents), [MCP servers](https://claudecodeguide.dev/docs/patterns/mcp-servers), [git worktrees](https://claudecodeguide.dev/docs/patterns/git-worktrees) |
| Workflows | [Jira ticket to pull request](https://claudecodeguide.dev/docs/workflows/turn-a-jira-ticket-into-a-working-pr), [review before pushing](https://claudecodeguide.dev/docs/workflows/review-your-branch-before-pushing), [CI/CD](https://claudecodeguide.dev/docs/workflows/ci-cd), [team adoption](https://claudecodeguide.dev/docs/workflows/team-adoption) |
| Comparisons | [Cursor](https://claudecodeguide.dev/docs/comparisons/vs-cursor), [Copilot](https://claudecodeguide.dev/docs/comparisons/vs-copilot), [Codex](https://claudecodeguide.dev/docs/comparisons/vs-codex), [Gemini CLI](https://claudecodeguide.dev/docs/comparisons/vs-gemini-cli), [Pro vs Max](https://claudecodeguide.dev/docs/comparisons/pro-vs-max) |
| Templates | [Ready-made CLAUDE.md files](https://claudecodeguide.dev/docs/templates) for Next.js, Python, monorepos and PM workspaces |

Reading with an AI tool? The site has an [llms.txt](https://claudecodeguide.dev/llms.txt).

---

## What went wrong and what I learned

One variable called `heroDescription` fed the homepage meta description, the OG tags, the Twitter card, and the WebSite JSON-LD at once. It mentioned Excel and PowerPoint, because at one point the site covered those.

Perplexity ingested that string as the site's entity record. Not as a page description, as the answer to what this site is. From then on it routed the site away from its own core queries. The benchmark confirmed it: absent from "how to use claude code", absent from "claude code memory system CLAUDE.md", absent from "claude code guide tips best practices". Personal blogs were being cited for those instead, which ruled out an official-sources-only filter. Querying the brand directly returned the site with the wrong description attached.

The reason it survived every review is the part worth remembering. The hero copy visible on the page was hardcoded separately in JSX. Every human look at that page was correct. Only the machine-readable copy was wrong, and nobody reads meta tags with their eyes.

The fix split the variable so meta and JSON-LD carry their own string, then retitled the page whose Excel content caused the contamination so the next crawl would not redo it.

A smaller version of the same class: `public/hero.png` was deleted during the move to dynamic OG images and `README.md` still pointed at it. GitHub renders READMEs independently of the Next.js build, so no build and no CI could have caught it. The site was green and the front door of the repo was broken. If a file is referenced from somewhere your build system does not look, your build system will not tell you.

## Contributing

The guide is built with Next.js and Fumadocs. Every article is an `.mdx` file in `content/docs/`. If you can write Markdown, you can contribute.

**Ways to help:**

- **Fix a typo**: edit any `.mdx` file and open a PR
- **Suggest a topic**: open an issue
- **Add a template**: create a new `.mdx` in `content/docs/templates/`
- **Improve a demo**: DemoCard components are in `src/components/demo-card.tsx`

**To run the site locally:**

```bash
git clone https://github.com/mshadmanrahman/claudecode-guide.git
cd claudecode-guide
npm install
npm run dev
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.

**Tech stack:**

| Layer | Tech |
|-------|------|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| Docs Engine | [Fumadocs](https://fumadocs.vercel.app) |
| Content | MDX with custom components |
| Styling | Tailwind CSS v4 |
| Fonts | Newsreader + Space Grotesk + Geist Mono |
| Hosting | [Vercel](https://vercel.com) |

## Support

If this guide helped you, give it a star. It helps others find it and keeps development going.

[![GitHub stars](https://img.shields.io/github/stars/mshadmanrahman/claudecode-guide?style=social)](https://github.com/mshadmanrahman/claudecode-guide/stargazers)

[![Star History Chart](https://api.star-history.com/svg?repos=mshadmanrahman/claudecode-guide&type=Date)](https://star-history.com/#mshadmanrahman/claudecode-guide&Date)

---

## See Also

- **[pm-pilot](https://github.com/mshadmanrahman/pm-pilot)**: Claude Code configured for PMs. 25 skills out of the box.
- **[root-kg](https://github.com/mshadmanrahman/root-kg)**: Personal knowledge graph. Ask questions across all your notes, meetings, and emails.
- **[morning-digest](https://github.com/mshadmanrahman/morning-digest)**: Your morning briefed in 30 seconds. Calendar, email, Slack, and action items.
- **[discovery-md](https://github.com/mshadmanrahman/discovery-md)**: AI product discovery for PMs. From braindump to stakeholder one-pager.
- **[ceremonies](https://github.com/mshadmanrahman/ceremonies)**: Agile ceremonies that don't suck. Retros, estimation, team memory.
- **[bug-shepherd](https://github.com/mshadmanrahman/bug-shepherd)**: Zero-code bug triage for PMs. Reproduce and sync bugs without reading code.

---

## License

MIT. Use it, fork it, make it yours.

---

<div align="center">

**Built by [Shadman Rahman](https://shadmanrahman.substack.com)**
Product manager, designer by training. More on the [about page](https://claudecodeguide.dev/about).

[Subscribe](https://shadmanrahman.substack.com) for new guides when they ship.

[Share on LinkedIn](https://www.linkedin.com/shareArticle?mini=true&url=https://claudecodeguide.dev&title=Claude%20Code%20Guide) &bull; [Share on X](https://twitter.com/intent/tweet?text=Free%20guides%20to%20Claude%20and%20Claude%20Code%2C%20by%20job.&url=https://claudecodeguide.dev)

</div>
