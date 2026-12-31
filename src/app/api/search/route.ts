import { searchSite } from "@/lib/site-search";

/**
 * GET /api/search?query=lesson+plan. A query in Bangla letters searches the Bangla pages. One in
 * Latin letters from a Bangla page (locale=bn) lists Bangla pages first, then English ones, since
 * not every guide is translated.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get("query") ?? "";
  const results = /[\u0980-\u09FF]/.test(query)
    ? await searchSite(query, "bn")
    : params.get("locale") === "bn"
      ? [...(await searchSite(query, "bn", 5)), ...(await searchSite(query, "en", 7))]
      : await searchSite(query, "en");
  return Response.json(results, { headers: { "cache-control": "public, max-age=300, s-maxage=86400" } });
}
