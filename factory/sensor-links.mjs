#!/usr/bin/env node
/**
 * Broken-link sensor. Runs factory/link-gate.mjs against the live site and writes one finding per
 * broken internal link or failing sitemap page, for factory/sensor-sync.mjs.
 *
 * A fetch that never got an answer (HTTP 0: timeout, reset) is unsure, not a finding, so one slow
 * night cannot open or close an issue. If the gate itself could not run (exit 2), the run is blocked.
 *
 *   node factory/sensor-links.mjs [--target https://claudecodeguide.dev]   # then: node factory/sensor-sync.mjs [--apply]
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const i = process.argv.indexOf("--target");
const target = i >= 0 ? process.argv[i + 1] : "https://claudecodeguide.dev";
const run = spawnSync("node", ["factory/link-gate.mjs", "--target", target, "--report", "factory/out/sensor-links-report.json"], { stdio: "inherit" });
const blocked = run.status === 2 || run.status === null;
const problems = blocked ? [] : JSON.parse(readFileSync("factory/out/sensor-links-report.json", "utf8")).problems;

const sure = problems.filter((p) => p.problem !== "HTTP 0");
const findings = sure.map((p) => ({
  key: p.path,
  title: `[sensor] Broken page or link: ${p.path} (${p.problem})`,
  body: [
    p.kind === "sitemap page"
      ? `The live sitemap lists \`${p.path}\`, but the page answers ${p.problem}.`
      : `\`${p.path}\` answers ${p.problem} on the live site. It is linked from ${p.pages} page(s), for example: ${p.from}.`,
    "",
    "Fix, in one small PR: point the links at the page that replaced it, add a redirect in next.config, or restore the page. `npm run check:links` must pass.",
    "",
    "Label the PR `factory:broken-link`. Never merge it yourself; this site stays human-merged.",
  ].join("\n"),
}));
if (blocked) {
  findings.push({ key: "blocked-run", title: "[sensor] Link check could not run", body: `factory/link-gate.mjs exited ${run.status} against ${target}. Check the workflow log.` });
}

mkdirSync("factory/out", { recursive: true });
writeFileSync(
  "factory/out/sensor-findings.json",
  JSON.stringify({ sensor: "broken-link", label: "factory:broken-link", blocked, unsure: problems.filter((p) => p.problem === "HTTP 0").map((p) => p.path), findings }, null, 2),
);
console.log(`broken-link sensor: ${findings.length} findings, ${problems.length - sure.length} unsure${blocked ? ", BLOCKED run" : ""}`);
