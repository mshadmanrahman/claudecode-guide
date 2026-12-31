#!/usr/bin/env node
/**
 * Writes fixtures/warehouse-log/log.md and the answer key: opening stock for
 * twelve products at two sites, then about 900 log lines written the way
 * different clerks write them. Seeded, so the file is the same on every run:
 *   node scripts/model-jobs/make-warehouse.mjs
 *
 * The truth is simulated first. Some log lines are then shown with a mistake
 * (wrong quantity, wrong site, wrong product, or a movement that never
 * happened) and corrected by a later line. Other lines are noise that moves no
 * stock: quotes, reservations, notes.
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'warehouse-log');
let seed = 271828;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const between = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
const pick = (list) => list[Math.floor(rand() * list.length)];
const chance = (p) => rand() < p;

const SKUS = [
  { code: 'TM-350', name: 'trail mug', perCase: 24 },
  { code: 'HB-1L', name: 'hydration bottle', perCase: 12 },
  { code: 'CK-SET', name: 'camp cutlery set', perCase: 20 },
  { code: 'HL-200', name: 'headlamp', perCase: 10 },
  { code: 'DS-20', name: 'dry sack', perCase: 30 },
  { code: 'FA-KIT', name: 'first aid kit', perCase: 8 },
  { code: 'TP-BND', name: 'tent peg bundle', perCase: 50 },
  { code: 'SL-MAT', name: 'sleeping mat', perCase: 6 },
  { code: 'CM-STV', name: 'camp stove', perCase: 4 },
  { code: 'WB-500', name: 'water bladder', perCase: 16 },
  { code: 'RP-30', name: 'rope coil', perCase: 15 },
  { code: 'GT-PR', name: 'gaiter pair', perCase: 18 },
];
const SITES = ['Kiln Road', 'Harbour Lane'];
const CLERKS = ['AL', 'BM', 'CS', 'DT'];
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const sku = (code) => SKUS.find((s) => s.code === code);

/* Opening stock, in pieces. */
const stock = {};
for (const site of SITES) {
  stock[site] = {};
  for (const s of SKUS) stock[site][s.code] = s.perCase * between(20, 60) + between(0, s.perCase - 1);
}
const opening = JSON.parse(JSON.stringify(stock));

/* ---------- The true sequence of events ---------- */
const events = []; // { type, site, to, code, pieces, unit, n }
function qty(s, maxPieces) {
  // Either a number of whole cases or a number of loose pieces.
  if (chance(0.5) && maxPieces >= s.perCase) {
    const n = between(1, Math.min(14, Math.floor(maxPieces / s.perCase)));
    return { unit: 'cases', n, pieces: n * s.perCase };
  }
  const n = between(1, Math.min(90, maxPieces));
  return { unit: 'pcs', n, pieces: n };
}
const TYPES = ['receive', 'receive', 'ship', 'ship', 'ship', 'ship', 'transfer', 'writeoff', 'return_restock', 'return_scrap', 'count', 'noise', 'noise'];
for (let i = 0; i < 860; i++) {
  const type = pick(TYPES);
  const site = pick(SITES);
  const s = pick(SKUS);
  const have = stock[site][s.code];
  if (type === 'receive') {
    const q = qty(s, 400);
    stock[site][s.code] += q.pieces;
    events.push({ type, site, code: s.code, ...q });
  } else if (type === 'ship' || type === 'writeoff') {
    if (have < 5) { i--; continue; }
    const q = type === 'writeoff' ? { unit: 'pcs', n: between(1, Math.min(6, have)), pieces: 0 } : qty(s, Math.floor(have * 0.6));
    if (type === 'writeoff') q.pieces = q.n;
    stock[site][s.code] -= q.pieces;
    events.push({ type, site, code: s.code, ...q });
  } else if (type === 'transfer') {
    if (have < s.perCase * 2) { i--; continue; }
    const q = qty(s, Math.floor(have * 0.5));
    const to = SITES.find((x) => x !== site);
    stock[site][s.code] -= q.pieces;
    stock[to][s.code] += q.pieces;
    events.push({ type, site, to, code: s.code, ...q });
  } else if (type === 'return_restock' || type === 'return_scrap') {
    const n = between(1, 9);
    if (type === 'return_restock') stock[site][s.code] += n;
    events.push({ type, site, code: s.code, unit: 'pcs', n, pieces: n });
  } else if (type === 'count') {
    const counted = Math.max(0, have - pick([0, 0, 0, 1, 2, 3, -1]));
    stock[site][s.code] = counted;
    events.push({ type, site, code: s.code, counted });
  } else {
    events.push({ type, site, code: s.code, n: between(10, 300) });
  }
}
const truth = stock;

/* ---------- Mistakes: what the log line says instead, and the later correction ---------- */
const candidates = (pred) => events.map((e, i) => i).filter((i) => i < events.length - 12 && !events[i].mistake && pred(events[i]));
function plant(kind, pred, count) {
  for (let k = 0; k < count; k++) {
    const pool = candidates(pred);
    const i = pool[Math.floor(rand() * pool.length)];
    events[i].mistake = { kind, fixAfter: between(2, 10) };
  }
}
plant('quantity', (e) => ['receive', 'ship', 'transfer'].includes(e.type), 16);
plant('site', (e) => ['receive', 'ship', 'writeoff', 'return_restock'].includes(e.type), 10);
plant('product', (e) => ['receive', 'ship'].includes(e.type), 10);
/* Void lines are extra lines for movements that never happened. They are inserted, not picked. */
for (let k = 0; k < 10; k++) {
  const at = between(20, events.length - 15);
  const s = pick(SKUS);
  events.splice(at, 0, { type: 'ship', site: pick(SITES), code: s.code, ...qty(s, 200), mistake: { kind: 'void', fixAfter: between(2, 8) }, phantom: true });
}

/* ---------- Writing the lines ---------- */
const num = (n) => (n <= 12 && chance(0.35) ? WORDS[n] : String(n));
const product = (code) => pick([code, code, `${sku(code).name}s (${code})`, `${code} ${sku(code).name}s`]);
const amount = (e, n = e.n, unit = e.unit) => (unit === 'cases' ? `${num(n)} ${n === 1 ? 'case' : 'cases'}` : pick([`${n} pcs`, `${n} pieces`, `${n} units`, `${n} x`]));
const order = () => between(20100, 20999);
function text(e) {
  const p = product(e.code);
  const a = amount(e);
  const of = a.endsWith(' x') ? '' : ' of';
  switch (e.type) {
    case 'receive':
      return pick([`Received ${a}${of} ${p} from supplier, PO ${between(5100, 5999)}.`, `Goods in: ${a}${of} ${p}. Checked against the delivery note.`, `Delivery arrived, ${a}${of} ${p} put away.`, `Supplier dropped off ${a}${of} ${p}.`]);
    case 'ship':
      return pick([`Shipped ${a}${of} ${p} to order ${order()}.`, `Picked and dispatched ${a}${of} ${p} for order ${order()}.`, `Order ${order()} left the building: ${a}${of} ${p}.`, `Sent out ${a}${of} ${p}, order ${order()}.`]);
    case 'transfer':
      return pick([`Moved ${a}${of} ${p} from ${e.site} to ${e.to}.`, `Transfer to ${e.to}: ${a}${of} ${p} loaded on the van.`, `${a}${of} ${p} sent across to ${e.to} to cover their orders.`]).replace(/^[a-z]/, (c) => c.toUpperCase());
    case 'writeoff':
      return pick([`${a}${of} ${p} found damaged on the shelf, written off.`, `Wrote off ${a}${of} ${p}, crushed packaging.`, `Scrapped ${a}${of} ${p} after a forklift knock.`]).replace(/^[a-z]/, (c) => c.toUpperCase());
    case 'return_restock':
      return pick([`Return from order ${order()}: ${a}${of} ${p}, checked and back on the shelf.`, `Customer return, ${a}${of} ${p}. Good condition, restocked.`, `${a}${of} ${p} came back unopened from order ${order()}, put back into stock.`]).replace(/^[a-z]/, (c) => c.toUpperCase());
    case 'return_scrap':
      return pick([`Return from order ${order()}: ${a}${of} ${p}, damaged, not restocked.`, `Customer return, ${a}${of} ${p}. Used, binned, nothing goes back into stock.`, `${a}${of} ${p} came back broken from order ${order()}, disposed of.`]).replace(/^[a-z]/, (c) => c.toUpperCase());
    case 'count':
      return pick([`Cycle count ${e.code}: ${e.counted} pieces on the shelf.`, `Counted ${p}: ${e.counted} pieces.`, `Stock count, ${p}. ${e.counted} pieces counted.`]);
    default:
      return pick([
        `Quote sent to a customer for ${e.n} ${e.code}. Nothing picked yet.`,
        `Reserved ${e.n} pcs of ${p} for order ${order()}, ships next week.`,
        `Supplier says the next delivery of ${p} will be ${e.n} pieces, date to be confirmed.`,
        `Note: shelf label for ${e.code} replaced.`,
        `Customer asked whether we can do ${e.n} ${e.code} by Friday. Told them we would check.`,
        `Purchase order raised for ${between(5, 30)} cases of ${p}. Not delivered yet.`,
      ]);
  }
}

/* Build the shown version of each line, then queue the correction. */
const lines = [];
const pending = [];
let clock = new Date(Date.UTC(2027, 0, 4, 7, 30));
const stamp = () => {
  clock = new Date(clock.getTime() + between(3, 64) * 60000);
  if (clock.getUTCHours() >= 17) clock = new Date(Date.UTC(clock.getUTCFullYear(), clock.getUTCMonth(), clock.getUTCDate() + 1, 7, between(5, 55)));
  while ([0, 6].includes(clock.getUTCDay())) clock = new Date(clock.getTime() + 86400000);
  if (clock.getUTCMonth() > 2) throw new Error('the log ran past March');
  return `${String(clock.getUTCDate()).padStart(2, '0')} ${['Jan', 'Feb', 'Mar'][clock.getUTCMonth()]} ${String(clock.getUTCHours()).padStart(2, '0')}:${String(clock.getUTCMinutes()).padStart(2, '0')}`;
};
const put = (site, body) => {
  const id = `L${String(lines.length + 1).padStart(3, '0')}`;
  lines.push(`${id} | ${stamp()} | ${site} | ${pick(CLERKS)} | ${body}`);
  return id;
};
const corrections = [];
events.forEach((e) => {
  let shown = e;
  let fix = null;
  const m = e.mistake;
  if (m?.kind === 'quantity') {
    let wrong;
    do wrong = Math.max(1, e.n + pick([-3, -2, -1, 1, 2, 3, 9, 10])); while (wrong === e.n);
    if (String(e.n).length === 2 && chance(0.5)) wrong = Number(String(e.n).split('').reverse().join('')) || wrong;
    if (wrong === e.n) wrong = e.n + 1;
    shown = { ...e, n: wrong };
    fix = (id) => pick([`Correction to ${id}: the quantity should be ${amount(e)}, not ${amount(shown)}.`, `${id} was keyed wrong. It was ${amount(e)}, not ${amount(shown)}.`]);
  } else if (m?.kind === 'site') {
    const other = SITES.find((x) => x !== e.site);
    shown = { ...e, site: other };
    fix = (id) => pick([`${id} was booked at the wrong site. It happened at ${e.site}.`, `Correction: ${id} belongs to ${e.site}, not ${other}.`]);
  } else if (m?.kind === 'product') {
    let other;
    do other = pick(SKUS).code; while (other === e.code);
    shown = { ...e, code: other };
    fix = (id) => pick([`Correction to ${id}: the product was ${e.code}, not ${other}. Quantity as written.`, `${id} has the wrong product code. Should be ${e.code} instead of ${other}, same quantity.`]);
  } else if (m?.kind === 'void') {
    fix = (id) => pick([`${id} is void. That order was cancelled and the goods never left.`, `Please ignore ${id}: entered by mistake, nothing was shipped.`]);
  }
  // A case quantity shown with a different product keeps its count of cases, so the pieces follow the right product: say so through the truth.
  const id = put(shown.site, text(shown));
  if (fix) {
    pending.push({ due: lines.length + m.fixAfter, id, fix, site: e.site });
    corrections.push({ line: id, kind: m.kind });
  }
  for (const p of pending.filter((x) => x.due <= lines.length && !x.done)) {
    p.done = true;
    put(p.site, p.fix(p.id));
  }
});
for (const p of pending.filter((x) => !x.done)) put(p.site, p.fix(p.id));

const table = (rows) => ['| Product | Code | Pieces per case | Kiln Road | Harbour Lane |', '|---|---|---|---|---|', ...rows].join('\n');
const md = `# Halden Outdoor warehouse log, January to March 2027

## How to read this log

- Stock is counted in pieces. A case holds a fixed number of pieces, shown in the table below.
- Each line has an id, a date and time, the site where it was entered, the clerk's initials, and what happened. Unless the text says otherwise, a line is about the site it was entered at.
- Only physical movements change stock: goods received, goods shipped, transfers between the two sites, write-offs, and returns that are put back on the shelf. Quotes, reservations, purchase orders, questions and notes change nothing. A return that is not restocked changes nothing.
- A cycle count sets the stock of that product at that site to the counted number of pieces at that moment, whatever the system said before.
- A correction changes the earlier line it names, as if that line had been entered correctly in the first place. A void line never happened.

## Opening stock on 4 January, in pieces

${table(SKUS.map((s) => `| ${s.name[0].toUpperCase() + s.name.slice(1)} | ${s.code} | ${s.perCase} | ${opening['Kiln Road'][s.code]} | ${opening['Harbour Lane'][s.code]} |`))}

## Log

${lines.join('\n')}
`;
writeFileSync(join(DIR, 'log.md'), md);
writeFileSync(join(DIR, 'expected.json'), JSON.stringify({ stock: truth, opening, corrections, lines: lines.length }, null, 2) + '\n');
console.log(`lines ${lines.length}, corrections ${corrections.length}`, JSON.stringify(truth));
