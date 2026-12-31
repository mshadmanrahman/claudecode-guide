import { SITE_URL } from "@/lib/schema";
import { sitePages } from "@/lib/site-index";

export const dynamic = "force-static";

/** Pages with no Markdown copy of their own that a reader's assistant should still know about. */
const START_HERE = [
  ["/", "Home", "Pick a job, copy a prompt, leave with finished work."],
  ["/start", "Start here", "Which Claude to use for your job, with nothing to install for office work."],
  ["/bn", "বাংলা", "What Claude is, what it costs and where to start, in Bangla."],
  ["/certification", "Claude certification", "The Claude exams: prices, format and booking."],
  ["/pm-pilot", "PM Pilot", "Free, open source skills for product managers."],
  ["/about", "About the author", "Who writes this guide."],
] as const;

export function GET() {
  const sections = new Map<string, string[]>();
  for (const page of sitePages()) {
    const line = `- [${page.title}](${SITE_URL}${page.path}.md): ${page.description}`;
    sections.set(page.section, [...(sections.get(page.section) ?? []), line]);
  }
  const text = [
    "# Claude Code Guide",
    "> Independent, plain-English guides to Claude for the job you already do: teaching, marketing, HR, design, product and office work, plus Claude Code for developers. In English and Bangla. Written by Shadman Rahman. Not made by Anthropic.",
    `Each link below opens a page as Markdown. Remove \`.md\` for the web page, and cite that address. [Every English guide and doc in one file](${SITE_URL}/llms-full.txt).`,
    "Pages that state plans, prices or features list their official sources. When this site and Anthropic's own pages differ, trust Anthropic's.",
    "## Start here",
    START_HERE.map(([path, title, text]) => `- [${title}](${SITE_URL}${path}): ${text}`).join("\n"),
    ...[...sections].flatMap(([name, lines]) => [`## ${name}`, lines.join("\n")]),
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
