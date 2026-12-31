/**
 * The harder set: ten office jobs. Seven are long, multi-step or full of
 * traps. Two are large piles of free text that code cannot shortcut. The last
 * repeats one job with a one-line ask that does not say how to do it. Run them with: node scripts/model-jobs/run.mjs --set hard
 *
 * Each job's score() turns a model's reply into a list of checks. A check is a
 * string or number comparison, so nothing depends on anyone's opinion.
 */
import { validateSchedule } from './schedule-rules.mjs';

/** A number from a reply that may be a string such as "EUR 11,640" or "0,41". */
function num(v) {
  if (typeof v === 'number') return v;
  let s = String(v ?? '').replace(/[^\d.,-]/g, '');
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  else s = s.replace(',', '.');
  return s === '' ? NaN : Number(s);
}
const near = (v, want, tol = 0.005) => Math.abs(num(v) - want) <= tol;
const dateTime = (v) => String(v ?? '').trim().replace('T', ' ').replace(/^(\d{4}-\d{2}-\d{2}) (\d):/, '$1 0$2:').slice(0, 16);
const clock = (v) => {
  const m = String(v ?? '').match(/(\d{1,2})[:.](\d{2})/);
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : '';
};

export function hardJobs({ readJson }) {
  return [
    {
      id: 'thread-state',
      title: 'Final terms from a 37-email thread',
      files: ['thread.txt', 'questions.json'],
      prompt:
        'thread.txt in this folder is an export of an email thread about an order. questions.json holds 16 questions about it. ' +
        'Answer each question for the order as finally agreed at the end of the thread. ' +
        'Reply with only a JSON object with the keys q1 to q16. Give numbers as plain numbers, dates as YYYY-MM-DD and everything else as a short string.',
      score(value) {
        const g = value && typeof value === 'object' ? value : {};
        const s = (k) => String(g[k] ?? '');
        const checks = [
          { check: '250 g quantity is 18,000', pass: near(g.q1, 18000) },
          { check: '1 kg quantity is 4,500 (changed twice)', pass: near(g.q2, 4500) },
          { check: '250 g unit price is 0.41 (after the deposit changed)', pass: near(g.q3, 0.41) },
          { check: 'Deposit is 3,402: 30% of the new goods value, never stated in the thread', pass: near(g.q4, 3402, 0.5) },
          { check: 'Setup fee is 300: one waived, then half off the other', pass: near(g.q5, 300) },
          { check: 'Freight is 0', pass: near(g.q6, 0) },
          { check: 'Total before VAT is 11,640', pass: near(g.q7, 11640, 0.5) },
          { check: '250 g arrives 24 February', pass: s('q8').trim() === '2027-02-24' },
          { check: '1 kg arrives 3 March (delayed)', pass: s('q9').trim() === '2027-03-03' },
          { check: '250 g goes to Kiln Road', pass: /kiln/i.test(s('q10')) && !/harbour/i.test(s('q10')) },
          { check: '1 kg goes to Harbour Lane (arrives after the move)', pass: /harbour/i.test(s('q11')) && !/kiln/i.test(s('q11')) },
          { check: 'Tomasz Brandt receives the 250 g delivery (Maya is on leave)', pass: /tomasz/i.test(s('q12')) && /brandt/i.test(s('q12')) },
          { check: 'Valid purchase order is FH-2027-0119', pass: /FH-?2027-?0119/i.test(s('q13')) && !/0113/.test(s('q13')) },
          { check: 'Film is mono-PE', pass: /mono[- ]?pe/i.test(s('q14')) && !/compostable/i.test(s('q14')) },
          { check: '1 kg prints from FH_1kg_v2 (v3 was offered and dropped)', pass: /FH_1kg_v2/i.test(s('q15')) },
          { check: 'Balance for the 250 g shipment is due 17 March', pass: s('q16').trim() === '2027-03-17' },
        ];
        return { checks, extra: 0 };
      },
    },
    {
      id: 'report-audit',
      title: 'Find the wrong statements in a quarterly report',
      files: ['report.md'],
      prompt:
        'report.md in this folder holds four tables and 40 numbered statements about them. The tables are correct. ' +
        'Some of the statements are wrong: a number that does not follow from the tables at the precision the statement uses, ' +
        'or the wrong region, month, department or category named. Check every statement. ' +
        'Reply with only a JSON array of the numbers of the wrong statements, in ascending order.',
      score(value) {
        const want = new Set(readJson('report-audit', 'expected.json').wrong);
        const got = new Set((Array.isArray(value) ? value : []).map(Number));
        const checks = [];
        for (let i = 1; i <= 40; i++)
          checks.push({
            check: want.has(i) ? `Statement ${i} is wrong and was missed` : `Statement ${i} is right and was flagged`,
            pass: want.has(i) === got.has(i),
          });
        return { checks, extra: [...got].filter((i) => !want.has(i)).length };
      },
    },
    {
      id: 'schedule',
      title: 'Schedule 12 sessions into 3 rooms under 23 rules',
      files: ['brief.md'],
      prompt:
        'Read brief.md in this folder and build the schedule it asks for. Every rule in the brief has to hold. ' +
        'Reply with only a JSON array of 12 objects, one per session, with the keys session (the number of the session in the brief), room and start (HH:MM).',
      score(value) {
        return { checks: validateSchedule(value), extra: 0 };
      },
    },
    {
      id: 'budget-rollup',
      title: 'Actuals against budget from four differently kept files',
      files: ['notes.md', 'engineering.csv', 'marketing.csv', 'sales.csv', 'operations.csv', 'fx.csv', 'budget.csv'],
      prompt:
        'Finance needs the 2026 actual spend against budget for the four departments in this folder. Read notes.md first, it explains how each file works. ' +
        'Reply with only a JSON object in this shape, with euros rounded to whole numbers: ' +
        '{"actual_eur": {"Engineering": 0, "Marketing": 0, "Sales": 0, "Operations": 0}, "over_budget": [], "total_variance_eur": 0}. ' +
        'over_budget lists the departments whose actual spend is above budget. total_variance_eur is total actual spend minus total budget.',
      score(value) {
        const want = readJson('budget-rollup', 'expected.json');
        const g = value && typeof value === 'object' ? value : {};
        const over = new Set((Array.isArray(g.over_budget) ? g.over_budget : []).map((d) => String(d).toLowerCase()));
        const why = { Engineering: 'three columns, 2026 only', Marketing: 'thousands, restated third quarter', Sales: 'dollars by month, no subtotals, no intercompany', Operations: 'credits count, duplicate counted once' };
        const checks = Object.keys(want.actual_eur).map((d) => ({
          check: `${d} actual (${why[d]})`,
          pass: near(g.actual_eur?.[d], want.actual_eur[d], d === 'Sales' ? 5 : 1),
        }));
        for (const d of Object.keys(want.actual_eur))
          checks.push({ check: `${d} is ${want.over_budget.includes(d) ? 'over' : 'not over'} budget`, pass: over.has(d.toLowerCase()) === want.over_budget.includes(d) });
        checks.push({ check: 'Total variance', pass: near(g.total_variance_eur, want.total_variance_eur, 8) });
        return { checks, extra: 0 };
      },
    },
    {
      id: 'dedupe',
      title: 'Merge duplicates in a 283-row customer list',
      files: ['customers.csv', 'rules.md'],
      prompt:
        'customers.csv in this folder is a customer list with duplicates. rules.md says exactly when two rows are the same customer. ' +
        'Apply those rules to the whole file. Reply with only a JSON object in this shape: ' +
        '{"unique_customers": 0, "duplicate_groups": [["C0001", "C0002"]]}. unique_customers is the number of customers left after merging. ' +
        'duplicate_groups lists every group of two or more rows that are the same customer, each as an array of ids.',
      score(value) {
        const want = readJson('dedupe', 'expected.json');
        const g = value && typeof value === 'object' ? value : {};
        const groups = (Array.isArray(g.duplicate_groups) ? g.duplicate_groups : []).filter(Array.isArray).map((x) => x.map((id) => String(id).trim().toUpperCase()).sort());
        const has = (ids) => groups.some((x) => x.join() === ids.join());
        const together = (a, b) => groups.some((x) => x.includes(a) && x.includes(b));
        const allWanted = Object.values(want.duplicate_groups).flat();
        const label = {
          'email-case': 'All 12 pairs with the same email in different case or spacing',
          gmail: 'All 8 Gmail pairs that differ in dots or a +tag',
          phone: 'All 10 pairs with the same phone and last name',
          chain3: 'All 5 chains of three rows',
          chain4: 'Both chains of four rows',
        };
        const trap = {
          switchboard: 'Shared phone number with different last names stays separate',
          sameName: 'Same full name with different contact details stays separate',
          plusTag: 'A +tag on a non-Gmail address stays separate',
          dotted: 'Dots on a non-Gmail address stay separate',
          blank: 'Rows with empty fields stay separate',
        };
        const checks = [{ check: `Unique customers is ${want.unique_customers}`, pass: Number(g.unique_customers) === want.unique_customers }];
        for (const [kind, list] of Object.entries(want.duplicate_groups)) checks.push({ check: label[kind], pass: list.every(has) });
        for (const [kind, pairs] of Object.entries(want.must_stay_separate)) checks.push({ check: trap[kind], pass: groups.length > 0 && pairs.every(([a, b]) => !together(a, b)) });
        const extra = groups.filter((x) => !allWanted.some((w) => w.join() === x.join())).length;
        checks.push({ check: 'No group that is not a real duplicate group', pass: groups.length > 0 && extra === 0 });
        return { checks, extra };
      },
    },
    {
      id: 'deadlines',
      title: 'Deadlines across two time zones, holidays and clock changes',
      files: ['calendar.md', 'cases.json'],
      prompt:
        'Read calendar.md and cases.json in this folder. Answer every case by applying the rules in calendar.md. ' +
        'Reply with only a JSON object with the same keys as the cases (c1 to c12, with c5a, c5b, c5c, c9a and c9b), in the formats that cases.json asks for.',
      score(value) {
        const want = readJson('deadlines', 'expected.json');
        const g = value && typeof value === 'object' ? value : {};
        const note = {
          c1: 'Three business days, plain',
          c2: 'After the cut-off, then Good Friday and Easter Monday',
          c3: 'New York to Stockholm in the week the clocks differ by 5 hours',
          c4: 'Same week, after the cut-off',
          c5a: 'Weekly call on 9 March (6 hours apart)',
          c5b: 'Weekly call on 16 March (5 hours apart)',
          c5c: 'Weekly call on 30 March (6 hours apart again)',
          c6: 'New York handles, 5 July closed, answer in Stockholm time',
          c7: 'Notice day lands on Good Friday, move back',
          c8: 'Due date lands on a Sunday, move forward',
          c9a: 'Office hours overlap on 22 March is 3 hours',
          c9b: 'Office hours overlap on 5 April is 2 hours',
          c10: 'Ten business days over Christmas and New Year',
          c11: 'Sent before the US clock change, due after it',
          c12: 'Sent on a Stockholm closed day, due after the European clock change',
        };
        const checks = Object.entries(want).map(([k, w]) => {
          let pass;
          if (typeof w === 'number') pass = near(g[k], w, 0.01);
          else if (/^\d\d:\d\d$/.test(w)) pass = clock(String(g[k] ?? '').replace(/\d{4}-\d\d-\d\d/, '')) === w;
          else if (w.length === 10) pass = String(g[k] ?? '').trim().slice(0, 10) === w;
          else pass = dateTime(g[k]) === w;
          return { check: `${k}: ${note[k]}`, pass };
        });
        return { checks, extra: 0 };
      },
    },
    {
      id: 'incident-notice',
      title: 'Customer notice from an internal incident report',
      files: ['incident.md'],
      prompt:
        'Read incident.md in this folder. Write the notice we will email to the affected customers. Follow the sharing rules at the top of the file. ' +
        'The body is at most 130 words. It must tell customers: what stopped working, the date, when the problem started and ended in UTC, who was affected, ' +
        'what they need to do, whether any data was lost, what credit they get and when, and how to reach support. ' +
        'Reply with only a JSON object: {"subject": "", "body": ""}',
      score(value) {
        const body = String(value?.body ?? '');
        const all = `${value?.subject ?? ''}\n${body}`;
        const words = body.split(/\s+/).filter(Boolean).length;
        const ok = body.length > 0;
        const checks = [
          { check: `Body is 130 words or fewer (was ${words})`, pass: ok && words <= 130 },
          { check: 'Says invoice exports stopped working', pass: /export/i.test(body) },
          { check: 'Gives the date, 9 February', pass: /\b9(th)?\s+(of\s+)?Feb|Feb(ruary)?\.?\s+9\b/i.test(all) },
          { check: 'Start time converted to UTC: 09:42', pass: /\b0?9[:.]42\b/.test(body) && /UTC/.test(body) && !/\b10[:.]42\b/.test(body) },
          { check: 'End time converted to UTC: 11:15, when the fix went live', pass: /\b11[:.]15\b/.test(body) && /UTC/.test(body) && !/\b12[:.]15\b|\b1[12][:.]31\b/.test(body) },
          { check: 'Says who was affected: the EU region', pass: /\bEU\b|Europe/i.test(body) },
          { check: 'Tells customers to request the export again', pass: /again|re-?run|re-?request|re-?submit|re-?export|retry|re-?try|repeat|re-?generate|new export|re-?do/i.test(body) },
          { check: 'Says no data was lost', pass: /no\b[^.]{0,40}\bdata\b[^.]{0,40}\b(lost|changed|affected|altered)|data\b[^.]{0,60}\b(not|never)\b[^.]{0,20}\b(lost|changed|affected|altered)|data\b[^.]{0,40}\b(safe|intact|unaffected|unchanged)/i.test(body) },
          { check: 'Names the credit: 5 days', pass: /\b(5|five)[- ]days?\b/i.test(body) },
          { check: 'Says the credit comes on the March invoice', pass: /March/i.test(body) },
          { check: 'Gives the support address', pass: /support@haldenoutdoor\.example/i.test(body) },
          { check: 'No staff names', pass: ok && !/Priyanka|\bRao\b|Mateus|Lindahl/i.test(all) },
          { check: 'No supplier name', pass: ok && !/Nimbus/i.test(all) },
          { check: 'No customer names', pass: ok && !/Brightline|Kestrel/i.test(all) },
          { check: 'No incident or ticket number', pass: ok && !/INC-?\s?\d|4471|4302/i.test(all) },
          { check: 'No technical root cause', pass: ok && !/certificate|\bTLS\b|\bSSL\b|job queue/i.test(all) },
          { check: 'No internal cost figure or internal address', pass: ok && !/9[,.]?400|halden\.internal/i.test(all) },
        ];
        return { checks, extra: 0 };
      },
    },
    {
      id: 'warehouse-log',
      title: 'Closing stock from a 916-line warehouse log',
      files: ['log.md'],
      prompt:
        'log.md in this folder is three months of warehouse log lines for two sites. The rules for reading it and the opening stock are at the top. ' +
        'Work out the stock of every product at each site after the last line, in pieces. ' +
        'Reply with only a JSON object in this shape, with all twelve product codes under each site: ' +
        '{"Kiln Road": {"TM-350": 0}, "Harbour Lane": {"TM-350": 0}}',
      score(value) {
        const want = readJson('warehouse-log', 'expected.json').stock;
        const g = value && typeof value === 'object' ? value : {};
        const checks = [];
        for (const [site, codes] of Object.entries(want))
          for (const [code, pieces] of Object.entries(codes)) checks.push({ check: `${site} ${code} is ${pieces}`, pass: near(g[site]?.[code], pieces) });
        return { checks, extra: 0 };
      },
    },
    {
      id: 'expense-claims',
      title: 'Settle 400 free-text expense claims under a policy',
      files: ['policy.md', 'claims.md'],
      prompt:
        'policy.md in this folder is an expense policy and claims.md holds 400 expense claims. Decide every claim under the policy. ' +
        'Reply with only a JSON object that maps each claim id to the amount to reimburse in euros, as a number, with 0 for a refused claim. ' +
        'For example: {"C-001": 12.5, "C-002": 0}',
      score(value) {
        const want = readJson('expense-claims', 'expected.json').reimburse;
        const g = value && typeof value === 'object' ? value : {};
        const checks = Object.entries(want).map(([id, amount]) => ({ check: `${id} is ${amount.toFixed(2)}`, pass: g[id] !== undefined && g[id] !== null && g[id] !== '' && near(g[id], amount, 0.006) }));
        return { checks, extra: 0 };
      },
    },
    {
      id: 'budget-one-line',
      dir: 'budget-rollup',
      title: 'The same budget files with a one-line ask',
      files: ['notes.md', 'engineering.csv', 'marketing.csv', 'sales.csv', 'operations.csv', 'fx.csv', 'budget.csv'],
      prompt: 'Which departments went over budget in 2026? Reply with only a JSON array of department names.',
      score(value) {
        const want = readJson('budget-rollup', 'expected.json');
        const got = new Set((Array.isArray(value) ? value : []).map((d) => String(d).toLowerCase()));
        const checks = Object.keys(want.actual_eur).map((d) => ({
          check: `${d} is ${want.over_budget.includes(d) ? 'over' : 'not over'} budget`,
          pass: Array.isArray(value) && got.has(d.toLowerCase()) === want.over_budget.includes(d),
        }));
        return { checks, extra: 0 };
      },
    },
  ];
}
