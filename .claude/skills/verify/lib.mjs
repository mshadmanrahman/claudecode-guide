/** Shared plumbing for verify.mjs: builds and starts the site, opens a browser, counts results. */
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname } from "node:path";

// Works from any folder: everything below runs from the repo root.
process.chdir(new URL("../../../", import.meta.url).pathname);

// This repo does not install Playwright, so borrow it from a neighbor of the main checkout (also from a worktree).
const { chromium } = (() => {
  const main = dirname(spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { encoding: "utf8" }).stdout.trim());
  for (const from of [process.cwd(), `${main}/../printpick`, `${main}/../ceremonies`]) {
    try { return createRequire(`${from}/package.json`)("playwright"); } catch { /* try the next one */ }
  }
  console.log("FAIL  Playwright not found here, in ../printpick or in ../ceremonies"); process.exit(1);
})();

export const must = (ok, why) => { if (!ok) throw new Error(why); };

export async function verify(port, journey) {
  const base = `http://localhost:${port}`;
  const results = [];
  // The production build, because next dev drops pages at random when the Mac is busy.
  const built = spawnSync("npm", ["run", "build"], { encoding: "utf8" });
  if (built.status !== 0) { console.log(`FAIL  the site does not build\n${(built.stdout + built.stderr).slice(-3000)}`); process.exit(1); }
  const server = spawn("node_modules/.bin/next", ["start", "-p", String(port)], { stdio: ["ignore", "pipe", "pipe"] });
  let log = "", browser;
  for (const s of [server.stdout, server.stderr]) s.on("data", (d) => (log += d));

  const check = async (name, fn) => {
    try { await fn(); results.push(true); console.log(`PASS  ${name}`); }
    catch (e) { results.push(false); console.log(`FAIL  ${name}\n      ${String(e.message).split("\n").slice(0, 3).join("\n      ")}`); }
  };
  /** A visitor's tab. `errors` holds its page errors. */
  const visitor = async (phone) => {
    const ctx = await browser.newContext({ permissions: ["clipboard-read", "clipboard-write"], ...(phone && { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }) });
    const errors = [];
    await ctx.route((u) => u.origin !== base, (r) => r.abort());
    const page = await ctx.newPage();
    page.setDefaultTimeout(30_000); page.setDefaultNavigationTimeout(60_000);
    const goto = page.goto.bind(page);
    // A link that React has not attached to yet ignores the click, so wait for the first and last control.
    page.goto = async (url) => {
      await goto(url, { waitUntil: "domcontentloaded" }); // photos are checked separately
      await page.waitForFunction(() => {
        const all = [...document.querySelectorAll("main a, main button, main input")];
        return [all[0], all.at(-1)].every((el) => !el || Object.keys(el).some((k) => k.startsWith("__reactProps")));
      });
    };
    page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));
    return { page, ctx, errors };
  };
  const fits = async (page) => {
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    must(extra <= 0, `${page.url()} is ${extra}px wider than the phone`);
  };
  try {
    for (let i = 0; ; i++) {
      must(server.exitCode === null && i < 90, `the site did not start:\n${log.slice(-600)}`);
      if (await fetch(`${base}/robots.txt`).then(() => true, () => false)) break;
      await new Promise((r) => setTimeout(r, 1000));
    }
    // Falls back to installed Chrome when this Playwright version has no browser downloaded.
    browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
    await journey({ base, check, visitor, fits });
  } catch (e) {
    results.push(false); console.log(`FAIL  could not finish: ${e.message}`);
  } finally {
    await browser?.close();
    server.kill();
  }
  const failed = results.filter((ok) => !ok).length;
  if (failed) console.log(`\nLast lines from the site:\n${log.slice(-1500)}`);
  console.log(`\n${results.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
