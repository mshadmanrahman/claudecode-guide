/**
 * Search over every content page, plus the hub pages. English and Bangla have an index each:
 * Bangla letters pick the Bangla one. Results use the format of the Fumadocs search box.
 */
import { create, insertMultiple, search, type Orama } from "@orama/orama";
import type { SortedResult } from "fumadocs-core/search";
import { HUBS, sitePages } from "@/lib/site-index";

const schema = { title: "string", description: "string", headings: "string", text: "string", path: "string" } as const;
type Index = Orama<typeof schema>;
type Locale = "en" | "bn";

interface Entry {
  title: string;
  description: string;
  section: string;
  headings: Array<{ id?: string; content: string }>;
}

/** Words in any script, lowercase, with a plural "s" removed so "plan" and "plans" match. */
function words(text: string): string[] {
  const found = text.normalize("NFC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  return [...new Set(found.map((w) => (w.length > 3 && /[a-z][^s]s$/.test(w) ? w.slice(0, -1) : w)))];
}

const entries = new Map<string, Entry>();

function build(locale: Locale): Index {
  const index = create({
    schema,
    components: { tokenizer: { language: "english", normalizationCache: new Map(), tokenize: words } },
  });
  const docs = sitePages()
    .filter((p) => p.locale === locale)
    .map((p) => {
      const { headings, text } = p.outline();
      entries.set(p.path, { title: p.title, description: p.description, section: p.section, headings });
      return { path: p.path, title: p.title, description: p.description, headings: headings.map((h) => h.content).join("\n"), text };
    });
  for (const [path, lang, title, description] of HUBS) {
    if (lang !== locale) continue;
    entries.set(path, { title, description, section: "", headings: [] });
    docs.push({ path, title, description, headings: "", text: "" });
  }
  insertMultiple(index, docs);
  return index;
}

const built: Partial<Record<Locale, Index>> = {};

/** Words that say nothing about which page is wanted. */
const FILLER = new Set("a an and are can do does for from how i in is it my of on or the to use what when where which with you your".split(" "));

/** What people type, and the word the pages use. */
const SAME: Record<string, string> = { price: "cost", pricing: "cost", ppt: "powerpoint", pptx: "powerpoint", xlsx: "excel", docx: "word", gpt: "chatgpt" };

export async function searchSite(query: string, locale: Locale, limit = 12): Promise<SortedResult[]> {
  const index = (built[locale] ??= build(locale));
  const all = words(query.slice(0, 200));
  const useful = all.filter((w) => !FILLER.has(w));
  const term = (useful.length ? useful : all).map((w) => (locale === "en" && SAME[w]) || w).join(" ");
  if (!term) return [];

  const run = (options: { threshold: number; tolerance?: number }) =>
    search(index, {
      term,
      limit,
      properties: ["title", "description", "headings", "text"],
      boost: { title: 6, description: 3, headings: 2 },
      ...options,
    });
  // Pages with every word first. If there are few, add pages with some of them, then near spellings.
  const paths = new Set<string>();
  for (const options of [{ threshold: 0 }, { threshold: 1 }, { threshold: 1, tolerance: 1 }]) {
    if (paths.size >= 3) break;
    for (const { document } of (await run(options)).hits) paths.add(document.path);
  }

  const wanted = words(term);
  return [...paths].slice(0, limit).flatMap((path) => {
    const entry = entries.get(path)!;
    const page: SortedResult = {
      id: path,
      type: "page",
      url: path,
      content: entry.title,
      ...(entry.section ? { breadcrumbs: [entry.section] } : {}),
    };
    const headings = entry.headings
      .filter((h) => h.id && words(h.content).some((w) => wanted.some((q) => w.startsWith(q))))
      .slice(0, 2)
      .map((h): SortedResult => ({ id: `${path}#${h.id}`, type: "heading", url: `${path}#${h.id}`, content: h.content }));
    return [page, ...(headings.length ? headings : [{ id: `${path}:about`, type: "text" as const, url: path, content: entry.description }])];
  });
}
