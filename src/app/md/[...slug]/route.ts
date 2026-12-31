import { pageMarkdown, sitePages } from "@/lib/site-index";

/**
 * The Markdown copy of each content page. next.config.ts sends two kinds of request here:
 * the page address with ".md" added, and the page address itself from a client that asks for
 * text/markdown, as Claude Code and Cursor do.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return sitePages().map((page) => ({ slug: page.path.slice(1).split("/") }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const path = `/${(await params).slug.join("/")}`;
  const page = sitePages().find((p) => p.path === path);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(await pageMarkdown(page), {
    headers: { "content-type": "text/markdown; charset=utf-8", vary: "Accept" },
  });
}
