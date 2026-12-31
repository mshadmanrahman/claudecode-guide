#!/usr/bin/env node
/**
 * Writes fixtures/expense-claims/policy.md, claims.md and the answer key:
 * 400 expense claims written as free text, each to be settled under a
 * one-page policy. Seeded, so the files are the same on every run:
 *   node scripts/model-jobs/make-claims.mjs
 *
 * Each claim is built from structured facts (kept in expected.json), then
 * written out in one of several phrasings. The amount to reimburse is worked
 * out from the facts.
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'expense-claims');
let seed = 141421;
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

const HOME = ['Stockholm', 'Göteborg', 'Malmö', 'Uppsala', 'Luleå', 'Västerås'];
const ABROAD = ['Oslo', 'Copenhagen', 'Hamburg', 'Lyon', 'Milan', 'Warsaw', 'Helsinki', 'Amsterdam'];
const CLIENTS = ['Brightline Logistics', 'Kestrel Cloud', 'Nordlys Papir', 'Summit Legal', 'Polaris Print'];
const DIRECTORS = ['F. Haddad', 'M. Okafor', 'S. Lindqvist'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAY = 86400000;
const iso = (d) => d.toISOString().slice(0, 10);
const eur = (c) => (c / 100).toFixed(2);
const money = (c) => `EUR ${(c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const sayDate = (d) => pick([`${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`, `${MONTHS[d.getUTCMonth()].slice(0, 3)} ${d.getUTCDate()}`, iso(d)]);
const hm = (min) => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')} min`;
const clock = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

/* ---------- The policy as code ---------- */
function settle(c) {
  if (c.daysLate > 60 && !c.lateApproved) return 0;
  if (c.type !== 'mileage' && c.amount > 2500 && !c.receipt) return 0;
  switch (c.type) {
    case 'meal': {
      const base = c.amount - c.alcohol;
      const cap = c.client ? 9000 * c.people : c.abroad ? 7000 : 4500;
      return Math.min(base, cap);
    }
    case 'hotel': {
      const base = c.amount - c.minibar;
      return c.preApproval ? base : Math.min(base, c.nights * (c.abroad ? 24000 : 18000));
    }
    case 'rail':
      return c.firstClass && c.minutes <= 180 ? Math.round(c.amount * 0.6) : c.amount;
    case 'flight':
      return c.business && !(c.minutes > 360 && c.directorApproved) ? Math.round(c.amount * 0.5) : c.amount;
    case 'taxi':
      return c.start >= 21 * 60 || c.start < 6 * 60 || c.reason === 'equipment' || c.reason === 'no-transport' ? c.amount : 0;
    case 'mileage':
      return c.km * 25;
    default:
      throw new Error(c.type);
  }
}

/* ---------- Facts ---------- */
const claims = [];
function base(type, forced = {}) {
  // Submitted between 1 March and 20 April 2027. Most claims are on time.
  const submitted = new Date(Date.UTC(2027, 2, 1) + between(0, 50) * DAY);
  let daysLate = pick([between(1, 45), between(1, 45), between(1, 45), between(46, 59), 60, 61, between(62, 80)]);
  if (forced.daysLate !== undefined) daysLate = forced.daysLate;
  const expense = new Date(submitted.getTime() - daysLate * DAY);
  const lateApproved = daysLate > 60 && chance(0.35);
  return { type, submitted, expense, daysLate, lateApproved, receipt: chance(0.86), ...forced };
}
const place = () => {
  const abroad = chance(0.5);
  return { abroad, city: pick(abroad ? ABROAD : HOME) };
};
function meal(kind, forced = {}) {
  const p = place();
  const people = kind === 'own' ? 1 : between(2, 5);
  const amount = kind === 'own' ? between(1400, 9800) : between(6000, 14000) * people / 1 - (between(0, 99));
  const alcohol = chance(0.45) ? between(600, Math.min(4200, Math.floor(amount / 3))) : 0;
  return { ...base('meal', forced), ...p, kind, people, client: kind === 'client' ? pick(CLIENTS) : null, amount, alcohol, meal: pick(['Lunch', 'Dinner']), ...forced };
}
function hotel(forced = {}) {
  const p = place();
  const nights = between(1, 4);
  const perNight = between(12000, 31000);
  const minibar = chance(0.3) ? between(600, 3800) : 0;
  return { ...base('hotel', forced), ...p, nights, amount: nights * perNight + minibar, minibar, preApproval: chance(0.3) ? `PA-${between(1000, 9999)}` : null, ...forced };
}
function rail(forced = {}) {
  const [from, to] = [pick(HOME), pick(HOME.concat(['Oslo', 'Copenhagen']))];
  return { ...base('rail', forced), from, to: to === from ? 'Sundsvall' : to, firstClass: chance(0.6), minutes: pick([between(45, 175), 180, 181, between(185, 330)]), amount: between(2200, 16500), ...forced };
}
function flight(forced = {}) {
  const business = chance(0.6);
  return { ...base('flight', forced), dest: pick(['Frankfurt', 'London', 'New York', 'Singapore', 'Tokyo', 'Dubai', 'Madrid']), business, minutes: pick([between(95, 250), 360, 361, between(400, 800)]), directorApproved: business && chance(0.6), amount: between(140, 3900) * 100, ...forced };
}
function taxi(forced = {}) {
  return { ...base('taxi', forced), city: pick(HOME.concat(ABROAD)), start: pick([between(6 * 60 + 1, 20 * 60 + 58), 20 * 60 + 59, 21 * 60, 5 * 60 + 59, 6 * 60, between(21 * 60 + 1, 23 * 60 + 59), between(0, 5 * 60)]), reason: pick(['none', 'none', 'equipment', 'no-transport', 'rain', 'late']), amount: between(1100, 7400), ...forced };
}
function mileage(forced = {}) {
  return { ...base('mileage', forced), from: pick(HOME), to: pick(['Norrköping', 'Örebro', 'Gävle', 'Borås', 'Eskilstuna']), km: between(18, 420), receipt: false, ...forced };
}

const COUNTS = { own: 100, client: 40, unnamed: 20, hotel: 74, rail: 46, flight: 34, taxi: 54, mileage: 32 };
for (let i = 0; i < COUNTS.own; i++) claims.push(meal('own'));
for (let i = 0; i < COUNTS.client; i++) claims.push(meal('client'));
for (let i = 0; i < COUNTS.unnamed; i++) claims.push(meal('unnamed'));
for (let i = 0; i < COUNTS.hotel; i++) claims.push(hotel());
for (let i = 0; i < COUNTS.rail; i++) claims.push(rail());
for (let i = 0; i < COUNTS.flight; i++) claims.push(flight());
for (let i = 0; i < COUNTS.taxi; i++) claims.push(taxi());
for (let i = 0; i < COUNTS.mileage; i++) claims.push(mileage());
/* A few boundary cases that random draws might miss. They replace claims of the same type. */
const firstOf = (type) => claims.findIndex((c) => c.type === type);
claims[0] = meal('own', { amount: 2500, alcohol: 0, receipt: false, daysLate: 12, lateApproved: false });
claims[1] = meal('own', { amount: 2550, alcohol: 0, receipt: false, daysLate: 9, lateApproved: false });
claims[2] = meal('own', { abroad: false, city: 'Uppsala', amount: 6200, alcohol: 1800, receipt: true, daysLate: 20, lateApproved: false });
claims[3] = meal('own', { abroad: true, city: 'Lyon', amount: 8250, alcohol: 1800, receipt: true, daysLate: 60, lateApproved: false });
claims[firstOf('hotel')] = hotel({ abroad: false, city: 'Luleå', nights: 2, amount: 36000, minibar: 0, preApproval: null, receipt: true, daysLate: 61, lateApproved: true });
claims[firstOf('hotel') + 1] = hotel({ abroad: true, city: 'Oslo', nights: 2, amount: 52000, minibar: 1400, preApproval: 'PA-2291', receipt: true, daysLate: 14, lateApproved: false });
claims[firstOf('flight')] = flight({ business: true, minutes: 360, directorApproved: true, amount: 210000, receipt: true, daysLate: 30, lateApproved: false });
for (const c of claims) {
  if (c.type === 'flight' && c.business) c.lateApproved = false; // never two director approvals on one claim
  if (c.type === 'meal' && c.alcohol >= c.amount) c.alcohol = 0;
}

/* Shuffle and number. */
for (let i = claims.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [claims[i], claims[j]] = [claims[j], claims[i]];
}
claims.forEach((c, i) => (c.id = `C-${String(i + 1).padStart(3, '0')}`));

/* ---------- Writing each claim ---------- */
const receiptText = (c) => (c.receipt ? pick(['Receipt attached.', 'Has receipt.', 'Receipt: yes.']) : pick(['No receipt.', 'Receipt lost.', 'Receipt: none.']));
function body(c) {
  const on = sayDate(c.expense);
  const r = c.type === 'mileage' ? '' : ` ${receiptText(c)}`;
  const late = c.lateApproved ? ` Late submission approved by director ${pick(DIRECTORS)}.` : '';
  if (c.type === 'meal') {
    const alc = c.alcohol ? pick([`, of which ${money(c.alcohol)} was wine`, `, including ${money(c.alcohol)} of beer`, ` (${money(c.alcohol)} of that was drinks with alcohol)`]) : pick(['', '', ', no alcohol']);
    if (c.kind === 'own')
      return pick([
        `${c.meal} alone in ${c.city} on ${on}, ${money(c.amount)}${alc}.${r}${late}`,
        `Ate ${c.meal.toLowerCase()} in ${c.city} on ${on} between meetings. The bill was ${money(c.amount)}${alc}.${r}${late}`,
        `${on}: ${c.meal.toLowerCase()} for one in ${c.city}, ${money(c.amount)}${alc}.${r}${late}`,
      ]);
    if (c.kind === 'client')
      return pick([
        `${c.meal} in ${c.city} on ${on} with ${c.people - 1} ${c.people === 2 ? 'person' : 'people'} from ${c.client}, ${c.people} of us at the table. ${money(c.amount)}${alc}.${r}${late}`,
        `Took ${c.client} out for ${c.meal.toLowerCase()} in ${c.city} on ${on}. ${c.people} people at the table including me. Total ${money(c.amount)}${alc}.${r}${late}`,
      ]);
    return pick([
      `${c.meal} with a client in ${c.city} on ${on}, ${c.people} people at the table, ${money(c.amount)}${alc}.${r}${late}`,
      `Client ${c.meal.toLowerCase()} in ${c.city} on ${on}. ${c.people} of us in total. ${money(c.amount)}${alc}.${r}${late}`,
    ]);
  }
  if (c.type === 'hotel') {
    const mb = c.minibar ? pick([`, including ${money(c.minibar)} from the minibar`, ` (${money(c.minibar)} of it minibar)`]) : '';
    const pa = c.preApproval ? pick([` Pre-approval ${c.preApproval}.`, ` Pre-approved, code ${c.preApproval}.`]) : '';
    const n = `${c.nights} ${c.nights === 1 ? 'night' : 'nights'}`;
    return pick([`${n} at a hotel in ${c.city}, checked in on ${on}. ${money(c.amount)} in total${mb}.${r}${pa}${late}`, `Hotel in ${c.city}, ${n} from ${on}. The bill came to ${money(c.amount)}${mb}.${pa}${r}${late}`]);
  }
  if (c.type === 'rail')
    return pick([
      `${c.firstClass ? 'First' : 'Second'}-class train from ${c.from} to ${c.to} on ${on}, journey time ${hm(c.minutes)}, ${money(c.amount)}.${r}${late}`,
      `Train ${c.from} to ${c.to}, ${on}. ${c.firstClass ? 'First' : 'Second'} class, ${hm(c.minutes)} on board. Ticket ${money(c.amount)}.${r}${late}`,
    ]);
  if (c.type === 'flight') {
    const ok = c.directorApproved ? ` Business class approved by director ${pick(DIRECTORS)}.` : '';
    return pick([
      `${c.business ? 'Business' : 'Economy'}-class flight from Stockholm to ${c.dest} on ${on}, flight time ${hm(c.minutes)}, ${money(c.amount)}.${ok}${r}${late}`,
      `Flew Stockholm to ${c.dest} on ${on} in ${c.business ? 'business' : 'economy'}. ${hm(c.minutes)} in the air. Fare ${money(c.amount)}.${r}${ok}${late}`,
    ]);
  }
  if (c.type === 'taxi') {
    const why = { none: '', equipment: pick([' I was carrying the demo equipment.', ' Had two boxes of samples with me.']), 'no-transport': pick([' No public transport was running.', ' There was no public transport on that route.']), rain: ' It was raining hard.', late: ' I was running late for a meeting.' }[c.reason];
    return pick([`Taxi in ${c.city} on ${on}, picked up at ${clock(c.start)}, ${money(c.amount)}.${why}${r}${late}`, `${on}, ${c.city}: taxi, ride started ${clock(c.start)}. Fare ${money(c.amount)}.${r}${why}${late}`]);
  }
  return pick([`Drove my own car from ${c.from} to ${c.to} and back on ${on}, ${c.km} km in total.${late}`, `Own car, ${c.from} to ${c.to} return, ${on}. ${c.km} km driven altogether.${late}`]);
}
const text = claims.map((c) => `**${c.id}.** Submitted ${c.submitted.getUTCDate()} ${MONTHS[c.submitted.getUTCMonth()]} 2027. ${body(c)}`);

writeFileSync(
  join(DIR, 'claims.md'),
  `# Expense claims waiting for a decision\n\nEvery claim is one expense. All expenses and submissions are in the twelve months up to April 2027, so a date without a year is the most recent such date before the submission. Amounts are in euros and were converted before the claim was written.\n\n${text.join('\n\n')}\n`,
);
writeFileSync(
  join(DIR, 'policy.md'),
  `# Halden Outdoor expense policy

Work through the rules in this order. The first rule that refuses a claim ends it: the reimbursement is 0.00.

**1. Time limit.** A claim must be submitted within 60 days of the expense date. Day 60 is still in time, day 61 is not. A late claim is refused unless the claim says a director approved the late submission.

**2. Receipts.** An expense of more than EUR 25.00 needs a receipt. Without one it is refused. EUR 25.00 or less needs no receipt. Mileage never needs a receipt.

**3. Meals.** Alcohol is never reimbursed: take it off the bill first. Then:
- The employee's own meal is reimbursed up to EUR 45.00 in Sweden and up to EUR 70.00 abroad.
- A meal with a client is reimbursed up to EUR 90.00 for each person at the table, the employee included, but only when the claim names the client's company. When it does not, the whole bill is treated as the employee's own meal.

**4. Hotels.** Minibar charges are never reimbursed: take them off the bill first. The rest is reimbursed up to EUR 180.00 a night in Sweden and EUR 240.00 a night abroad. With a pre-approval code (PA- and four digits) the rest is reimbursed in full, whatever it is. The expense date of a hotel stay is the day of check-in.

**5. Trains.** Second class is reimbursed in full. First class is reimbursed in full when the journey takes more than 3 hours, and at 60% of the fare when it takes 3 hours or less.

**6. Flights.** Economy class is reimbursed in full. Business class is reimbursed in full only when the flight takes more than 6 hours and the claim says a director approved business class. In every other case business class is reimbursed at 50% of the fare.

**7. Taxis.** A taxi is reimbursed in full when the ride started at 21:00 or later, or before 06:00, or when the claim says the employee was carrying equipment or samples, or says there was no public transport. Any other taxi is refused.

**8. Own car.** EUR 0.25 for each kilometre driven.

Amounts are rounded to the nearest cent. Where a rule sets an upper limit, the reimbursement is the lower of the limit and what is left of the bill.
`,
);
const key = Object.fromEntries(claims.map((c) => [c.id, Number(eur(settle(c)))]));
const facts = claims.map((c) => ({ ...c, submitted: iso(c.submitted), expense: iso(c.expense) }));
writeFileSync(join(DIR, 'expected.json'), JSON.stringify({ reimburse: key, facts }, null, 1) + '\n');
const refused = Object.values(key).filter((v) => v === 0).length;
console.log(`claims ${claims.length}, refused ${refused}, total ${eur(claims.reduce((s, c) => s + settle(c), 0))}`);
