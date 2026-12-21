#!/usr/bin/env node
/**
 * Fault drill for the CCG link gate.
 * Builds a clean copy of HEAD (control, must pass), then plants each fault from factory/faults.json
 * one at a time and runs exactly what pr-gate.yml runs: `npm run build` (whose prebuild runs
 * check:bn and check:links), then factory/link-gate.mjs against `next start`.
 * Writes factory/DRILL.md. Exit 1 if the control fails or any fault gets through.
 * Usage: node factory/drill.mjs [--workdir dir] [--port 4350] [--only 1,3]
 */
import { execSync, spawn } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const repo = process.cwd();
const args = process.argv.slice(2);
const opt = (n) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const work = opt("workdir") ?? join(tmpdir(), "factory-drill-ccg");
const port = Number(opt("port") ?? 4350);
const only = opt("only")?.split(",").map(Number);
const faults = JSON.parse(readFileSync(join(repo, "factory/faults.json"), "utf8")).filter((f) => !only || only.includes(f.id));
const dir = join(work, "cand");

const sh = (cmd, cwd = dir) => execSync(cmd, { cwd, stdio: "pipe", encoding: "utf8", maxBuffer: 64 << 20 });
const tryRun = (cmd) => {
  try {
    return { ok: true, out: sh(cmd) };
  } catch (e) {
    return { ok: false, out: `${e.stdout ?? ""}${e.stderr ?? ""}` };
  }
};

mkdirSync(work, { recursive: true });
if (!existsSync(dir)) sh(`git worktree add --detach ${dir} HEAD`, repo);
// Turbopack rejects a node_modules symlink that leaves the project root, so clone it (APFS copy-on-write).
if (!existsSync(join(dir, "node_modules"))) sh(`cp -cR ${repo}/node_modules ${dir}/node_modules || cp -R ${repo}/node_modules ${dir}/node_modules`);

function plant(f) {
  for (const e of f.edits) {
    const p = join(dir, e.file);
    const src = readFileSync(p, "utf8");
    if (src.split(e.find).length !== 2) return false;
    writeFileSync(p, src.replace(e.find, e.replace));
  }
  return true;
}

async function serveAndGate() {
  const server = spawn("npx", ["next", "start", "-p", String(port)], { cwd: dir, stdio: "ignore", detached: true });
  try {
    for (let i = 0; i < 60; i++) {
      await new Promise((r) => setTimeout(r, 1000));
      try {
        if ((await fetch(`http://localhost:${port}/sitemap.xml`)).ok) break;
      } catch {}
    }
    return tryRun(`node ${join(repo, "factory/link-gate.mjs")} --target http://localhost:${port} --report ${join(work, "report.json")}`);
  } finally {
    process.kill(-server.pid);
  }
}

/** Returns which stage caught the change: "prebuild" (check:links / check:bn), "build", "link-gate", or null. */
async function judge() {
  // The build can flake on a Google Fonts fetch, so a failed build gets one retry.
  let b = tryRun("npm run build");
  if (!b.ok && !/Broken internal links|broken link/i.test(b.out)) b = tryRun("npm run build");
  if (!b.ok) writeFileSync(join(work, "last-build-fail.log"), b.out);
  if (!b.ok) return { caughtBy: /Broken internal links|[1-9]\d* broken/i.test(b.out) ? "prebuild:check-links" : "build", detail: b.out.split("\n").filter((l) => /error|broken|missing/i.test(l)).slice(0, 2).join(" / ") };
  const g = await serveAndGate();
  if (!g.ok) return { caughtBy: "link-gate", detail: g.out.split("\n").filter((l) => l.startsWith("| ") && !l.startsWith("| Kind") && !l.startsWith("|---")).slice(0, 2).join(" / ") };
  return { caughtBy: null, detail: g.out.split("\n").find((l) => /sitemap pages/.test(l)) ?? "" };
}

const reset = () => sh("git reset -q --hard HEAD && git clean -qfd -e node_modules");
const results = [];
const t0 = Date.now();

reset();
const control = await judge();
console.log(`control: ${control.caughtBy ? `RED (${control.caughtBy}) ${control.detail}` : "green"}`);

for (const f of faults) {
  reset();
  if (!plant(f)) {
    results.push({ ...f, caughtBy: "INVALID", detail: "anchor not found exactly once" });
    continue;
  }
  const r = await judge();
  results.push({ ...f, ...r });
  console.log(`#${f.id} ${f.type}: ${r.caughtBy ?? "MISSED"} ${r.detail.slice(0, 160)}`);
}
reset();

const caught = results.filter((r) => r.caughtBy && r.caughtBy !== "INVALID").length;
const pass = !control.caughtBy && caught === faults.length;
const md = [
  "---",
  `created: ${new Date().toISOString().slice(0, 10)}`,
  "type: audit",
  `status: ${pass ? "complete" : "draft"}`,
  "tags: [factory, drill, link-gate]",
  "---",
  "",
  `# Link gate drill: ${pass ? "PASS" : "FAIL"}`,
  "",
  `Control (HEAD, no change): ${control.caughtBy ? `RED, ${control.caughtBy}: ${control.detail}` : `green. ${control.detail}`}`,
  "",
  `Score: ${caught} of ${faults.length} caught = ${results.map((r) => (r.caughtBy && r.caughtBy !== "INVALID" ? 1 : 0)).join(" + ")}. Run took ${Math.round((Date.now() - t0) / 60000)} min.`,
  "",
  "| # | Type | Planted fault | Caught by | Evidence |",
  "|---|---|---|---|---|",
  ...results.map((r) => `| ${r.id} | ${r.type} | ${r.what} | ${r.caughtBy ?? "MISSED"} | ${(r.detail || "").replace(/\|/g, "/").slice(0, 180)} |`),
  "",
  "Bias: the faults were written by the same agent that wrote the gate. Treat the score as an upper bound.",
  "",
].join("\n");
writeFileSync(join(repo, "factory/DRILL.md"), md);
console.log(md);
process.exit(pass ? 0 : 1);
