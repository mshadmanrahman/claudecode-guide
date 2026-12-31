#!/usr/bin/env node
/**
 * Builds src/data/tools/claude-code-errors.json from the official Claude Code
 * error reference (https://code.claude.com/docs/en/errors.md).
 *
 * The file holds only the message strings, the section each one belongs to and
 * the link to that section. The explanations shown by the lookup tool are
 * written by hand in src/lib/tools/error-notes.ts.
 *
 *   node scripts/tools/build-error-index.mjs            # fetch and rebuild
 *   node scripts/tools/build-error-index.mjs errors.md  # rebuild from a saved copy
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = "https://code.claude.com/docs/en/errors";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const out = resolve(root, "src/data/tools/claude-code-errors.json");

const local = process.argv[2];
const md = local
  ? readFileSync(local, "utf8")
  : await (await fetch(`${SOURCE}.md`)).text();

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/\\/g, "")
    .replace(/`/g, "")
    .replace(/[^a-z0-9 _-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

// Headings: map anchor -> { title, category }
const sections = new Map();
let category = "";
for (const line of md.split("\n")) {
  const h2 = line.match(/^## (.+)$/);
  if (h2) {
    category = h2[1].trim();
    sections.set(slug(category), { title: category, category });
    continue;
  }
  const h = line.match(/^#{3,4} (.+)$/);
  if (h) {
    const title = h[1].replace(/\\/g, "").replace(/`/g, "").trim();
    sections.set(slug(title), { title, category });
  }
}

// Table rows under "Find your error"
const start = md.indexOf("## Find your error");
const end = md.indexOf("\n## ", start + 5);
const rows = md
  .slice(start, end)
  .split("\n")
  .filter((l) => l.startsWith("| `") || l.startsWith("| \\`") || /^\| [^:M]/.test(l));

const splitCells = (row) => {
  // split on pipes that are not inside backticks
  const cells = [];
  let cur = "";
  let inCode = false;
  for (let i = 0; i < row.length; i++) {
    const c = row[i];
    if (c === "`") inCode = !inCode;
    if (c === "\\" && row[i + 1] === "|") {
      cur += "|";
      i++;
      continue;
    }
    if (c === "|" && !inCode) {
      cells.push(cur.trim());
      cur = "";
    } else cur += c;
  }
  cells.push(cur.trim());
  return cells.filter((_, i, a) => i > 0 && i < a.length - 1);
};

// The message column also names commands and code words that are not errors.
const NOT_A_MESSAGE = new Set([
  "", "/", "@", "-p", "before", "parameter", "Details:", "share link", "cannot advise",
  "A plugin's", "Couldn't run", "Start-Sleep", "PreToolUse", "setMcpServers()",
]);
const isMessage = (m) =>
  !NOT_A_MESSAGE.has(m) && !/^\/[a-z-]+( [a-z]+)?$/.test(m) && !/^claude( -?[a-z-]+){0,2}$/.test(m);

const entries = [];
const sectionIndex = new Map();
const sectionList = [];
for (const row of rows) {
  const cells = splitCells(row);
  if (cells.length < 2) continue;
  const [msgCell, linkCell] = cells;
  const messages = [...msgCell.matchAll(/`([^`]+)`/g)].map((m) => m[1].trim()).filter(isMessage);
  const link = linkCell.match(/\[([^\]]+)\]\(([^)]+)\)/);
  if (!link) continue;
  let [, linkText, href] = link;
  let title = linkText.replace(/`/g, "");
  let cat = title;
  let url;
  if (href.startsWith("#")) {
    const s = sections.get(href.slice(1));
    if (s) {
      title = s.title;
      cat = s.category;
    } else {
      // Anchor with no matching heading in the Markdown: name it from the anchor.
      cat = title;
      const words = href.slice(1).replace(/-/g, " ");
      title = words.charAt(0).toUpperCase() + words.slice(1);
    }
    url = `${SOURCE}${href}`;
  } else {
    url = href.replace(/\.md(#|$)/, "$1");
    cat = "Other pages";
  }
  if (messages.length === 0) continue;
  const key = url;
  if (!sectionIndex.has(key)) {
    sectionIndex.set(key, sectionList.length);
    sectionList.push({ title, category: cat, url });
  }
  const note = msgCell.replace(/`[^`]+`/g, "").replace(/[\/\s]+/g, " ").trim();
  for (const m of messages) {
    entries.push(note && messages.length === 1 ? [m, sectionIndex.get(key), note] : [m, sectionIndex.get(key)]);
  }
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(
  out,
  JSON.stringify(
    {
      source: SOURCE,
      readOn: new Date().toISOString().slice(0, 10),
      sections: sectionList,
      messages: entries,
    },
    null,
    0,
  ) + "\n",
);
console.log(`${entries.length} messages, ${sectionList.length} sections -> ${out}`);
