import type { MetadataRoute } from "next";
import { source, sourceBn } from "@/lib/source";
import { pmPilotSource } from "@/lib/source-pm-pilot";
import { blogPosts } from "@/data/blog-posts";
import { CHROME_GUIDES } from "@/lib/chrome-guides";
import { DESIGNER_GUIDES } from "@/lib/designer-guides";
import { HR_GUIDES } from "@/lib/hr-guides";
import { MARKETER_GUIDES } from "@/lib/marketer-guides";
import { MICROSOFT_GUIDES } from "@/lib/microsoft-guides";
import { TEACHER_GUIDES } from "@/lib/teacher-guides";
import { TUTORIALS } from "@/lib/tutorials";
import { BN_TUTORIALS } from "@/lib/i18n/bn/tutorials";
import { BN_DESIGNER_GUIDES } from "@/lib/i18n/bn/designer-guides";
import { BN_TEACHER_GUIDES } from "@/lib/i18n/bn/teacher-guides";
import { BN_MARKETER_GUIDES } from "@/lib/i18n/bn/marketer-guides";
import { contentDates } from "@/lib/content-dates";

const baseUrl = "https://claudecodeguide.dev";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Slugs come from the same records the route handlers use, so a new guide or
 * tutorial reaches the sitemap the moment it reaches the site. The previous
 * version kept hardcoded copies of every slug list here and they drifted:
 * one HR guide, all 29 PM Pilot pages, and seven standalone routes were
 * missing by 2026-08-17.
 */
const VERTICALS: ReadonlyArray<{ path: string; guides: Record<string, unknown> }> = [
  { path: "for-chrome", guides: CHROME_GUIDES },
  { path: "for-designers", guides: DESIGNER_GUIDES },
  { path: "for-hr", guides: HR_GUIDES },
  { path: "for-marketers", guides: MARKETER_GUIDES },
  { path: "for-microsoft", guides: MICROSOFT_GUIDES },
  { path: "for-teachers", guides: TEACHER_GUIDES },
];

/**
 * Standalone marketing and landing routes, each confirmed against a real
 * page.tsx under src/app.
 */
const STANDALONE: ReadonlyArray<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "start", priority: 0.95 },
  { path: "videos", priority: 0.7 },
  { path: "guide", priority: 0.95 },
  { path: "docs", priority: 0.9 },
  { path: "workflow", priority: 0.85 },
  { path: "certification", priority: 0.85 },
  { path: "journey", priority: 0.8 },
  { path: "primitives", priority: 0.8 },
  { path: "capabilities", priority: 0.8 },
  { path: "pm-pilot", priority: 0.8 },
  { path: "skills", priority: 0.7 },
  { path: "tools", priority: 0.9 },
  { path: "tools/claude-code-error-lookup", priority: 0.9 },
  { path: "tools/claude-md-generator", priority: 0.9 },
  { path: "tools/claude-code-context-calculator", priority: 0.9 },
  { path: "bn", priority: 0.8 },
  { path: "bn/pricing", priority: 0.7 },
  { path: "about", priority: 0.6 },
  { path: "roadmap", priority: 0.6 },
];

function docPriority(url: string): number {
  if (url.includes("comparisons")) return 0.95;
  if (url.includes("foundations")) return 0.9;
  return 0.8;
}

/** Bangla pages built from data files carry the day they were translated. */
const BN_TRANSLATED: ReadonlyArray<[string, Partial<Record<string, { translatedAt: string }>>]> = [
  ["tutorials", BN_TUTORIALS],
  ["for-designers", BN_DESIGNER_GUIDES],
  ["for-teachers", BN_TEACHER_GUIDES],
  ["for-marketers", BN_MARKETER_GUIDES],
];

function lastModified(url: string): string | undefined {
  const path = url.slice(baseUrl.length);
  const [, bn, section, slug] = path.split("/");
  const translated =
    bn === "bn" && slug ? BN_TRANSLATED.find(([hub]) => hub === section)?.[1][slug]?.translatedAt : undefined;
  return translated ?? contentDates(path)?.modified;
}

/**
 * `lastModified` is the day the page's words last changed, from git (scripts/content-dates.ts).
 * It used to be `new Date()` on every entry, so every URL claimed to have changed every day,
 * which teaches a search engine to ignore the field. A page with no known date gets none.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const standalonePages: Entry[] = STANDALONE.map(({ path, priority }) => ({
    url: path ? `${baseUrl}/${path}` : baseUrl,
    changeFrequency: "weekly",
    priority,
  }));

  const docPages: Entry[] = source.getPages().map((page) => ({
    url: `${baseUrl}${page.url}`,
    changeFrequency: "weekly",
    priority: docPriority(page.url),
  }));

  const pmPilotPages: Entry[] = pmPilotSource.getPages().map((page) => ({
    url: `${baseUrl}${page.url}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const verticalPages: Entry[] = VERTICALS.flatMap(({ path, guides }) => [
    {
      url: `${baseUrl}/${path}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    ...Object.keys(guides).map((slug) => ({
      url: `${baseUrl}/${path}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ]);

  const tutorialPages: Entry[] = [
    {
      url: `${baseUrl}/tutorials`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...Object.keys(TUTORIALS).map((slug) => ({
      url: `${baseUrl}/tutorials/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...Object.keys(BN_TUTORIALS).map((slug) => ({
      url: `${baseUrl}/bn/tutorials/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...Object.keys(BN_DESIGNER_GUIDES).map((slug) => ({
      url: `${baseUrl}/bn/for-designers/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...Object.keys(BN_TEACHER_GUIDES).map((slug) => ({
      url: `${baseUrl}/bn/for-teachers/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...Object.keys(BN_MARKETER_GUIDES).map((slug) => ({
      url: `${baseUrl}/bn/for-marketers/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...sourceBn.getPages().map((page) => ({
      url: `${baseUrl}${page.url}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...["tutorials", "for-designers", "for-teachers", "for-marketers"].map((hub) => ({
      url: `${baseUrl}/bn/${hub}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];

  const blogPages: Entry[] = [
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const pages = [
    ...standalonePages,
    ...docPages,
    ...verticalPages,
    ...tutorialPages,
    ...blogPages,
    ...pmPilotPages,
  ];
  return pages.map((page) => ({ ...page, lastModified: lastModified(page.url) }));
}
