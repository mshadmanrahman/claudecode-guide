# Growth plan

How the site earns readers. Kept short on purpose, and free of traffic figures: this repository is public.

## The goal

Be the page a working person finds when they ask how to use Claude for their job, and leave them with finished work. Developers who use Claude Code are served too, but the site leads with jobs.

## What gets built

1. **Job pages that answer first.** Each job hub and job tutorial answers its title in two or three sentences, then gives a prompt that works in the normal Claude app.
2. **Two pages every reader needs:** "Give Claude a whole task" and "What is safe to paste into Claude". Link them from every job page near the first prompt.
3. **Facts that stay true.** Plans, prices and features are checked against official sources and dated. When a fact changes, fix it everywhere it appears, not only on the page that was reported.
4. **Bangla first steps.** `/bn` says what ক্লড (Claude) is, whether it is free and how to pay from Bangladesh before anything else.
5. **Technical hygiene.** Every route in the sitemap, a canonical on every page, real modification dates, no broken internal links (`npm run check:links`).

## How a page is written

- Title close to what people search, and kept once a page ranks. Add the answer; do not rename the topic.
- First two or three sentences answer the question in the title.
- One prompt the reader can copy, then what to check in the result.
- Caveats where the reader meets them: paid plan, rolling out, needs a terminal.
- A "checked" date only where the facts were checked that day.

## What this plan refuses

- Invented numbers, quotes, users or testimonials.
- Hype words and clickbait titles.
- Sending beginners to third-party tools by star rating.
- Changing the address of a page that already exists.

## Distribution

Organic search, the author's own writing, and links people share. Every page has share text built around the site line: "Claude for the job you already do."
