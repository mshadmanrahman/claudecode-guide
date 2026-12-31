/**
 * Tells Bing, and the other search engines that share IndexNow, which pages changed.
 *   stdin:  changed site paths, one per line (content-dates.ts --changed prints them)
 * Adds pages whose sitemap date is yesterday or today, which covers the Bangla ones.
 * The key is public by design: the same text is served at /<key>.txt to prove we own the site.
 */
import { readFileSync } from "node:fs";

const SITE = "https://claudecodeguide.dev";
const KEY = "0be057561f80926bd11b3dfda74bae7e";

const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
const res = await fetch(`${SITE}/sitemap.xml`);
if (!res.ok) throw new Error(`sitemap answered ${res.status}`);
const sitemap = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>(?:(?!<\/url>)[\s\S])*?<lastmod>([^<]+)<\/lastmod>/g)];

const changed = readFileSync(0, "utf8").split("\n").filter((l) => l.startsWith("/")).map((path) => SITE + path);
const recent = sitemap.filter(([, , date]) => date.slice(0, 10) >= yesterday).map(([, url]) => url);
const urlList = [...new Set([...changed, ...recent])];

if (urlList.length === 0) {
  console.log("indexnow: nothing changed");
} else {
  const answer = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log(`indexnow: sent ${urlList.length} pages, answered ${answer.status}`);
  if (!answer.ok) process.exit(1);
}
