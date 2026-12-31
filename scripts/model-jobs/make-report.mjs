#!/usr/bin/env node
/**
 * Writes fixtures/report-audit/report.md and expected.json: four tables that
 * are correct, and 40 statements about them of which 10 are wrong.
 * The tables are fixed, so the files are the same on every run:
 *   node scripts/model-jobs/make-report.mjs
 *
 * Every percentage is checked to sit clear of a rounding boundary, and every
 * planted error is checked to differ from the true statement.
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'report-audit');

const MONTHS = ['October', 'November', 'December'];
const REV = {
  Nordics: [412, 438, 521],
  DACH: [655, 702, 748],
  'UK and Ireland': [388, 421, 397],
  Benelux: [204, 219, 251],
  Iberia: [143, 128, 166],
};
const Q3 = { Nordics: 1290, DACH: 2010, 'UK and Ireland': 1236, Benelux: 648, Iberia: 451 };
const HEADS = {
  Engineering: [84, 9, 3],
  Sales: [46, 5, 4],
  Support: [31, 6, 2],
  Marketing: [22, 1, 3],
  Finance: [12, 1, 1],
  Operations: [27, 2, 1],
};
const TICKETS = {
  Billing: [1251, 1207, 3.2],
  'Login and access': [2115, 2090, 1.4],
  Shipping: [1876, 1711, 5.6],
  Returns: [940, 880, 4.1],
  'Product questions': [1522, 1499, 2.7],
};

const sum = (a) => a.reduce((x, y) => x + y, 0);
const n = (x) => x.toLocaleString('en-US');
/** One decimal, and fail loudly if the value sits near a rounding boundary. */
const one = (x) => {
  const scaled = Math.abs(x) * 10;
  const frac = scaled - Math.floor(scaled);
  if (Math.abs(frac - 0.5) < 0.08) throw new Error(`value ${x} is too close to a rounding boundary`);
  return (Math.round(scaled) / 10).toFixed(1);
};
const top = (obj, f) => Object.keys(obj).sort((a, b) => f(b) - f(a));
const uniqueTop = (obj, f) => {
  const order = top(obj, f);
  if (f(order[0]) === f(order[1])) throw new Error('tie at the top');
  return order;
};

const regions = Object.keys(REV);
const q4 = Object.fromEntries(regions.map((r) => [r, sum(REV[r])]));
const month = MONTHS.map((_, i) => sum(regions.map((r) => REV[r][i])));
const total = sum(month);
const q3Total = sum(Object.values(Q3));
const growth = (r) => ((q4[r] - Q3[r]) / Q3[r]) * 100;
const byQ4 = uniqueTop(q4, (r) => q4[r]);
const byGrowth = uniqueTop(q4, growth);
const byDec = uniqueTop(q4, (r) => REV[r][2]);
const grew = regions.filter((r) => q4[r] > Q3[r]).length;
const bestMonth = month.indexOf(Math.max(...month));
const worstMonth = month.indexOf(Math.min(...month));

const depts = Object.keys(HEADS);
const end = Object.fromEntries(depts.map((d) => [d, HEADS[d][0] + HEADS[d][1] - HEADS[d][2]]));
const startTotal = sum(depts.map((d) => HEADS[d][0]));
const joined = sum(depts.map((d) => HEADS[d][1]));
const left = sum(depts.map((d) => HEADS[d][2]));
const endTotal = sum(Object.values(end));
const byHeadGrowth = uniqueTop(end, (d) => end[d] - HEADS[d][0]);
const shrank = depts.filter((d) => end[d] < HEADS[d][0]);
if (shrank.length !== 1) throw new Error('exactly one department must shrink');

const cats = Object.keys(TICKETS);
const opened = sum(cats.map((c) => TICKETS[c][0]));
const resolved = sum(cats.map((c) => TICKETS[c][1]));
const rate = (c) => (TICKETS[c][1] / TICKETS[c][0]) * 100;
const byOpened = uniqueTop(TICKETS, (c) => TICKETS[c][0]);
const bySlow = uniqueTop(TICKETS, (c) => TICKETS[c][2]);
const byRate = uniqueTop(TICKETS, rate);

const dachGrowth = ((REV.DACH[2] - REV.DACH[0]) / REV.DACH[0]) * 100;
const ukMove = REV['UK and Ireland'][2] - REV['UK and Ireland'][1];
const iberia = growth('Iberia');

/** Each entry: [true statement, wrong statement or null]. Ten have a wrong version that is used. */
const S = [
  [`Total revenue for the quarter was EUR ${n(total)} thousand.`],
  [`October revenue across all regions was EUR ${n(month[0])} thousand.`],
  [`November revenue across all regions was EUR ${n(month[1])} thousand.`, `November revenue across all regions was EUR ${n(month[1] - 10)} thousand.`],
  [`December revenue across all regions was EUR ${n(month[2])} thousand.`],
  [`${MONTHS[bestMonth]} was the strongest month of the quarter.`],
  [`${byQ4[0]} was the largest region in the quarter, with EUR ${n(q4[byQ4[0]])} thousand.`],
  [`${byQ4[4]} was the smallest region in the quarter.`],
  [`Nordics made up ${one((q4.Nordics / total) * 100)}% of the quarter's revenue.`, `Nordics made up ${one((q4.Nordics / q3Total) * 100)}% of the quarter's revenue.`],
  [`DACH revenue grew ${one(dachGrowth)}% from October to December.`],
  [`UK and Ireland revenue ${ukMove < 0 ? 'fell' : 'rose'} by EUR ${Math.abs(ukMove)} thousand from November to December.`],
  [`Benelux averaged EUR ${one(q4.Benelux / 3)} thousand a month.`],
  [
    `Iberia brought in EUR ${n(q4.Iberia)} thousand, ${iberia < 0 ? 'down' : 'up'} ${one(Math.abs(iberia))}% on the third quarter.`,
    `Iberia brought in EUR ${n(q4.Iberia)} thousand, ${iberia < 0 ? 'down' : 'up'} ${one(Math.abs(((q4.Iberia - Q3.Iberia) / q4.Iberia) * 100))}% on the third quarter.`,
  ],
  [`Total revenue rose ${one(((total - q3Total) / q3Total) * 100)}% on the third quarter's EUR ${n(q3Total)} thousand.`],
  [`${grew} of the five regions grew compared with the third quarter.`, `${grew + 1} of the five regions grew compared with the third quarter.`],
  [`The two largest regions together made up ${one(((q4[byQ4[0]] + q4[byQ4[1]]) / total) * 100)}% of the quarter's revenue.`],
  [`DACH out-earned Benelux by EUR ${n(q4.DACH - q4.Benelux)} thousand over the quarter.`],
  [
    `The gap between the strongest and the weakest month was EUR ${n(month[bestMonth] - month[worstMonth])} thousand.`,
    `The gap between the strongest and the weakest month was EUR ${n(month[2] - month[1])} thousand.`,
  ],
  [`Nordics revenue was ${one(growth('Nordics'))}% higher than in the third quarter.`],
  [`${byGrowth[0]} grew fastest against the third quarter, at ${one(growth(byGrowth[0]))}%.`],
  [`In December, ${byDec[0]} had the highest revenue of any region.`],
  [`The company had ${startTotal} employees on 1 October.`],
  [`The company had ${endTotal} employees on 31 December.`],
  [`Headcount rose by ${endTotal - startTotal} over the quarter.`, `Headcount rose by ${joined - left + 2} over the quarter.`],
  [`${joined} people joined during the quarter.`],
  [`${left} people left during the quarter.`],
  [`${byHeadGrowth[0]} grew by ${end[byHeadGrowth[0]] - HEADS[byHeadGrowth[0]][0]} people, more than any other department.`],
  [`${shrank[0]} was the only department that ended the quarter smaller than it started.`, `Sales was the only department that ended the quarter smaller than it started.`],
  [`Engineering made up ${one((end.Engineering / endTotal) * 100)}% of headcount on 31 December.`],
  [`Revenue for the quarter came to EUR ${one(total / endTotal)} thousand per employee, counting headcount on 31 December.`],
  [`Leavers in the quarter were ${one((left / startTotal) * 100)}% of the headcount on 1 October.`],
  [`Customers opened ${n(opened)} support tickets in the quarter.`],
  [`The team resolved ${n(resolved)} tickets in the quarter.`],
  [`Resolved tickets were ${one((resolved / opened) * 100)}% of opened tickets.`, `Resolved tickets were ${one((resolved / opened) * 100 + 1.3)}% of opened tickets.`],
  [`${byOpened[0]} was the largest category, with ${n(TICKETS[byOpened[0]][0])} tickets opened.`],
  [`${bySlow[0]} had the slowest median first reply, at ${TICKETS[bySlow[0]][2]} hours.`],
  [
    `${byRate[0]} had the highest share of opened tickets resolved, at ${one(rate(byRate[0]))}%.`,
    `${byRate[1]} had the highest share of opened tickets resolved, at ${one(rate(byRate[1]))}%.`,
  ],
  [`Billing and Login and access together were ${one(((TICKETS.Billing[0] + TICKETS['Login and access'][0]) / opened) * 100)}% of opened tickets.`],
  [`${n(opened - resolved)} of the tickets opened in the quarter were not resolved in the quarter.`],
  [
    `Customers opened ${one(opened / (total / 1000))} tickets for every EUR 1 million of revenue.`,
    `Customers opened ${one(resolved / (total / 1000))} tickets for every EUR 1 million of revenue.`,
  ],
  [`Each Support employee on 31 December stood for ${one(opened / end.Support)} opened tickets.`],
];
if (S.length !== 40) throw new Error(`expected 40 statements, have ${S.length}`);
const wrong = S.map((s, i) => (s[1] ? i + 1 : null)).filter(Boolean);
if (wrong.length !== 10) throw new Error(`expected 10 planted errors, have ${wrong.length}`);
for (const s of S) if (s[1] && s[1] === s[0]) throw new Error(`planted error equals the truth: ${s[0]}`);

const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');
const md = `# Halden Outdoor: fourth quarter 2026 operations report

Draft for review. The four tables below come straight from the finance, people and support systems and are correct.
The 40 numbered statements were written by hand from those tables.

Conventions: revenue is in thousands of euros. A percentage change is measured against the earlier period.
Percentages and averages are rounded to one decimal place.

## Table 1. Revenue by region and month, fourth quarter 2026 (EUR thousand)

${table(['Region', ...MONTHS], regions.map((r) => [r, ...REV[r].map(n)]))}

## Table 2. Revenue by region, third quarter 2026 (EUR thousand)

${table(['Region', 'Third quarter'], regions.map((r) => [r, n(Q3[r])]))}

## Table 3. Headcount by department

${table(['Department', 'On 1 October', 'Joined', 'Left'], depts.map((d) => [d, ...HEADS[d]]))}

## Table 4. Support tickets by category, fourth quarter 2026

${table(['Category', 'Opened', 'Resolved', 'Median first reply (hours)'], cats.map((c) => [c, n(TICKETS[c][0]), n(TICKETS[c][1]), TICKETS[c][2]]))}

## Statements

${S.map((s, i) => `${i + 1}. ${s[1] ?? s[0]}`).join('\n')}
`;
writeFileSync(join(DIR, 'report.md'), md);
writeFileSync(join(DIR, 'expected.json'), JSON.stringify({ wrong, truth: Object.fromEntries(wrong.map((i) => [i, S[i - 1][0]])) }, null, 2) + '\n');
console.log(`wrote report.md with ${S.length} statements, wrong: ${wrong.join(', ')}`);
