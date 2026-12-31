#!/usr/bin/env node
/**
 * Measures what Claude Code loads into context before you type, and what each
 * addition (CLAUDE.md, rules, skills, subagents, MCP servers) costs.
 *
 * Every scenario runs in a throwaway HOME and a throwaway project folder, so
 * nothing from your own setup leaks in. Each scenario is measured two ways:
 *
 *   1. `claude -p "/context"`            the breakdown Claude Code prints
 *   2. `claude -p "<one word prompt>" --output-format json`
 *                                         the input tokens the API reports
 *
 * Usage:
 *   node scripts/measure-context/measure.mjs --out public/data/claude-code-context-overhead.json
 *   node scripts/measure-context/measure.mjs --only claude-md      # one group
 *   node scripts/measure-context/measure.mjs --mcp-dir /path/with/node_modules
 *
 * Auth: the throwaway HOME has no login, so the run needs ANTHROPIC_API_KEY,
 * ANTHROPIC_AUTH_TOKEN or ANTHROPIC_BASE_URL in the environment. Each scenario
 * makes one small API request. See README.md in this folder.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(HERE, 'fixtures');

/* ------------------------------------------------------------------ */
/*  Arguments                                                          */
/* ------------------------------------------------------------------ */

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i === -1 ? fallback : argv[i + 1];
};
const OUT = arg('out', null);
const ONLY = arg('only', null);
const MODEL = arg('model', 'sonnet');
const MCP_DIR = arg('mcp-dir', null);
// Not the OS temp folder: in our runs Claude Code did not load a CLAUDE.md from a
// project under /tmp. No folder above this one may hold a CLAUDE.md either.
const WORK = resolve(arg('work', join(homedir(), 'ccg-measure-work')));
const PROMPT = 'Reply with the single word: ok';

const PASS_ENV = [
  'PATH',
  'TERM',
  'ANTHROPIC_API_KEY',
  'ANTHROPIC_AUTH_TOKEN',
  'ANTHROPIC_BASE_URL',
  ...(arg('pass-env', '') || '').split(',').filter(Boolean),
];

const HOME = join(WORK, 'home');
const PROJ = join(WORK, 'proj');

/* ------------------------------------------------------------------ */
/*  Fixture text                                                       */
/* ------------------------------------------------------------------ */

const TEMPLATES = ['nextjs-app', 'python-project', 'monorepo', 'pm-workspace'];
const template = (name) => readFileSync(join(FIXTURES, `template-${name}.md`), 'utf8');
const CORPUS_WORDS = TEMPLATES.map(template).join('\n').split(/(\s+)/);

/** The first `n` words of the four templates, repeated as needed, whitespace kept. */
function words(n) {
  const out = [];
  let count = 0;
  for (let i = 0; count < n; i = (i + 1) % CORPUS_WORDS.length) {
    const piece = CORPUS_WORDS[i];
    out.push(piece);
    if (piece.trim()) count += 1;
  }
  return out.join('').trim() + '\n';
}
const countWords = (text) => text.split(/\s+/).filter(Boolean).length;
const countLines = (text) => text.trimEnd().split('\n').length;

function put(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

const pad = (n) => String(n).padStart(2, '0');

function skill(i, { hidden = false } = {}) {
  const name = `lab-skill-${pad(i)}`;
  const description =
    `Lab skill ${pad(i)}. Use when the user asks for the quarterly release checklist number ${i}, ` +
    'wants the deployment runbook for the staging and production environments, or needs the ' +
    'rollback steps after a failed migration. Covers versioning, changelog and approvals.';
  return {
    name,
    description,
    text:
      `---\nname: ${name}\ndescription: ${description}\n` +
      (hidden ? 'disable-model-invocation: true\n' : '') +
      '---\n\nWhen this skill is invoked, reply with the single word ok and do nothing else.\n\n' +
      '## Reference notes\n\n' +
      words(1500),
  };
}

function agent(i) {
  const name = `lab-agent-${pad(i)}`;
  const description =
    `Lab agent ${pad(i)}. Reviews a pull request for correctness, missing tests and risky ` +
    'migrations, then reports findings ordered by severity. Use after a feature branch is ' +
    'ready and before it is pushed for human review.';
  return {
    name,
    description,
    text: `---\nname: ${name}\ndescription: ${description}\n---\n\n` + words(500),
  };
}

/* ------------------------------------------------------------------ */
/*  MCP servers under test                                             */
/* ------------------------------------------------------------------ */

const bin = (name) => join(MCP_DIR || '', 'node_modules', '.bin', name);
const pkgVersion = (pkg) => {
  try {
    return JSON.parse(readFileSync(join(MCP_DIR, 'node_modules', pkg, 'package.json'), 'utf8')).version;
  } catch {
    return null;
  }
};
const MCP_SERVERS = {
  filesystem: { pkg: '@modelcontextprotocol/server-filesystem', command: 'mcp-server-filesystem', args: [PROJ] },
  memory: { pkg: '@modelcontextprotocol/server-memory', command: 'mcp-server-memory', args: [] },
  'sequential-thinking': {
    pkg: '@modelcontextprotocol/server-sequential-thinking',
    command: 'mcp-server-sequential-thinking',
    args: [],
  },
  context7: { pkg: '@upstash/context7-mcp', command: 'context7-mcp', args: [] },
  playwright: { pkg: '@playwright/mcp', command: 'playwright-mcp', args: [] },
  'chrome-devtools': { pkg: 'chrome-devtools-mcp', command: 'chrome-devtools-mcp', args: [] },
};
function mcpConfig(names) {
  const mcpServers = {};
  for (const n of names) {
    const s = MCP_SERVERS[n];
    mcpServers[n] = { command: process.execPath, args: [bin(s.command), ...s.args] };
  }
  const file = join(WORK, 'mcp.json');
  writeFileSync(file, JSON.stringify({ mcpServers }, null, 2));
  return ['--mcp-config', file, '--strict-mcp-config'];
}

/* ------------------------------------------------------------------ */
/*  Scenarios                                                          */
/* ------------------------------------------------------------------ */

/** @type {Array<{id:string, group:string, label:string, setup?:()=>object|void, env?:object, args?:()=>string[], prompt?:string, model?:string}>} */
const scenarios = [];
const add = (s) => scenarios.push(s);

// Baseline, per model.
for (const m of ['haiku', 'sonnet', 'opus', 'fable']) {
  add({ id: `baseline-${m}`, group: 'baseline', label: `Empty folder, ${m}`, model: m });
}
add({
  id: 'baseline-tool-search-off',
  group: 'baseline',
  label: 'Empty folder, tool search off',
  env: { ENABLE_TOOL_SEARCH: 'false' },
});

// CLAUDE.md by size.
for (const n of [100, 250, 500, 1000, 2000, 5000]) {
  add({
    id: `claude-md-${n}w`,
    group: 'claude-md',
    label: `CLAUDE.md, ${n.toLocaleString('en-US')} words`,
    setup: () => {
      const text = words(n);
      put(join(PROJ, 'CLAUDE.md'), text);
      return { words: countWords(text), lines: countLines(text), bytes: Buffer.byteLength(text) };
    },
  });
}

// The site's own four templates, as published.
for (const t of TEMPLATES) {
  add({
    id: `template-${t}`,
    group: 'templates',
    label: `Template: ${t}`,
    setup: () => {
      const text = template(t);
      put(join(PROJ, 'CLAUDE.md'), text);
      return { words: countWords(text), lines: countLines(text), bytes: Buffer.byteLength(text) };
    },
  });
}

// Where the same 500 words live.
const FIVE_HUNDRED = () => words(500);
add({
  id: 'where-user-claude-md',
  group: 'where',
  label: '500 words in ~/.claude/CLAUDE.md',
  setup: () => put(join(HOME, '.claude', 'CLAUDE.md'), FIVE_HUNDRED()),
});
add({
  id: 'where-import',
  group: 'where',
  label: '500 words in a file that CLAUDE.md imports with @',
  setup: () => {
    put(join(PROJ, 'CLAUDE.md'), '# Project\n\n@docs/conventions.md\n');
    put(join(PROJ, 'docs', 'conventions.md'), FIVE_HUNDRED());
  },
});
add({
  id: 'where-rule-unscoped',
  group: 'where',
  label: '500 words in .claude/rules/ with no paths',
  setup: () => put(join(PROJ, '.claude', 'rules', 'conventions.md'), FIVE_HUNDRED()),
});
add({
  id: 'where-rule-scoped',
  group: 'where',
  label: '500 words in .claude/rules/ scoped to src/**/*.ts',
  setup: () =>
    put(
      join(PROJ, '.claude', 'rules', 'conventions.md'),
      '---\npaths:\n  - "src/**/*.ts"\n---\n\n' + FIVE_HUNDRED(),
    ),
});
add({
  id: 'where-subfolder',
  group: 'where',
  label: '500 words in packages/api/CLAUDE.md',
  setup: () => put(join(PROJ, 'packages', 'api', 'CLAUDE.md'), FIVE_HUNDRED()),
});
add({
  id: 'where-html-comment',
  group: 'where',
  label: '500 words inside an HTML comment in CLAUDE.md',
  setup: () => put(join(PROJ, 'CLAUDE.md'), '# Project\n\n<!--\n' + FIVE_HUNDRED() + '-->\n'),
});

// Skills.
for (const n of [1, 10, 50]) {
  add({
    id: `skills-${n}`,
    group: 'skills',
    label: `${n} project skill${n === 1 ? '' : 's'}`,
    setup: () => {
      for (let i = 1; i <= n; i++) {
        const s = skill(i);
        put(join(PROJ, '.claude', 'skills', s.name, 'SKILL.md'), s.text);
      }
      const s = skill(1);
      return { descriptionWords: countWords(s.description), bodyWords: countWords(s.text) };
    },
  });
}
add({
  id: 'skills-10-hidden',
  group: 'skills',
  label: '10 project skills with disable-model-invocation: true',
  setup: () => {
    for (let i = 1; i <= 10; i++) {
      const s = skill(i, { hidden: true });
      put(join(PROJ, '.claude', 'skills', s.name, 'SKILL.md'), s.text);
    }
  },
});
add({
  id: 'skills-1-invoked',
  group: 'skills',
  label: '1 project skill, invoked with /lab-skill-01',
  prompt: '/lab-skill-01',
  setup: () => {
    const s = skill(1);
    put(join(PROJ, '.claude', 'skills', s.name, 'SKILL.md'), s.text);
    return { bodyWords: countWords(s.text) };
  },
});

// Subagents.
for (const n of [1, 10]) {
  add({
    id: `agents-${n}`,
    group: 'agents',
    label: `${n} project subagent${n === 1 ? '' : 's'}`,
    setup: () => {
      for (let i = 1; i <= n; i++) {
        const a = agent(i);
        put(join(PROJ, '.claude', 'agents', `${a.name}.md`), a.text);
      }
      const a = agent(1);
      return { descriptionWords: countWords(a.description), bodyWords: countWords(a.text) };
    },
  });
}

// MCP servers, deferred (default) and loaded up front.
if (MCP_DIR) {
  for (const name of Object.keys(MCP_SERVERS)) {
    for (const off of [false, true]) {
      add({
        id: `mcp-${name}${off ? '-upfront' : ''}`,
        group: 'mcp',
        label: `MCP: ${name}${off ? ', tool search off' : ''}`,
        env: off ? { ENABLE_TOOL_SEARCH: 'false' } : {},
        args: () => mcpConfig([name]),
        setup: () => ({ package: MCP_SERVERS[name].pkg, version: pkgVersion(MCP_SERVERS[name].pkg) }),
      });
    }
  }
  for (const off of [false, true]) {
    add({
      id: `mcp-all-six${off ? '-upfront' : ''}`,
      group: 'mcp',
      label: `MCP: all six servers${off ? ', tool search off' : ''}`,
      env: off ? { ENABLE_TOOL_SEARCH: 'false' } : {},
      args: () => mcpConfig(Object.keys(MCP_SERVERS)),
    });
  }
}

/* ------------------------------------------------------------------ */
/*  Running Claude Code                                                */
/* ------------------------------------------------------------------ */

function claude(args, extraEnv = {}) {
  const env = { HOME, MCP_TIMEOUT: '60000' };
  for (const k of PASS_ENV) if (process.env[k]) env[k] = process.env[k];
  Object.assign(env, extraEnv);
  const res = spawnSync('claude', args, { cwd: PROJ, env, encoding: 'utf8', timeout: 240_000 });
  if (res.status !== 0) {
    throw new Error(`claude ${args.join(' ')} exited ${res.status}: ${(res.stderr || res.stdout || '').slice(0, 600)}`);
  }
  return res.stdout;
}

const toTokens = (s) => {
  const m = String(s).replace(/[~,]/g, '').trim().match(/^([\d.]+)\s*([kKmM]?)/);
  if (!m) return null;
  const mult = m[2].toLowerCase() === 'k' ? 1e3 : m[2].toLowerCase() === 'm' ? 1e6 : 1;
  return Math.round(parseFloat(m[1]) * mult);
};

/** Parses the Markdown that `claude -p "/context"` prints. */
function parseContext(md) {
  const out = { model: null, total: null, window: null, categories: {}, sections: {} };
  out.model = (md.match(/\*\*Model:\*\*\s*(\S+)/) || [])[1] || null;
  const tok = md.match(/\*\*Tokens:\*\*\s*([\d.]+[kKmM]?)\s*\/\s*([\d.]+[kKmM]?)/);
  if (tok) {
    out.total = toTokens(tok[1]);
    out.window = toTokens(tok[2]);
  }
  let section = null;
  for (const line of md.split('\n')) {
    const h = line.match(/^###\s+(.*)$/);
    if (h) {
      section = h[1].trim();
      continue;
    }
    const row = line.match(/^\|(.+)\|\s*$/);
    if (!row || !section) continue;
    const cells = row[1].split('|').map((c) => c.trim());
    if (/^-+$/.test(cells[0].replace(/[:\s]/g, ''))) continue;
    if (section.startsWith('Estimated usage')) {
      if (cells[0] === 'Category') continue;
      out.categories[cells[0]] = toTokens(cells[1]);
    } else {
      if (/^(Tokens|Source|Server|Path)$/i.test(cells[cells.length - 1]) || /^(Skill|Tool|Agent|Type|File|Name|Server)s?$/i.test(cells[0])) continue;
      (out.sections[section] ||= []).push(cells);
    }
  }
  return out;
}

function measure(s) {
  rmSync(HOME, { recursive: true, force: true });
  rmSync(PROJ, { recursive: true, force: true });
  mkdirSync(HOME, { recursive: true });
  mkdirSync(PROJ, { recursive: true });
  const input = (s.setup && s.setup()) || {};
  const model = s.model || MODEL;
  const extra = s.args ? s.args() : [];
  const common = ['--model', model, '--no-session-persistence', ...extra];

  const contextMd = claude(['-p', '/context', ...common], s.env);
  const context = parseContext(contextMd);

  const json = JSON.parse(claude(['-p', s.prompt || PROMPT, '--output-format', 'json', ...common], s.env));
  const u = json.usage || {};
  const first = (u.iterations && u.iterations[0]) || u;
  const sum = (x) => (x.input_tokens || 0) + (x.cache_creation_input_tokens || 0) + (x.cache_read_input_tokens || 0);
  return {
    id: s.id,
    group: s.group,
    label: s.label,
    model: context.model,
    input,
    env: s.env || {},
    context,
    request: {
      prompt: s.prompt || PROMPT,
      firstRequestInputTokens: sum(first),
      totalInputTokens: sum(u),
      uncached: u.input_tokens || 0,
      cacheWrite: u.cache_creation_input_tokens || 0,
      cacheRead: u.cache_read_input_tokens || 0,
      outputTokens: u.output_tokens || 0,
      apiRequests: (u.iterations || []).length || 1,
      costUsd: json.total_cost_usd,
      result: String(json.result || '').slice(0, 80),
    },
    contextRaw: contextMd,
  };
}

/* ------------------------------------------------------------------ */
/*  Main                                                               */
/* ------------------------------------------------------------------ */

// --reparse <file>: re-read the saved /context output in a dataset without calling Claude again.
const REPARSE = arg('reparse', null);
if (REPARSE) {
  const data = JSON.parse(readFileSync(REPARSE, 'utf8'));
  for (const r of data.results) r.context = parseContext(r.contextRaw);
  writeFileSync(REPARSE, JSON.stringify(data, null, 2) + '\n');
  console.error(`Re-parsed ${data.results.length} rows in ${REPARSE}`);
  process.exit(0);
}

const version = spawnSync('claude', ['--version'], { encoding: 'utf8' }).stdout.trim();
const selected = scenarios.filter((s) => !ONLY || s.group === ONLY || s.id.startsWith(ONLY));
const results = [];
const failures = [];
console.error(`Claude Code ${version} · ${selected.length} scenarios · work dir ${WORK}`);

for (const s of selected) {
  try {
    const r = measure(s);
    results.push(r);
    console.error(
      `${s.id.padEnd(34)} /context ${String(r.context.total).padStart(7)}  api ${String(r.request.firstRequestInputTokens).padStart(7)}  $${r.request.costUsd?.toFixed(4)}`,
    );
  } catch (e) {
    failures.push({ id: s.id, error: String(e.message || e) });
    console.error(`${s.id.padEnd(34)} FAILED ${String(e.message || e).slice(0, 300)}`);
  }
}

const report = {
  measuredOn: new Date().toISOString().slice(0, 10),
  claudeCodeVersion: version,
  platform: `${process.platform} ${process.arch}`,
  node: process.version,
  defaultModel: MODEL,
  prompt: PROMPT,
  method:
    'Each scenario runs in an empty HOME and an empty project folder. context = parsed output of `claude -p "/context"`. ' +
    'request = usage reported by the API for one `claude -p` request (uncached + cache write + cache read input tokens).',
  results,
  failures,
};

if (OUT) {
  let merged = report;
  if (ONLY && existsSync(OUT)) {
    // Re-running one group replaces only that group's rows.
    const prev = JSON.parse(readFileSync(OUT, 'utf8'));
    const ids = new Set(results.map((r) => r.id));
    merged = { ...prev, ...report, results: [...prev.results.filter((r) => !ids.has(r.id)), ...results] };
  }
  mkdirSync(dirname(resolve(OUT)), { recursive: true });
  writeFileSync(OUT, JSON.stringify(merged, null, 2) + '\n');
  console.error(`Wrote ${OUT}`);
} else {
  process.stdout.write(JSON.stringify(report, null, 2) + '\n');
}
process.exit(failures.length ? 1 : 0);
