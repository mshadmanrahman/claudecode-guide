import { SITE_URL } from "@/lib/schema";
import { pageMarkdown, sitePages } from "@/lib/site-index";

export const dynamic = "force-static";

/** The English guides, docs and tutorials in one file. Blog posts, PM Pilot and Bangla stay in llms.txt. */
export async function GET() {
  const pages = sitePages().filter((p) => p.locale === "en" && p.section !== "Blog" && p.section !== "PM Pilot");
  const parts = await Promise.all(pages.map(pageMarkdown));
  const text = ["# Claude Code Guide", `Every page listed at ${SITE_URL}/llms.txt can also be read on its own.`, ...parts].join("\n\n---\n\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
