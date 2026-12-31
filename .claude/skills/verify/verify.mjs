/**
 * Uses the guide the way a marketer, a teacher and a Bangla reader would.
 * Usage (from the repo root): node .claude/skills/verify/verify.mjs
 */
import { must, verify } from "./lib.mjs";

const JOBS = ["for-marketers", "for-teachers", "for-designers"];

await verify(3491, async ({ base, check, visitor, fits }) => {
  const desk = await visitor(false), phone = await visitor(true);

  /** Fills every blank in the first prompt that has one, copies it, and checks what lands on the clipboard. */
  const copies = async (p) => {
    const card = p.locator("main div:has(> * button, > button)").filter({ has: p.getByLabel(/^Fill in /) }).last();
    const blanks = await card.getByLabel(/^Fill in /).count();
    if (blanks) await card.getByLabel(/^Fill in /).first().fill("verify bakery");
    await (blanks ? card : p.locator("main")).getByRole("button", { name: /copy prompt/i }).first().click();
    const text = await p.evaluate(() => navigator.clipboard.readText());
    must(text.length > 40, `the copied prompt is only ${text.length} letters long`);
    if (blanks) must(text.includes("verify bakery"), "the copied prompt lost what the reader typed");
  };

  for (const [who, v] of [["Computer", desk], ["Phone", phone]]) {
    for (const job of JOBS) {
      await check(`${who}: home page to ${job}, open a guide, copy a prompt`, async () => {
        const p = v.page;
        await p.goto(base);
        await p.locator(`main a[href="/${job}"]:visible`).first().click();
        await p.waitForURL(`**/${job}`);
        const guide = await p.locator(`main a[href^="/${job}/"]`).first().getAttribute("href");
        await p.goto(base + guide);
        must((await p.locator("h1").count()) === 1, `${guide} needs exactly one h1`);
        await copies(p);
      });
    }
  }

  // The home page desk: pick a job, the prompt changes, fill a blank, copy it.
  for (const [who, v, pick] of [
    ["Computer", desk, (p) => p.getByRole("tab", { name: /^Marketers/ })],
    ["Phone", phone, (p) => p.getByRole("button", { name: "Marketers", exact: true })],
  ]) {
    await check(`${who}: home page desk, pick marketers, fill a blank, copy the prompt`, async () => {
      const p = v.page;
      await p.goto(base);
      await pick(p).click();
      const panel = p.locator("#jd-panel");
      await panel.getByText("A prompt for marketers").waitFor();
      must(await panel.locator('a[href="/for-marketers"]').isVisible(), "the desk does not link to the marketer guides");
      await panel.getByLabel(/^Fill in /).first().fill("verify bakery");
      await panel.getByRole("button", { name: /copy prompt/i }).click();
      const text = await p.evaluate(() => navigator.clipboard.readText());
      must(text.includes("verify bakery") && text.includes("LinkedIn"), "the desk copied the wrong prompt, or lost what the reader typed");
    });
  }

  // Reading pages: the section ruler marks the page being read, and its section link goes to the docs index.
  await check("Phone: a docs article shows where it sits in its section, and links back to it", async () => {
    const p = phone.page;
    await p.goto(`${base}/docs/foundations/claude-md`);
    const ruler = p.locator("nav.sec-ruler");
    must((await ruler.locator('.sec-tick[data-state="current"]').count()) === 1, "the section ruler does not mark this page");
    must((await p.locator(".ccg-prose h2 > a").first().evaluate((a) => getComputedStyle(a).color === getComputedStyle(a.parentElement).color)), "article headings are not ink");
    await ruler.getByRole("link", { name: "Foundations" }).click();
    await p.waitForURL("**/docs#section-foundations");
  });
  await check("Phone: job guides, tutorials, tools and PM Pilot carry the article header and ruler", async () => {
    const p = phone.page;
    for (const path of ["/for-designers/heuristic-evaluation", "/for-hr", "/tutorials/your-first-claude-md", "/tools/claude-code-error-lookup", "/pm-pilot/guide/getting-started"]) {
      await p.goto(base + path);
      if (path === "/for-hr") await p.locator('main a[href^="/for-hr/"]').first().click();
      await p.locator(".ccg-article-header h1").waitFor();
      must((await p.locator('nav.sec-ruler .sec-tick[data-state="current"]').count()) === 1, `${path} has no ruler marking the page`);
      must(await p.locator(".ccg-crumbs a").first().isVisible(), `${path} has no crumb link`);
    }
  });
  await check("Computer: a blog post lists its sections in the margin and jumps to one", async () => {
    const p = desk.page;
    await p.goto(`${base}/blog/claude-md-is-not-optional`);
    const rail = p.getByRole("complementary", { name: "On this page" });
    const link = rail.getByRole("link").nth(1);
    const id = (await link.getAttribute("href")).slice(1);
    await link.click();
    await p.waitForFunction((i) => Math.abs(document.getElementById(i).getBoundingClientRect().top) < 200, id);
    must(await p.getByRole("navigation", { name: "Older and newer posts" }).getByRole("link").count(), "the post has no older or newer link");
  });

  const bn = async (p, hub) => {
    await p.goto(`${base}/bn`);
    await p.locator(`main a[href="/bn/${hub}"]:visible`).first().click();
    await p.waitForURL(`**/bn/${hub}`);
    const guide = await p.locator(`main a[href^="/bn/${hub}/"]`).first().getAttribute("href");
    await p.goto(base + guide);
    must(await p.locator('[lang="bn"]').count(), `${guide} is not marked as Bangla`);
    must(/[\u0980-\u09FF]{3}/.test(await p.locator("h1").innerText()) || /[\u0980-\u09FF]{3}/.test(await p.locator("main, article").first().innerText()), `${guide} has no Bangla on it`);
  };
  const hubs = [];
  for (const job of JOBS) if ((await fetch(`${base}/bn/${job}`)).status === 200) hubs.push(job);
  must(hubs.length, "no Bangla job pages answered");
  for (const hub of hubs) await check(`Phone: Bangla home page to ${hub}, open a guide`, () => bn(phone.page, hub));

  await check("Every page in the sitemap answers, with its main content marked once", async () => {
    const urls = [...(await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
    must(urls.length > 100, `the sitemap lists only ${urls.length} pages`);
    const bad = [];
    for (let i = 0; i < urls.length; i += 10) {
      await Promise.all(urls.slice(i, i + 10).map(async (u) => { const res = await fetch(base + u, { redirect: "manual" }); if (res.status !== 200) bad.push(`${u} answered ${res.status}`); const mains = (await res.text()).replace(/<script[\s\S]*?<\/script>/g, "").match(/<main[\s>]/g)?.length ?? 0; if (mains !== 1) bad.push(`${u} marks its main content ${mains} times`); }));
    }
    must(!bad.length, bad.slice(0, 5).join(", "));
  });
  for (const [who, v] of [["Computer", desk], ["Phone", phone]]) {
    await check(`${who}: free tools, look up an error, size a setup, build a CLAUDE.md`, async () => {
      const p = v.page;
      await p.goto(`${base}/tools`);
      await p.locator('main a[href="/tools/claude-code-error-lookup"]').first().click();
      await p.waitForURL("**/tools/claude-code-error-lookup");
      await p.fill("#error-input", "API Error: 529 Overloaded. try again");
      must(/529/.test(await p.locator('[data-testid="error-result"] h2').innerText()), "the 529 error was not found");
      must((await p.locator('[data-testid="error-result"] a[href^="https://code.claude.com/"]').count()) === 1, "the result has no official link");
      await fits(p);
      await p.fill("#error-input", "zzzz qqqq");
      await p.getByText("No match for that text").waitFor();

      await p.goto(`${base}/tools/claude-code-context-calculator`);
      const total = async () => Number((await p.locator('[data-testid="calc-total"]').innerText()).replace(/\D/g, ""));
      await p.getByRole("button", { name: "Fresh install" }).click();
      const small = await total();
      await p.getByRole("button", { name: "Everything installed" }).click();
      must(small > 15000 && (await total()) > small + 5000, "a full setup should cost more than a fresh install");
      await fits(p);

      await p.goto(`${base}/tools/claude-md-generator`);
      await p.getByRole("button", { name: "Marketer" }).click();
      await p.fill("#gen-work", "email for a verify bakery");
      await p.getByRole("button", { name: "Copy", exact: true }).click();
      const text = await p.evaluate(() => navigator.clipboard.readText());
      must(text.includes("I am a marketer. I work on email for a verify bakery."), "the copied CLAUDE.md lost what the reader typed");
      await fits(p);
    });
  }
  await check("A made-up guide is refused", async () => {
    for (const u of ["/for-marketers/not-a-guide", "/bn/for-teachers/not-a-guide"]) must((await fetch(base + u)).status === 404, `${u} should be a 404`);
  });
  await check("An assistant gets guides as Markdown, a browser gets the page", async () => {
    const pages = [...(await (await fetch(`${base}/llms.txt`)).text()).matchAll(/\]\(https:\/\/[^/]+([^)]+)\.md\)/g)].map((m) => m[1]);
    must(pages.length > 100, `llms.txt lists only ${pages.length} guides`);
    const first = (start) => pages.find((p) => p.startsWith(start));
    for (const u of ["/docs/", "/tutorials/", "/blog/", "/bn/", ...JOBS.map((j) => `/${j}/`)].map(first)) {
      const [copy, asked, page] = await Promise.all([fetch(`${base}${u}.md`), fetch(base + u, { headers: { accept: "text/markdown, */*" } }), fetch(base + u, { headers: { accept: "text/html" } })]);
      const text = await copy.text();
      must(copy.status === 200 && /^# \S/.test(text) && text.length > 500, `${u}.md is not a full Markdown copy`);
      must((await asked.text()) === text, `${u} does not answer a request for Markdown`);
      must(page.headers.get("content-type").startsWith("text/html"), `${u} is not a web page for a browser`);
    }
  });
  await check("Computer: search from the keyboard, open the first result", async () => {
    const p = desk.page;
    for (const [from, query, to] of [["/", "lesson plan", "/for-teachers/"], ["/bn", "শিক্ষক", "/bn/"]]) {
      await p.goto(base + from);
      const box = p.getByRole("dialog").getByRole("textbox").or(p.getByRole("dialog").getByRole("combobox")).first();
      // The shortcut works once the page's scripts have loaded.
      for (let i = 0; i < 20 && !(await box.isVisible()); i++) { await p.keyboard.press("ControlOrMeta+k"); await box.waitFor({ timeout: 500 }).catch(() => {}); }
      await box.fill(query);
      await p.getByRole("dialog").getByRole("option").or(p.getByRole("dialog").locator("button[aria-selected]")).first().click();
      await p.waitForURL((u) => u.pathname.startsWith(to));
    }
  });
  await check("Phone pages fit the screen", async () => {
    for (const u of ["/", "/start", "/docs/comparisons/vs-chatgpt", ...JOBS.map((j) => `/${j}`), "/bn", ...hubs.map((h) => `/bn/${h}`)]) { await phone.page.goto(base + u); await fits(phone.page); }
  });
  await check("No page errors", async () => { const e = [...desk.errors, ...phone.errors]; must(!e.length, e[0]); });
});
