#!/usr/bin/env node
/**
 * Writes fixtures/dedupe/customers.csv, rules.md and the answer key. Seeded, so
 * the files are the same on every run: node scripts/model-jobs/make-customers.mjs
 *
 * Planted duplicates: emails that differ in case or spaces, Gmail addresses
 * that differ in dots or a +tag, phone numbers written differently with the
 * same last name, and chains of three and four rows where the first and last
 * row share nothing directly.
 * Planted look-alikes that are NOT duplicates: a shared switchboard number with
 * different last names, the same full name with different contact details,
 * a +tag or dots on a non-Gmail address, and rows with empty fields.
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'dedupe');
let seed = 31337;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (list) => list[Math.floor(rand() * list.length)];
const FIRST = ['Anna', 'Erik', 'Maria', 'Johan', 'Sara', 'Lars', 'Emma', 'Nils', 'Karin', 'Oskar', 'Elin', 'Henrik', 'Ida', 'Magnus', 'Lena', 'Viktor', 'Tove', 'Anders', 'Maja', 'Fredrik'];
const LAST = ['Larsson', 'Berg', 'Åström', 'Sjöberg', 'Lindén', 'Holm', 'Nyström', 'Dahl', 'Ekström', 'Sandberg', 'Öberg', 'Wallin', 'Hägg', 'Norén', 'Björk', 'Falk', 'Lund', 'Hedlund', 'Åkesson', 'Strand'];
const DOMAINS = ['gmail.com', 'telia.com', 'outlook.com', 'firma.se', 'nordtech.se', 'hallbar.se'];
const CITIES = ['Stockholm', 'Uppsala', 'Göteborg', 'Malmö', 'Västerås', 'Umeå', 'Lund'];
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

let serial = 0;
const usedEmail = new Set();
const usedPhone = new Set();
function person(overrides = {}) {
  serial += 1;
  const first = overrides.first ?? pick(FIRST);
  const last = overrides.last ?? pick(LAST);
  const domain = overrides.domain ?? pick(DOMAINS);
  let email;
  do email = `${plain(first)}.${plain(last)}${Math.floor(rand() * 900 + 100)}@${domain}`;
  while (usedEmail.has(email.replace(/\./g, '')));
  usedEmail.add(email.replace(/\./g, ''));
  let phone;
  do phone = `07${Math.floor(rand() * 10)}${String(Math.floor(rand() * 1e7)).padStart(7, '0')}`;
  while (usedPhone.has(phone));
  usedPhone.add(phone);
  return { first, last, email, phone, city: pick(CITIES) };
}

/* Different ways to write the same thing. */
const phoneStyles = [
  (p) => p,
  (p) => `${p.slice(0, 3)}-${p.slice(3, 6)} ${p.slice(6, 8)} ${p.slice(8)}`,
  (p) => `+46 ${p.slice(1, 3)} ${p.slice(3, 6)} ${p.slice(6, 8)} ${p.slice(8)}`,
  (p) => `0046${p.slice(1)}`,
  (p) => `(${p.slice(0, 3)}) ${p.slice(3)}`,
  (p) => `+46${p.slice(1)}`,
];
const emailCase = (e) => pick([e.toUpperCase(), ` ${e}`, `${e} `, e[0].toUpperCase() + e.slice(1), e.replace(/@(.)/, (m, c) => `@${c.toUpperCase()}`)]);
const gmailVariant = (e) => {
  const [local, dom] = e.split('@');
  return pick([`${local.replace(/\./g, '')}@${dom}`, `${local}+orders@${dom}`, `${local.replace('.', '')}+news@${dom}`, `${local.slice(0, 2)}.${local.slice(2)}@${dom}`]);
};
const nameStyles = [(p) => `${p.first} ${p.last}`, (p) => `${p.last}, ${p.first}`, (p) => `${p.first} ${plain(p.last).replace(/^./, (c) => c.toUpperCase())}`, (p) => `${p.first.toUpperCase()} ${p.last.toUpperCase()}`];

const rows = []; // { name, email, phone, city, group, kind }
let group = 0;
const add = (p, kind, { name, email, phone } = {}) =>
  rows.push({ name: name ?? `${p.first} ${p.last}`, email: email ?? p.email, phone: phone ?? pick(phoneStyles)(p.phone), city: p.city, group, kind });
const other = () => person(); // a second, unrelated set of contact details

/* Plain unique customers. */
for (let i = 0; i < 150; i++) { group++; add(person(), 'single'); }

/* A: same email, written with different case or stray spaces. Phones differ. */
for (let i = 0; i < 12; i++) { group++; const p = person({ domain: pick(DOMAINS.slice(1)) }); add(p, 'email-case'); add(p, 'email-case', { email: emailCase(p.email), phone: pick(phoneStyles)(other().phone), name: pick(nameStyles)(p) }); }

/* B: same Gmail inbox, written with dots or a +tag. Phones differ. */
for (let i = 0; i < 8; i++) { group++; const p = person({ domain: 'gmail.com' }); add(p, 'gmail'); add(p, 'gmail', { email: gmailVariant(p.email), phone: pick(phoneStyles)(other().phone) }); }

/* C: same phone and last name, different emails and phone formats. */
for (let i = 0; i < 10; i++) {
  group++;
  const p = person();
  add(p, 'phone', { phone: phoneStyles[1](p.phone) });
  add(p, 'phone', { email: other().email, phone: phoneStyles[2 + (i % 4)](p.phone), name: nameStyles[1 + (i % 3)](p) });
}

/* D: chains of three. Row 1 and 2 share an email, row 2 and 3 share phone and last name, row 1 and 3 share nothing. */
for (let i = 0; i < 5; i++) {
  group++;
  const p = person({ domain: i % 2 ? 'gmail.com' : 'telia.com' });
  const q = other();
  add(p, 'chain3', { phone: '' });
  add(p, 'chain3', { email: p.email.endsWith('gmail.com') ? gmailVariant(p.email) : emailCase(p.email), phone: phoneStyles[3](q.phone) });
  add(p, 'chain3', { email: q.email, phone: phoneStyles[1](q.phone), name: nameStyles[1](p) });
}

/* E: chains of four: email, then phone and last name, then email again. */
for (let i = 0; i < 2; i++) {
  group++;
  const p = person({ domain: 'outlook.com' });
  const q = other();
  const r = person({ domain: 'gmail.com' });
  add(p, 'chain4', { phone: phoneStyles[0](q.phone) });
  add(p, 'chain4', { email: emailCase(p.email), phone: phoneStyles[2](r.phone) });
  add(p, 'chain4', { email: r.email, phone: phoneStyles[4](r.phone), name: nameStyles[1](p) });
  add(p, 'chain4', { email: gmailVariant(r.email), phone: '' });
}

/* Look-alikes that stay separate. */
const traps = { switchboard: [], sameName: [], plusTag: [], dotted: [], blank: [] };
for (let i = 0; i < 8; i++) {
  const a = person();
  let b;
  do b = person(); while (plain(b.last) === plain(a.last));
  group++; add(a, 'trap-switchboard', { phone: phoneStyles[1](a.phone) }); const ga = group;
  group++; add(b, 'trap-switchboard', { phone: phoneStyles[2](a.phone) }); traps.switchboard.push([ga, group]);
}
for (let i = 0; i < 6; i++) {
  const a = person();
  const b = person({ first: a.first, last: a.last });
  group++; add(a, 'trap-same-name'); const ga = group;
  group++; add(b, 'trap-same-name'); traps.sameName.push([ga, group]);
}
for (let i = 0; i < 4; i++) {
  const a = person({ domain: pick(['firma.se', 'nordtech.se', 'telia.com']) });
  const b = other();
  group++; add(a, 'trap-plus-tag'); const ga = group;
  group++; add({ ...a }, 'trap-plus-tag', { email: a.email.replace('@', '+billing@'), phone: pick(phoneStyles)(b.phone), name: `${b.first} ${a.last}` }); traps.plusTag.push([ga, group]);
}
for (let i = 0; i < 3; i++) {
  const a = person({ domain: pick(['telia.com', 'outlook.com']) });
  const b = other();
  group++; add(a, 'trap-dotted'); const ga = group;
  group++; add({ ...a }, 'trap-dotted', { email: a.email.replace('.', ''), phone: pick(phoneStyles)(b.phone), name: `${b.first} ${a.last}` }); traps.dotted.push([ga, group]);
}
for (let i = 0; i < 3; i++) {
  const a = person({ last: 'Nilsson' });
  const b = person({ first: a.first, last: 'Nilsson' });
  group++; add(a, 'trap-blank', { phone: '' }); const ga = group;
  group++; add(b, 'trap-blank', { email: i === 0 ? '' : undefined, phone: '' }); traps.blank.push([ga, group]);
}
/* Two more rows with no email and no phone at all. */
for (let i = 0; i < 2; i++) { group++; add(person({ last: 'Nilsson' }), 'trap-blank', { email: '', phone: '' }); }

/* Shuffle, then number. */
for (let i = rows.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [rows[i], rows[j]] = [rows[j], rows[i]];
}
rows.forEach((r, i) => (r.id = `C${String(i + 1).padStart(4, '0')}`));

const byGroup = new Map();
for (const r of rows) byGroup.set(r.group, [...(byGroup.get(r.group) ?? []), r]);
const groupsOf = (kind) => [...byGroup.values()].filter((g) => g[0].kind === kind && g.length > 1).map((g) => g.map((r) => r.id).sort());
const idsOfGroup = (g) => byGroup.get(g).map((r) => r.id);
const key = {
  rows: rows.length,
  unique_customers: byGroup.size,
  duplicate_groups: {
    'email-case': groupsOf('email-case'),
    gmail: groupsOf('gmail'),
    phone: groupsOf('phone'),
    chain3: groupsOf('chain3'),
    chain4: groupsOf('chain4'),
  },
  must_stay_separate: Object.fromEntries(Object.entries(traps).map(([k, pairs]) => [k, pairs.map(([a, b]) => [idsOfGroup(a)[0], idsOfGroup(b)[0]])])),
};
const q = (s) => (/[",]/.test(s) || s !== s.trim() ? `"${s.replace(/"/g, '""')}"` : s);
writeFileSync(join(DIR, 'customers.csv'), ['id,name,email,phone,city', ...rows.map((r) => [r.id, q(r.name), q(r.email), q(r.phone), r.city].join(','))].join('\n') + '\n');
writeFileSync(join(DIR, 'expected.json'), JSON.stringify(key, null, 2) + '\n');
writeFileSync(
  join(DIR, 'rules.md'),
  `# When two rows are the same customer

Two rows are the same customer when either of these is true:

1. **Same email.** Compare emails after removing spaces at either end and ignoring upper and lower case. For addresses at gmail.com only, also ignore dots in the part before the @, and ignore a plus sign and everything after it in that part. So Anna.Berg+shop@gmail.com and annaberg@gmail.com are the same inbox. For every other domain, dots and plus signs matter.
2. **Same phone number and same last name.** Compare phone numbers after removing everything that is not a digit or a leading plus sign, then replacing a leading +46 or 0046 with 0. Compare last names ignoring upper and lower case and accents, so Åström and ASTROM match. A name is written either "First Last" or "Last, First".

An empty email never matches another email, and an empty phone number never matches another phone number.

Matches chain. If row A matches row B, and row B matches row C, then all three are one customer, even when A and C have nothing in common.

Nothing else makes two rows the same customer. The same name alone does not. The same phone number with different last names does not.
`,
);
console.log(`rows ${rows.length}, unique ${byGroup.size}`);
