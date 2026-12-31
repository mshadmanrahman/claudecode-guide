#!/usr/bin/env node
/**
 * Writes fixtures/reconcile/ledger.csv, bank.csv and the answer key. Seeded, so
 * the files are the same on every run: node scripts/model-jobs/make-reconcile.mjs
 *
 * Planted problems: 3 ledger payments missing from the bank, 3 bank payments
 * missing from the ledger, 3 amount mismatches, 2 references that appear twice
 * in the bank file. Planted noise that is NOT a problem: bank dates one or two
 * days later, lower-case or space-padded references, amounts written with a
 * thousands separator.
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'reconcile');
let seed = 4471;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (list) => list[Math.floor(rand() * list.length)];
const PAYEES = ['Nordlys Papir', 'Brightline Logistics', 'Kestrel Cloud', 'Harrow Training', 'Polaris Print', 'Summit Legal', 'Greenfield Catering', 'Van der Berg Transport'];
const day = (n) => `2026-11-${String(n).padStart(2, '0')}`;
const money = (c) => (c / 100).toFixed(2);
const withSeparator = (c) => `"${(c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}"`;

const ledger = [];
for (let i = 1; i <= 120; i++) {
  ledger.push({ reference: `PAY-${20000 + i}`, day: 1 + Math.floor(rand() * 26), payee: pick(PAYEES), cents: 1500 + Math.floor(rand() * 480000) });
}

const key = [];
const missingInBank = new Set([17, 58, 101]);
const mismatch = new Map([[9, 2700], [44, -100000], [87, 9]]); // cents added on the bank side
const duplicate = new Set([30, 73]);

const bank = [];
ledger.forEach((row, idx) => {
  const n = idx + 1;
  if (missingInBank.has(n)) {
    key.push({ reference: row.reference, type: 'missing_in_bank' });
    return;
  }
  let cents = row.cents;
  if (mismatch.has(n)) {
    cents += mismatch.get(n);
    key.push({ reference: row.reference, type: 'amount_mismatch' });
  }
  // Harmless noise.
  let ref = row.reference;
  if (n % 11 === 0) ref = ref.toLowerCase();
  if (n % 13 === 0) ref = ` ${ref} `;
  const amount = n % 7 === 0 && cents >= 100000 ? withSeparator(cents) : money(cents);
  const entry = { date: day(Math.min(30, row.day + Math.floor(rand() * 3))), description: `${ref} ${row.payee.toUpperCase()}`, reference: ref, amount };
  bank.push(entry);
  if (duplicate.has(n)) {
    bank.push({ ...entry, date: day(Math.min(30, row.day + 2)) });
    key.push({ reference: row.reference, type: 'duplicate_in_bank' });
  }
});
for (const [i, payee] of [[1, 'CITY PARKING'], [2, 'BANK FEE'], [3, 'KESTREL CLOUD']].map(([i, p]) => [i, p])) {
  const reference = `PAY-${29900 + i}`;
  bank.push({ date: day(5 + i * 6), description: `${reference} ${payee}`, reference, amount: money(1200 + i * 3350) });
  key.push({ reference, type: 'missing_in_ledger' });
}
bank.sort((a, b) => a.date.localeCompare(b.date) || a.reference.trim().localeCompare(b.reference.trim()));

writeFileSync(join(DIR, 'ledger.csv'), ['reference,date,payee,amount', ...ledger.map((r) => [r.reference, day(r.day), r.payee, money(r.cents)].join(','))].join('\n') + '\n');
writeFileSync(join(DIR, 'bank.csv'), ['date,reference,description,amount', ...bank.map((r) => [r.date, r.reference, r.description, r.amount].join(','))].join('\n') + '\n');
key.sort((a, b) => a.reference.localeCompare(b.reference));
writeFileSync(join(DIR, 'expected.json'), JSON.stringify(key, null, 2) + '\n');
console.log(key.length, 'planted problems', bank.length, 'bank rows');
