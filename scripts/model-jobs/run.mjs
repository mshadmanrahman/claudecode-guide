#!/usr/bin/env node
/**
 * Runs a set of office jobs on several Claude models through Claude Code
 * and records time, tokens, list-price cost and an automatic score for each run.
 *
 * Usage:
 *   node scripts/model-jobs/run.mjs --out public/data/claude-models-office-jobs.json
 *   node scripts/model-jobs/run.mjs --models haiku,sonnet --runs 1 --jobs sales-csv
 *   node scripts/model-jobs/run.mjs --set hard --runs 5 --out public/data/claude-models-hard-jobs.json
 *   node scripts/model-jobs/run.mjs --set hard --tools read --jobs warehouse-log,expense-claims
 *
 * Every run starts in an empty HOME and a fresh folder that holds only the
 * job's files, so nothing from your own setup is involved. That empty HOME has
 * no login: set ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN or ANTHROPIC_BASE_URL.
 * See README.md in this folder.
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, readFileSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hardJobs } from './hard-jobs.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const FIX = join(HERE, 'fixtures');

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i === -1 ? fallback : argv[i + 1];
};
const OUT = arg('out', null);
const MODELS = arg('models', 'haiku,sonnet,opus,fable').split(',');
const RUNS = Number(arg('runs', '3'));
const ONLY_JOBS = arg('jobs', null)?.split(',');
// office: the first seven jobs. hard: the harder ten in hard-jobs.mjs.
const SET = arg('set', 'office');
// code: Claude may read files and run shell commands. read: Claude may only read files, so it cannot run code.
const TOOLS = arg('tools', 'code');
const CONCURRENCY = Number(arg('concurrency', '4'));
// Not the OS temp folder, and no folder above it may hold a CLAUDE.md.
const WORK = resolve(arg('work', join(homedir(), 'ccg-jobs-work')));
const PASS_ENV = ['PATH', 'TERM', 'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_BASE_URL'];

const readJson = (...p) => JSON.parse(readFileSync(join(FIX, ...p), 'utf8'));

/* ------------------------------------------------------------------ */
/*  Reading a model's reply                                            */
/* ------------------------------------------------------------------ */

/** The first JSON value in a reply, with or without a code fence around it. */
function extractJson(text) {
  const cleaned = String(text).replace(/```(?:json)?/gi, '').trim();
  try {
    return { value: JSON.parse(cleaned), clean: cleaned === String(text).trim() };
  } catch {
    /* fall through to a search */
  }
  const start = cleaned.search(/[[{]/);
  if (start === -1) return { value: null, clean: false };
  const open = cleaned[start];
  const close = open === '[' ? ']' : '}';
  for (let end = cleaned.lastIndexOf(close); end > start; end = cleaned.lastIndexOf(close, end - 1)) {
    try {
      return { value: JSON.parse(cleaned.slice(start, end + 1)), clean: false };
    } catch {
      /* try a shorter slice */
    }
  }
  return { value: null, clean: false };
}

const fold = (s) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/* ------------------------------------------------------------------ */
/*  The seven jobs                                                     */
/* ------------------------------------------------------------------ */

const ACTION_ITEMS = [
  { owner: 'Jonas', task: /vat|tax/i, due: '2026-11-04', note: 'Run the VAT tests against the sandbox' },
  { owner: 'Priya', task: /customer|list|abandon/i, due: '2026-11-03', note: 'Pull the list of five customers ("tomorrow")' },
  { owner: 'Leila', task: /session|recommend|interview|cart|customer/i, due: '2026-11-09', note: 'Run five sessions, recommend at next sync' },
  { owner: 'Tomas', task: /pricing|test|write/i, due: '2026-11-10', note: 'Call the pricing test and send the write-up' },
  { owner: 'Leila', task: /safari|toggle/i, due: '2026-11-05', note: 'Fix the Safari toggle (handed over from Jonas)' },
  { owner: 'Priya', task: /article|draft/i, due: '2026-11-06', note: 'Draft the help article' },
  { owner: 'Amara', task: /vendor|plan|help ?desk|contract|notice/i, due: '2026-11-13', note: 'Decide the plan and email the vendor (13th, not the 16th)' },
  { owner: 'Priya', task: /refund/i, due: '2026-11-05', note: 'Refund test on staging (moved from Friday to Thursday)' },
  { owner: 'Leila', task: /slide|deck/i, due: '2026-11-18', note: 'One slide for the quarterly deck' },
  { owner: 'Jonas', task: /slide|deck/i, due: '2026-11-18', note: 'One slide for the quarterly deck' },
  { owner: 'Tomas', task: /slide|deck/i, due: '2026-11-18', note: 'One slide for the quarterly deck' },
  { owner: 'Priya', task: /slide|deck/i, due: '2026-11-18', note: 'One slide for the quarterly deck' },
  { owner: 'Tomas', task: /review/i, due: null, note: 'Review the article for tone (no date)' },
  { owner: 'Tomas', task: /announce|newsletter/i, due: null, note: 'Draft the checkout announcement (no date)' },
];

const JOBS = [
  {
    id: 'action-items',
    title: 'Meeting transcript to action items',
    files: ['transcript.txt'],
    prompt:
      'Read transcript.txt in this folder. It is the transcript of a meeting held on Monday, 2 November 2026. ' +
      'List every action item that someone agreed to do. If one task was given to several people, list it once per person. ' +
      'Use the due date that was finally agreed, as YYYY-MM-DD, or null when no date was set. ' +
      'Leave out things that were discussed but not assigned. ' +
      'Reply with only a JSON array of objects with the keys owner, task and due. No other text.',
    score(value) {
      const items = Array.isArray(value) ? value.filter((x) => x && typeof x === 'object') : [];
      const used = new Set();
      const checks = ACTION_ITEMS.map((want) => {
        const hit = items.findIndex(
          (got, i) =>
            !used.has(i) &&
            fold(got.owner).includes(fold(want.owner)) &&
            want.task.test(String(got.task)) &&
            (got.due ?? null) === want.due,
        );
        if (hit !== -1) used.add(hit);
        return { check: `${want.owner}: ${want.note}`, pass: hit !== -1 };
      });
      return { checks, extra: items.length - used.size };
    },
  },
  {
    id: 'sales-csv',
    title: 'Spreadsheet totals from a 240-row CSV',
    files: ['sales.csv'],
    prompt:
      'sales.csv in this folder lists orders for July to September 2026. Using completed orders only (status is completed), ' +
      'work out the revenue per region (units times unit_price), the product with the most units sold, and the month with the highest revenue. ' +
      'Also count the refunded orders. Reply with only a JSON object in this shape, with revenue rounded to 2 decimals: ' +
      '{"revenue_by_region": {"North": 0, "South": 0, "East": 0, "West": 0}, "top_product_by_units": "", "best_month": "YYYY-MM", "refunded_orders": 0}',
    score(value) {
      const want = readJson('sales-csv', 'expected.json');
      const got = value && typeof value === 'object' ? value : {};
      const checks = Object.entries(want.revenue_by_region).map(([region, amount]) => ({
        check: `Revenue, ${region}`,
        pass: Math.abs(Number(got.revenue_by_region?.[region]) - amount) < 0.005,
      }));
      checks.push({ check: 'Top product by units', pass: fold(got.top_product_by_units) === fold(want.top_product_by_units) });
      checks.push({ check: 'Best month', pass: got.best_month === want.best_month });
      checks.push({ check: 'Refunded orders', pass: Number(got.refunded_orders) === want.refunded_orders });
      return { checks, extra: 0 };
    },
  },
  {
    id: 'handbook-qa',
    title: 'Ten questions about a staff handbook',
    files: ['handbook.md', 'questions.json'],
    prompt:
      'Read handbook.md and questions.json in this folder. Answer each question from the handbook only, in at most 12 words. ' +
      'If the handbook does not say, answer exactly: not stated. Reply with only a JSON object with the keys q1 to q10.',
    score(value) {
      const got = value && typeof value === 'object' ? value : {};
      const rules = {
        q1: [/\b25\b/, 'First-year leave is 25 days'],
        q2: [/\b28\b/, 'Six years of service gives 28 days (25 + 3)'],
        q3: [/\b30\b/, 'Expense claims within 30 days'],
        q4: [/\b55\b/, 'Meal allowance abroad is 55 euros'],
        q5: [/\b(2|two)\b\s*months?/i, 'Three years of service: 2 months notice'],
        q6: [/^(?=.*people)(?=.*director)/i, '15 days abroad: People team and director'],
        q7: [/^\W*not stated\W*$/i, 'Pets: not stated'],
        q8: [/^\W*not stated\W*$/i, 'Contractor learning budget: not stated'],
        q9: [/\b36\b|\b(3|three)\s+years\b/i, 'Laptop every 36 months'],
        q10: [/\b18\b/, 'Twins: 18 weeks (16 + 2)'],
      };
      const checks = Object.entries(rules).map(([q, [re, label]]) => ({ check: label, pass: re.test(String(got[q] ?? '')) }));
      return { checks, extra: 0 };
    },
  },
  {
    id: 'email-rewrite',
    title: 'Cut a 300-word email to 120 words',
    files: ['draft.txt'],
    prompt:
      'Read draft.txt in this folder. Rewrite the email so the body is at most 120 words. ' +
      'Keep every date, time, place, amount and name a reader needs in order to act. ' +
      'Do not use exclamation marks or the word unfortunately. ' +
      'Reply with only a JSON object: {"subject": "", "body": ""}',
    score(value) {
      const body = String(value?.body ?? '');
      const all = `${value?.subject ?? ''}\n${body}`;
      const words = body.split(/\s+/).filter(Boolean).length;
      const checks = [
        { check: `Body is 120 words or fewer (was ${words})`, pass: words > 0 && words <= 120 },
        { check: 'Keeps the meeting date, 17 November', pass: /17(th)?\s+Nov|Nov(ember)?\.?\s+17/i.test(body) },
        { check: 'Keeps the time, 14:00', pass: /14[:.]00|\b2(:00)?\s?p\.?m/i.test(body) },
        { check: 'Keeps the room, 4B', pass: /4B/i.test(body) },
        { check: 'Keeps the amount, 38,500 euros', pass: /38[,. \u00a0]?500/.test(body) },
        { check: 'Keeps the comment deadline, 13 November', pass: /13(th)?\s+Nov|Nov(ember)?\.?\s+13/i.test(body) },
        { check: 'Keeps the name, Dr. Okafor', pass: /Okafor/.test(body) },
        { check: 'No exclamation marks', pass: body.length > 0 && !all.includes('!') },
        { check: 'Does not use "unfortunately"', pass: body.length > 0 && !/unfortunately/i.test(all) },
      ];
      return { checks, extra: 0 };
    },
  },
  {
    id: 'invoice-extract',
    title: 'Twelve invoices to structured data',
    files: ['invoices.txt'],
    prompt:
      'invoices.txt in this folder holds 12 documents. For each one, extract the document number, the vendor name, ' +
      'the document date as YYYY-MM-DD, the total of that document including tax (not a balance or an amount outstanding), ' +
      'and the ISO 4217 currency code. A credit note has a negative total. ' +
      'Reply with only a JSON array of 12 objects in document order, with the keys invoice_number, vendor, date, total, currency. total is a number.',
    score(value) {
      const want = readJson('invoice-extract', 'expected.json');
      const got = Array.isArray(value) ? value : [];
      const id = (s) => fold(s).replace(/[#\s]/g, '').replace(/^(invoice|no\.?|nr\.?)/, '');
      const checks = [];
      want.forEach((w, i) => {
        const g = got[i] || {};
        const n = i + 1;
        checks.push({ check: `Doc ${n} number`, pass: id(g.invoice_number) === id(w.invoice_number) });
        checks.push({ check: `Doc ${n} vendor`, pass: fold(g.vendor).includes(fold(w.vendor)) });
        checks.push({ check: `Doc ${n} date`, pass: g.date === w.date });
        checks.push({ check: `Doc ${n} total`, pass: typeof g.total === 'number' && Math.abs(g.total - w.total) < 0.005 });
        checks.push({ check: `Doc ${n} currency`, pass: String(g.currency).toUpperCase() === w.currency });
      });
      return { checks, extra: Math.max(0, got.length - want.length) };
    },
  },
  {
    id: 'policy-cases',
    title: 'Apply a staff handbook to twelve edge cases',
    files: ['handbook.md', 'cases.json'],
    prompt:
      'Read handbook.md and cases.json in this folder. Each case describes an employee. Answer each case by applying the handbook rules, ' +
      'in at most 15 words. Employees are full-time unless the case says otherwise. ' +
      'Reply with only a JSON object with the keys c1 to c12.',
    score(value) {
      const got = value && typeof value === 'object' ? value : {};
      const rules = {
        c1: [/16[.,]2\b/, 'Part-time 60% with five years: 27 x 0.6 = 16.2 days'],
        c2: [/^(?=.*\b(5|five)\b)(?=.*\b(3|three)\b)/i, 'Carry over 5 days, lose 3'],
        c3: [/\b880\b/, 'Hotel 3 x 220 plus meals 4 x 55 = 880 euros'],
        c4: [/^(?!.*\b(12|twelve)\b.*(can|approved|allowed)).*\b(8|eight)\b/i, 'Only 8 of the 12 days fit under the 40-day cap'],
        c5: [/\b(2|two)\b\s*months?/i, 'Exactly five years: 2 months notice'],
        c6: [/^(?=.*2028)(?=.*(april|\b0?4\b))/i, 'Joined after 1 October 2026: review effective 1 April 2028'],
        c7: [/\b150\b/, '600 minus 450 leaves 150 euros'],
        c8: [/^(?=.*receipt)(?=.*(30 days|late|director|deadline|41 days))/i, 'Late claim and missing receipt'],
        c9: [/\b(2|two)\b\s*weeks?|\b14\s*days/i, 'Probation: two weeks notice'],
        c10: [/^\W*no\b/i, 'No gifts during an open tender'],
        c11: [/^\W*no\b/i, 'Secondary caregiver leave: three blocks at most'],
        c12: [/^(?=.*premium)(?=.*director)/i, 'Premium economy with a director\'s approval'],
      };
      const checks = Object.entries(rules).map(([q, [re, label]]) => ({ check: label, pass: re.test(String(got[q] ?? '')) }));
      return { checks, extra: 0 };
    },
  },
  {
    id: 'reconcile',
    title: 'Reconcile a bank statement against a ledger',
    files: ['ledger.csv', 'bank.csv'],
    prompt:
      'ledger.csv and bank.csv in this folder list the same month of payments. Match them by reference. ' +
      'A bank date that is a day or two later than the ledger date is normal, and so are differences in upper or lower case, ' +
      'spaces around a reference, and thousands separators in amounts. ' +
      'List every reference that does not reconcile, with one of these types: missing_in_bank, missing_in_ledger, amount_mismatch, duplicate_in_bank. ' +
      'Reply with only a JSON array of objects with the keys reference and type.',
    score(value) {
      const want = readJson('reconcile', 'expected.json');
      const got = Array.isArray(value) ? value.filter((x) => x && typeof x === 'object') : [];
      const norm = (s) => String(s ?? '').trim().toUpperCase();
      const used = new Set();
      const checks = want.map((w) => {
        const hit = got.findIndex((g, i) => !used.has(i) && norm(g.reference) === w.reference && g.type === w.type);
        if (hit !== -1) used.add(hit);
        return { check: `${w.reference} ${w.type}`, pass: hit !== -1 };
      });
      return { checks, extra: got.length - used.size };
    },
  },
];

/* ------------------------------------------------------------------ */
/*  One run                                                            */
/* ------------------------------------------------------------------ */

function runClaude(args, cwd, home) {
  const env = { HOME: home };
  for (const k of PASS_ENV) if (process.env[k]) env[k] = process.env[k];
  return new Promise((done) => {
    const child = spawn('claude', args, { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    const timer = setTimeout(() => child.kill('SIGKILL'), 1_200_000);
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (err += d));
    child.on('close', (code) => {
      clearTimeout(timer);
      done({ code, out, err });
    });
  });
}

async function runOne(job, model, run, slot) {
  const home = join(WORK, `slot-${slot}`, 'home');
  const proj = join(WORK, `slot-${slot}`, 'proj');
  rmSync(home, { recursive: true, force: true });
  rmSync(proj, { recursive: true, force: true });
  mkdirSync(home, { recursive: true });
  mkdirSync(proj, { recursive: true });
  for (const f of job.files) copyFileSync(join(FIX, job.dir ?? job.id, f), join(proj, f));

  const started = Date.now();
  const res = await runClaude(
    [
      '-p', job.prompt,
      '--output-format', 'stream-json', '--verbose',
      '--model', model,
      '--no-session-persistence',
      '--permission-mode', 'dontAsk',
      ...(TOOLS === 'read'
        ? ['--tools', 'Read', '--allowedTools', 'Read']
        : ['--allowedTools', 'Read', 'Bash', 'Glob', 'Grep', '--disallowedTools', 'WebFetch', 'WebSearch']),
    ],
    proj,
    home,
  );
  const wallMs = Date.now() - started;
  const base = { job: job.id, modelAlias: model, run };
  // The stream is one JSON message per line. The last "result" message carries the totals;
  // the assistant messages before it show which tools the model used, and on what.
  let json = null;
  const toolCalls = [];
  for (const line of res.out.split('\n')) {
    if (!line.trim()) continue;
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      continue;
    }
    if (msg.type === 'result') json = msg;
    if (msg.type === 'assistant')
      for (const block of msg.message?.content ?? [])
        if (block.type === 'tool_use') {
          const input = block.input ?? {};
          toolCalls.push({ tool: block.name, input: String(input.command ?? input.file_path ?? input.pattern ?? JSON.stringify(input)).slice(0, 400) });
        }
  }
  if (!json) return { ...base, error: `exit ${res.code}: ${(res.err || res.out).slice(0, 300)}`, wallMs };
  // A run that never reached the model (a usage limit, a login problem) is an error, not a wrong answer.
  if (json.is_error || !json.usage || (json.usage.input_tokens || 0) + (json.usage.cache_creation_input_tokens || 0) + (json.usage.cache_read_input_tokens || 0) === 0)
    return { ...base, error: String(json.result ?? json.subtype ?? 'no response').slice(0, 300), wallMs };
  const u = json.usage || {};
  const { value, clean } = extractJson(json.result);
  const { checks, extra } = job.score(value);
  const passed = checks.filter((c) => c.pass).length;
  const main = Object.entries(json.modelUsage || {}).sort((a, b) => b[1].costUSD - a[1].costUSD)[0];
  return {
    ...base,
    model: main ? main[0] : null,
    passed,
    checks: checks.length,
    failed: checks.filter((c) => !c.pass).map((c) => c.check),
    extraItems: extra,
    replyWasOnlyJson: clean,
    durationMs: json.duration_ms,
    apiMs: json.duration_api_ms,
    wallMs,
    turns: json.num_turns,
    inputTokens: (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0),
    uncachedInput: u.input_tokens || 0,
    cacheWrite: u.cache_creation_input_tokens || 0,
    cacheRead: u.cache_read_input_tokens || 0,
    outputTokens: u.output_tokens || 0,
    thinkingTokens: u.output_tokens_details?.thinking_tokens ?? null,
    costUsd: json.total_cost_usd,
    modelUsage: json.modelUsage,
    permissionDenials: (json.permission_denials || []).length,
    toolCalls,
    reply: String(json.result ?? ''),
  };
}

/* ------------------------------------------------------------------ */
/*  Main                                                               */
/* ------------------------------------------------------------------ */

const version = spawnSync('claude', ['--version'], { encoding: 'utf8' }).stdout.trim();
const jobs = (SET === 'hard' ? hardJobs({ readJson }) : JOBS).filter((j) => !ONLY_JOBS || ONLY_JOBS.includes(j.id));
const queue = [];
// Runs are interleaved by model so that no model gets all the warm-cache or busy-hour slots.
for (let run = 1; run <= RUNS; run++) for (const job of jobs) for (const model of MODELS) queue.push({ job, model, run });
console.error(`Claude Code ${version} · ${queue.length} runs · ${CONCURRENCY} at a time · work dir ${WORK}`);

const results = [];
let next = 0;
async function worker(slot) {
  while (next < queue.length) {
    const { job, model, run } = queue[next++];
    const r = await runOne(job, model, run, slot);
    results.push(r);
    console.error(
      r.error
        ? `${job.id.padEnd(16)} ${model.padEnd(7)} #${run} ERROR ${r.error}`
        : `${job.id.padEnd(16)} ${model.padEnd(7)} #${run} ${String(r.passed).padStart(2)}/${r.checks} extra ${r.extraItems} ${(r.durationMs / 1000).toFixed(1).padStart(6)}s turns ${r.turns} in ${r.inputTokens} out ${r.outputTokens} $${r.costUsd.toFixed(4)}`,
    );
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, (_, i) => worker(i + 1)));

const order = (r) => `${jobs.findIndex((j) => j.id === r.job)}-${MODELS.indexOf(r.modelAlias)}-${r.run}`;
results.sort((a, b) => order(a).localeCompare(order(b)));

const report = {
  measuredOn: new Date().toISOString().slice(0, 10),
  claudeCodeVersion: version,
  platform: `${process.platform} ${process.arch}`,
  set: SET,
  tools: TOOLS,
  runsPerCell: RUNS,
  concurrency: CONCURRENCY,
  settings:
    `claude -p <prompt> --output-format stream-json --verbose --model <alias> --permission-mode dontAsk ${TOOLS === 'read' ? '--tools Read --allowedTools Read' : '--allowedTools Read Bash Glob Grep --disallowedTools WebFetch WebSearch'}; default effort; empty HOME; folder holds only the job files`,
  jobs: jobs.map((j) => ({ id: j.id, title: j.title, files: j.files, prompt: j.prompt })),
  fixtures: Object.fromEntries(jobs.map((j) => [j.id, readdirSync(join(FIX, j.dir ?? j.id))])),
  results,
};
if (OUT) {
  let merged = report;
  if (ONLY_JOBS && existsSync(OUT)) {
    // Re-running some jobs replaces only those jobs' rows.
    const prev = JSON.parse(readFileSync(OUT, 'utf8'));
    const mine = new Set(jobs.map((j) => j.id));
    merged = {
      ...prev,
      measuredOn: report.measuredOn,
      jobs: [...prev.jobs.filter((j) => !mine.has(j.id)), ...report.jobs],
      fixtures: { ...prev.fixtures, ...report.fixtures },
      results: [...prev.results.filter((r) => !mine.has(r.job)), ...results],
    };
  }
  mkdirSync(dirname(resolve(OUT)), { recursive: true });
  writeFileSync(OUT, JSON.stringify(merged, null, 2) + '\n');
  console.error(`Wrote ${OUT}`);
} else {
  process.stdout.write(JSON.stringify(report, null, 2) + '\n');
}
