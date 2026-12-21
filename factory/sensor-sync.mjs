#!/usr/bin/env node
/**
 * Turns a sensor's findings into GitHub issues, the front door of the factory.
 *
 * Reads a findings file written by a sensor (factory/out/sensor-findings.json):
 *   { sensor, label, blocked, unsure: [key], findings: [{ key, title, body }] }
 * then, for that sensor only:
 *   - opens one issue per new finding, labeled `factory:sensor` plus the sensor's fix-type label
 *   - leaves an already-open issue alone (matched by a hidden key in its body)
 *   - closes an open issue whose finding is gone, with a comment: the sensor no longer sees it
 * A key the sensor could not check this run (unsure) stays open. A blocked run closes nothing.
 * At most MAX_NEW issues per run, so a broken sensor cannot flood the repo.
 *
 * Dry run by default; --apply writes. Needs the gh CLI, authenticated (GH_TOKEN in Actions).
 *   node factory/sensor-sync.mjs [--findings factory/out/sensor-findings.json] [--apply]
 * Same file in every factory repo.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const MAX_NEW = 10;
const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const apply = args.includes("--apply");
const { sensor, label, blocked = false, unsure = [], findings } = JSON.parse(readFileSync(opt("findings") ?? "factory/out/sensor-findings.json", "utf8"));
const runUrl = process.env.GITHUB_SERVER_URL
  ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
  : "a local run";

const gh = (...a) => execFileSync("gh", a, { encoding: "utf8" });
const marker = (key) => `<!-- factory-sensor: ${sensor} | ${key} -->`;
const keyOf = (body) => body.match(new RegExp(`<!-- factory-sensor: ${sensor} \\| (.+?) -->`))?.[1] ?? null;

function ensureLabel(name, color, description) {
  if (!apply) return;
  try {
    gh("label", "create", name, "--color", color, "--description", description);
  } catch {
    // already exists
  }
}

const open = JSON.parse(gh("issue", "list", "--state", "open", "--label", "factory:sensor", "--limit", "200", "--json", "number,title,body"))
  .map((i) => ({ ...i, key: keyOf(i.body ?? "") }))
  .filter((i) => i.key);
const openKeys = new Set(open.map((i) => i.key));
const foundKeys = new Set(findings.map((f) => f.key));

const toOpen = findings.filter((f) => !openKeys.has(f.key));
const unsureKeys = new Set(unsure);
const toClose = blocked ? [] : open.filter((i) => !foundKeys.has(i.key) && !unsureKeys.has(i.key));

ensureLabel("factory:sensor", "5319e7", "Opened by a factory sensor");
ensureLabel(label, "fbca04", "Factory fix type");

console.log(`${sensor}: ${findings.length} findings, ${open.length} open sensor issues; open ${Math.min(toOpen.length, MAX_NEW)}, close ${toClose.length}${apply ? "" : " (dry run)"}`);
for (const f of toOpen.slice(0, MAX_NEW)) {
  const body = `${f.body}\n\nFound by the \`${sensor}\` sensor in ${runUrl}. Fix it in one PR that says \`Fixes #<this issue>\`; the PR gate judges it and Shadman merges.\n\n${marker(f.key)}`;
  console.log(`open: ${f.title}`);
  if (apply) gh("issue", "create", "--title", f.title, "--body", body, "--label", `factory:sensor,${label}`);
}
if (toOpen.length > MAX_NEW) console.log(`held back ${toOpen.length - MAX_NEW} more: cap is ${MAX_NEW} per run`);
for (const i of toClose) {
  console.log(`close #${i.number}: ${i.title}`);
  if (apply) gh("issue", "close", String(i.number), "--comment", `The \`${sensor}\` sensor no longer sees this (${runUrl}).`);
}
