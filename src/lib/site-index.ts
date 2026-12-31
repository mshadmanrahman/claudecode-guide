/**
 * Every content page on the site, from the same records the routes render, with its Markdown.
 * llms.txt, llms-full.txt, the Markdown copies and the site search all read this list, so a new
 * page reaches them when it reaches the site.
 */
import { blogPosts } from "@/data/blog-posts";
import { CHROME_GUIDES } from "@/lib/chrome-guides";
import { contentDates } from "@/lib/content-dates";
import { DESIGNER_GUIDES } from "@/lib/designer-guides";
import { HR_GUIDES } from "@/lib/hr-guides";
import { BN_DESIGNER_GUIDES } from "@/lib/i18n/bn/designer-guides";
import { BN_MARKETER_GUIDES } from "@/lib/i18n/bn/marketer-guides";
import { BN_TEACHER_GUIDES } from "@/lib/i18n/bn/teacher-guides";
import { BN_TUTORIALS } from "@/lib/i18n/bn/tutorials";
import { guideToMarkdown, htmlToMarkdown, mdxToMarkdown, type GuideRecord } from "@/lib/markdown";
import { MARKETER_GUIDES } from "@/lib/marketer-guides";
import { MICROSOFT_GUIDES } from "@/lib/microsoft-guides";
import { SITE_URL } from "@/lib/schema";
import { source, sourceBn } from "@/lib/source";
import { pmPilotSource } from "@/lib/source-pm-pilot";
import { TEACHER_GUIDES } from "@/lib/teacher-guides";
import { toolHref, TOOLS } from "@/lib/tools";
import { TUTORIALS } from "@/lib/tutorials";

export interface SitePage {
  /** Site path such as "/docs/patterns/hooks". */
  path: string;
  title: string;
  description: string;
  locale: "en" | "bn";
  /** Heading the page is listed under. */
  section: string;
  /** Body as Markdown, without the title. MDX pages read their source file, so build time only. */
  body: () => Promise<string>;
  /** Headings (with their #id where the page has one) and plain text, for the site search. */
  outline: () => { headings: Array<{ id?: string; content: string }>; text: string };
}

/** Pages with no Markdown copy that people and assistants look for by name. */
export const HUBS: Array<[path: string, locale: SitePage["locale"], title: string, description: string]> = [
  ["/start", "en", "Start here", "Which Claude to use for your job, with nothing to install for office work."],
  ["/tools", "en", "Free tools", "Error lookup, CLAUDE.md generator and context calculator."],
  ...TOOLS.map((t): [string, "en", string, string] => [toolHref(t.slug), "en", t.name, t.blurb]),
  ["/for-teachers", "en", "Claude for teachers", "Lesson plans, quizzes, rubrics, feedback and parent emails."],
  ["/for-marketers", "en", "Claude for marketers", "Brand voice, campaigns, ads, SEO and reporting."],
  ["/for-hr", "en", "Claude for HR", "Job descriptions, interviews, onboarding and policies."],
  ["/for-designers", "en", "Claude for designers", "Briefs, critique, UX writing and design systems."],
  ["/for-microsoft", "en", "Claude for Word, Excel and PowerPoint", "Claude inside Microsoft Office."],
  ["/for-chrome", "en", "Claude in Chrome", "Claude as an extension in the Chrome browser."],
  ["/tutorials", "en", "Tutorials", "Step-by-step Claude Code projects."],
  ["/certification", "en", "Claude certification", "The Claude exams: prices, format, exam guide and booking."],
  ["/skills", "en", "Skills to download", "Free Claude skills you can install."],
  ["/videos", "en", "Videos", "Claude Code video lessons."],
  ["/capabilities", "en", "What Claude Code can do", "Features by level, from first session to automation."],
  ["/about", "en", "About the author", "Who writes this guide."],
  ["/pm-pilot", "en", "PM Pilot", "Free, open source skills for product managers."],
  ["/bn", "bn", "Claude বাংলায়", "Claude কী, খরচ কত, কোথা থেকে শুরু করবেন।"],
  ["/bn/pricing", "bn", "Claude-এর দাম", "Claude-এর প্ল্যান, দাম, আর বাংলাদেশ থেকে কীভাবে pay করবেন।"],
  ["/bn/for-teachers", "bn", "শিক্ষকদের জন্য Claude", "লেসন প্ল্যান, কুইজ, ফিডব্যাক।"],
  ["/bn/for-marketers", "bn", "Marketer-দের জন্য Claude", "ব্র্যান্ড ভয়েস, ক্যাম্পেইন, বিজ্ঞাপন।"],
  ["/bn/for-designers", "bn", "ডিজাইনারদের জন্য Claude", "ব্রিফ, ডিজাইন রিভিউ, UX রাইটিং।"],
];

const DOC_SECTIONS: Record<string, string> = {
  foundations: "Claude Code foundations",
  patterns: "Claude Code patterns",
  workflows: "Workflows",
  comparisons: "Comparisons",
  frameworks: "Frameworks",
  templates: "CLAUDE.md templates",
  tests: "Tests with public data",
};

interface MdxPage {
  url: string;
  slugs: string[];
  data: {
    title?: string;
    description?: string;
    getText: (type: "raw" | "processed") => Promise<string>;
    structuredData: { headings: Array<{ id: string; content: string }>; contents: Array<{ content: string }> };
  };
}

const markdownOutline = (body: string) => ({
  headings: [...body.matchAll(/^## (?:\d+\. )?(.+)$/gm)].map((m) => ({ content: m[1] })),
  text: body,
});

const mdxPage = (page: MdxPage, locale: SitePage["locale"], section: string): SitePage => ({
  path: page.url,
  title: page.data.title ?? page.url,
  description: page.data.description ?? "",
  locale,
  section,
  body: async () => mdxToMarkdown(await page.data.getText("raw")),
  outline: () => ({
    headings: page.data.structuredData.headings,
    text: page.data.structuredData.contents.map((c) => c.content).join("\n"),
  }),
});

const guides = (records: Record<string, GuideRecord>, base: string, section: string): SitePage[] =>
  Object.values(records).map((guide) => ({
    path: `${base}/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    locale: base.startsWith("/bn") ? "bn" : "en",
    section,
    body: async () => guideToMarkdown(guide),
    outline: () => markdownOutline(guideToMarkdown(guide)),
  }));

/** Bangla records keep the English key as their address. */
const translated = (records: Partial<Record<string, { content: GuideRecord }>>, base: string, section: string) =>
  guides(
    Object.fromEntries(
      Object.entries(records).flatMap(([slug, tr]) => (tr ? [[slug, { ...tr.content, slug }]] : [])),
    ),
    base,
    section,
  );

let cache: SitePage[] | undefined;

export function sitePages(): SitePage[] {
  cache ??= [
    ...guides(TEACHER_GUIDES, "/for-teachers", "Claude for teachers"),
    ...guides(MARKETER_GUIDES, "/for-marketers", "Claude for marketers"),
    ...guides(HR_GUIDES, "/for-hr", "Claude for HR"),
    ...guides(DESIGNER_GUIDES, "/for-designers", "Claude for designers"),
    ...guides(MICROSOFT_GUIDES, "/for-microsoft", "Claude for Word, Excel and PowerPoint"),
    ...guides(CHROME_GUIDES, "/for-chrome", "Claude in Chrome"),
    ...(source.getPages() as MdxPage[]).map((p) => mdxPage(p, "en", DOC_SECTIONS[p.slugs[0]] ?? "Docs")),
    ...guides(TUTORIALS, "/tutorials", "Tutorials"),
    ...[...blogPosts]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(
        (post): SitePage => ({
          path: `/blog/${post.slug}`,
          title: post.title,
          description: post.description,
          locale: "en",
          section: "Blog",
          body: async () => htmlToMarkdown(post.content),
          outline: () => markdownOutline(htmlToMarkdown(post.content)),
        }),
      ),
    ...(pmPilotSource.getPages() as MdxPage[]).map((p) => mdxPage(p, "en", "PM Pilot")),
    ...(sourceBn.getPages() as MdxPage[]).map((p) => mdxPage(p, "bn", "বাংলা")),
    ...translated(BN_TUTORIALS, "/bn/tutorials", "বাংলা"),
    ...translated(BN_TEACHER_GUIDES, "/bn/for-teachers", "বাংলা"),
    ...translated(BN_MARKETER_GUIDES, "/bn/for-marketers", "বাংলা"),
    ...translated(BN_DESIGNER_GUIDES, "/bn/for-designers", "বাংলা"),
  ];
  return cache;
}

/** A page as one Markdown document: title, address, dates, then the body. */
export async function pageMarkdown(page: SitePage): Promise<string> {
  const dates = contentDates(page.path);
  const facts = [`Source: ${SITE_URL}${page.path}`, dates && `Last changed: ${dates.modified}`].filter(Boolean).join("  \n");
  return [`# ${page.title}`, page.description, facts, await page.body()].filter(Boolean).join("\n\n") + "\n";
}
