#!/usr/bin/env node
/**
 * Writes fixtures/sales-csv/sales.csv and its answer key. Seeded, so the file
 * is the same on every run: node scripts/model-jobs/make-sales.mjs
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'sales-csv');

// mulberry32
let seed = 20261231;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (list) => list[Math.floor(rand() * list.length)];

const REGIONS = ['North', 'South', 'East', 'West'];
const PRODUCTS = { 'Desk lamp': 34.9, 'Standing desk': 419.0, 'Monitor arm': 89.5, 'Office chair': 249.0, 'Cable tray': 19.95 };
const DAYS = { '07': 31, '08': 31, '09': 30 };

const rows = [];
for (let i = 1; i <= 240; i++) {
  const month = pick(Object.keys(DAYS));
  const day = String(1 + Math.floor(rand() * DAYS[month])).padStart(2, '0');
  const product = pick(Object.keys(PRODUCTS));
  rows.push({
    order_id: `SO-${String(10000 + i)}`,
    date: `2026-${month}-${day}`,
    region: pick(REGIONS),
    product,
    units: 1 + Math.floor(rand() * 20),
    unit_price: PRODUCTS[product],
    status: rand() < 0.09 ? 'refunded' : 'completed',
  });
}
rows.sort((a, b) => a.date.localeCompare(b.date) || a.order_id.localeCompare(b.order_id));

const header = 'order_id,date,region,product,units,unit_price,status';
const csv = [header, ...rows.map((r) => [r.order_id, r.date, r.region, r.product, r.units, r.unit_price.toFixed(2), r.status].join(','))].join('\n') + '\n';
writeFileSync(join(DIR, 'sales.csv'), csv);

// Answer key, in integer cents to avoid float drift.
const cents = (r) => r.units * Math.round(r.unit_price * 100);
const done = rows.filter((r) => r.status === 'completed');
const sumBy = (key, value) => done.reduce((m, r) => ((m[key(r)] = (m[key(r)] || 0) + value(r)), m), {});
const top = (m) => Object.entries(m).sort((a, b) => b[1] - a[1])[0][0];
const byRegion = sumBy((r) => r.region, cents);
const expected = {
  revenue_by_region: Object.fromEntries(REGIONS.map((r) => [r, byRegion[r] / 100])),
  top_product_by_units: top(sumBy((r) => r.product, (r) => r.units)),
  best_month: top(sumBy((r) => r.date.slice(0, 7), cents)),
  refunded_orders: rows.length - done.length,
};
writeFileSync(join(DIR, 'expected.json'), JSON.stringify(expected, null, 2) + '\n');
console.log(expected);
