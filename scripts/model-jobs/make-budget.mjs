#!/usr/bin/env node
/**
 * Writes fixtures/budget-rollup/: four department cost files that each work
 * differently, an exchange-rate file, a budget file, notes.md that explains
 * them, and the answer key. Seeded, so the files are the same on every run:
 *   node scripts/model-jobs/make-budget.mjs
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'budget-rollup');
let seed = 90210;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const between = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
const pick = (list) => list[Math.floor(rand() * list.length)];
const mm = (m) => String(m).padStart(2, '0');
const cents = (c) => (c / 100).toFixed(2);

/* Engineering: monthly rows, three cost columns, EUR. Thirteen rows: the last is January 2027. */
const eng = [];
for (let i = 0; i < 13; i++) {
  const month = i < 12 ? `2026-${mm(i + 1)}` : '2027-01';
  eng.push({ month, salaries: between(61000, 66000) * 100, contractors: between(6000, 14000) * 100, cloud: between(7000, 11000) * 100 });
}
const engActual = eng.filter((r) => r.month.startsWith('2026')).reduce((s, r) => s + r.salaries + r.contractors + r.cloud, 0);

/* Marketing: quarterly rows per line, thousands of EUR with one decimal. Q3 has restated values on two lines. */
const mktItems = ['Paid search', 'Events', 'Agency fees', 'Content', 'Sponsorship'];
const mkt = [];
for (const q of ['Q1', 'Q2', 'Q3', 'Q4'])
  for (const item of mktItems) mkt.push({ quarter: q, item, tenths: between(180, 620), restated: null });
mkt.find((r) => r.quarter === 'Q3' && r.item === 'Agency fees').restated = 212; // was higher, agency credit
mkt.find((r) => r.quarter === 'Q3' && r.item === 'Agency fees').tenths = 548;
mkt.find((r) => r.quarter === 'Q3' && r.item === 'Events').restated = 305;
mkt.find((r) => r.quarter === 'Q3' && r.item === 'Events').tenths = 451;
const mktActual = mkt.reduce((s, r) => s + (r.restated ?? r.tenths) * 100 * 100, 0); // tenths of thousands -> cents
const mktNaive = mkt.reduce((s, r) => s + r.tenths * 100 * 100, 0);

/* Exchange rates: EUR per 1 USD, monthly average. */
const fx = [];
let rate = 9210;
for (let m = 1; m <= 12; m++) {
  rate += between(-90, 90);
  fx.push({ month: `2026-${mm(m)}`, rate: rate / 10000 });
}

/* Sales: USD lines with a date, quarterly Subtotal rows, and Intercompany lines to leave out. */
const salesCats = ['Travel', 'Commissions', 'CRM licences', 'Client events', 'Training'];
const sales = [];
let salesActualEur = 0; // in EUR, unrounded
let salesNaiveUsd = 0;
let interEur = 0;
for (let q = 0; q < 4; q++) {
  let subtotal = 0;
  for (let k = 0; k < 16; k++) {
    const m = q * 3 + 1 + Math.floor(rand() * 3);
    const d = between(1, 28);
    const inter = k === 5 || k === 11;
    const usd = inter ? between(9000, 16000) * 100 : between(1800, 9500) * 100 + between(0, 99);
    const category = inter ? 'Intercompany' : pick(salesCats);
    sales.push({ date: `2026-${mm(m)}-${mm(d)}`, category, description: inter ? 'Recharge from Halden Inc' : `${category} ${between(100, 999)}`, usd });
    subtotal += usd;
    salesNaiveUsd += usd;
    const eur = (usd / 100) * fx[m - 1].rate;
    if (inter) interEur += eur;
    else salesActualEur += eur;
  }
  sales.push({ date: `2026-${mm(q * 3 + 3)}-${q === 0 || q === 3 ? 31 : 30}`, category: 'Subtotal', description: `Quarter ${q + 1} subtotal`, usd: subtotal });
}
sales.sort((a, b) => (a.date === b.date ? (a.category === 'Subtotal') - (b.category === 'Subtotal') : a.date.localeCompare(b.date)));

/* Operations: EUR lines, four credits that count, and one line keyed twice. */
const opsCats = ['Facilities', 'Logistics', 'Insurance', 'Equipment', 'Utilities'];
const ops = [];
for (let m = 1; m <= 12; m++) {
  ops.push({ date: `2026-${mm(m)}-01`, category: 'Facilities', description: 'Rent, Kiln Road', c: 1425000 });
  for (let k = 0; k < 3; k++) {
    const category = pick(opsCats);
    ops.push({ date: `2026-${mm(m)}-${mm(between(2, 28))}`, category, description: `${category} ${between(100, 999)}`, c: between(900, 14000) * 100 + between(0, 99) });
  }
}
for (const [date, description, c] of [
  ['2026-03-19', 'Insurance premium refund', -310000],
  ['2026-06-08', 'Logistics supplier credit note', -182550],
  ['2026-09-23', 'Utilities overbilling credit', -96400],
  ['2026-12-11', 'Equipment trade-in credit', -420000],
])
  ops.push({ date, category: description.split(' ')[0], description, c });
const dupe = { date: '2026-08-14', category: 'Facilities', description: 'Roof repair, Kiln Road', c: 1870000 };
ops.push(dupe, { ...dupe });
ops.sort((a, b) => a.date.localeCompare(b.date));
const opsActual = ops.reduce((s, r) => s + r.c, 0) - dupe.c;

/* Budgets are set so that each trap flips a department's result when it is missed. */
const round = (c) => Math.round(c / 100);
const actual = {
  Engineering: round(engActual),
  Marketing: round(mktActual),
  Sales: Math.round(salesActualEur),
  Operations: round(opsActual),
};
const budget = {
  Engineering: Math.round((actual.Engineering - 21000) / 1000) * 1000, // over budget; adding January 2027 makes it worse, not flipped
  Marketing: Math.round((actual.Marketing + 30000) / 1000) * 1000, // under; the unrestated figures would put it over
  Sales: Math.round((actual.Sales + 40000) / 1000) * 1000, // under; counting intercompany would put it over
  Operations: Math.round((actual.Operations + 9000) / 1000) * 1000, // under; counting the duplicate would put it over
};
const over = Object.keys(actual).filter((d) => actual[d] > budget[d]);
const totalVariance = Object.keys(actual).reduce((s, d) => s + actual[d] - budget[d], 0);

/* Sanity: each trap really flips. */
if (!(round(mktNaive) > budget.Marketing)) throw new Error('marketing trap does not flip');
if (!(Math.round(salesActualEur + interEur) > budget.Sales)) throw new Error('sales trap does not flip');
if (!(round(opsActual + dupe.c) > budget.Operations)) throw new Error('operations trap does not flip');

const csv = (head, rows) => [head.join(','), ...rows.map((r) => r.join(','))].join('\n') + '\n';
writeFileSync(join(DIR, 'engineering.csv'), csv(['month', 'salaries', 'contractors', 'cloud'], eng.map((r) => [r.month, cents(r.salaries), cents(r.contractors), cents(r.cloud)])));
writeFileSync(join(DIR, 'marketing.csv'), csv(['quarter', 'line', 'amount', 'restated'], mkt.map((r) => [r.quarter, r.item, (r.tenths / 10).toFixed(1), r.restated === null ? '' : (r.restated / 10).toFixed(1)])));
writeFileSync(join(DIR, 'sales.csv'), csv(['date', 'category', 'description', 'amount_usd'], sales.map((r) => [r.date, r.category, r.description, cents(r.usd)])));
writeFileSync(join(DIR, 'operations.csv'), csv(['date', 'category', 'description', 'amount'], ops.map((r) => [r.date, r.category, `"${r.description}"`, cents(r.c)])));
writeFileSync(join(DIR, 'fx.csv'), csv(['month', 'eur_per_usd'], fx.map((r) => [r.month, r.rate.toFixed(4)])));
writeFileSync(join(DIR, 'budget.csv'), csv(['department', 'budget_2026_eur'], Object.entries(budget).map(([d, b]) => [d, b])));
writeFileSync(
  join(DIR, 'notes.md'),
  `# Notes on the 2026 cost files

From Sofia in finance. Each department keeps its costs its own way, so read this before you add anything up.

**Engineering** (engineering.csv). One row per month, in euros. A month's cost is salaries plus contractors plus cloud. The export runs one month past the year end, so check the dates.

**Marketing** (marketing.csv). One row per quarter and cost line, in thousands of euros, so 41.5 means EUR 41,500. After an agency credit and a cancelled event we restated part of the third quarter. Where the restated column has a value, that value replaces the amount.

**Sales** (sales.csv). The sales team sits in the US entity, so this file is in US dollars. Convert each line with the rate for its month in fx.csv, which gives euros per dollar. The export adds a Subtotal row at the end of each quarter, which is not a cost line. Lines in the Intercompany category are recharges that cancel out at group level, so leave them out.

**Operations** (operations.csv). In euros. Credits show as negative amounts and they count. One known error: the roof repair on 14 August was keyed twice. Count it once.

**Budget** (budget.csv). The approved budget for 2026 per department, in euros. A department is over budget when its actual spend is higher than its budget.
`,
);
writeFileSync(
  join(DIR, 'expected.json'),
  JSON.stringify({ actual_eur: actual, budget_eur: budget, over_budget: over, total_variance_eur: totalVariance, sales_actual_eur_unrounded: salesActualEur }, null, 2) + '\n',
);
console.log({ actual, budget, over, totalVariance });
