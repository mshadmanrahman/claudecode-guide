import { contentDates } from "@/lib/content-dates";
import { SITE_URL } from "@/lib/schema";
import { sitePages } from "@/lib/site-index";

export const dynamic = "force-static";

const xml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const day = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00Z`).toUTCString();

/** RSS: the 40 newest English guides, docs, tutorials and posts. */
export function GET() {
  const items = sitePages()
    .filter((page) => page.locale === "en")
    .flatMap((page) => {
      const dates = contentDates(page.path);
      return dates ? [{ ...page, published: dates.published }] : [];
    })
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, 40);
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Claude Code Guide</title>
<link>${SITE_URL}</link>
<description>New guides to Claude for the job you already do, and to Claude Code.</description>
<language>en</language>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (item) => `<item>
<title>${xml(item.title)}</title>
<link>${SITE_URL}${item.path}</link>
<guid>${SITE_URL}${item.path}</guid>
<category>${xml(item.section)}</category>
<pubDate>${day(item.published)}</pubDate>
<description>${xml(item.description)}</description>
</item>`,
  )
  .join("\n")}
</channel>
</rss>
`;
  return new Response(feed, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
