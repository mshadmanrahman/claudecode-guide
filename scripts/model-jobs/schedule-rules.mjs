/**
 * The rules of fixtures/schedule/brief.md as code. Used to score a model's
 * schedule: every rule in the brief is one check.
 */
export const SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];
export const ROOMS = {
  Birch: { seats: 12, whiteboard: true, projector: false },
  Oak: { seats: 30, whiteboard: true, projector: true },
  Pine: { seats: 60, whiteboard: false, projector: true },
};
export const SESSIONS = [
  { n: 1, name: 'Opening keynote', lead: 'Farah', people: 55, needs: 'projector' },
  { n: 2, name: 'Pricing basics', lead: 'Goran', people: 25, needs: 'projector' },
  { n: 3, name: 'Pricing workshop', lead: 'Goran', people: 25, needs: 'whiteboard' },
  { n: 4, name: 'Support tooling demo', lead: 'Hana', people: 28, needs: 'projector' },
  { n: 5, name: 'Hiring plan review', lead: 'Farah', people: 10, needs: null },
  { n: 6, name: 'Sales pipeline review', lead: 'Idris', people: 22, needs: 'projector' },
  { n: 7, name: 'Customer interviews readout', lead: 'Hana', people: 40, needs: 'projector' },
  { n: 8, name: 'Roadmap Q&A', lead: 'Farah', people: 50, needs: 'projector' },
  { n: 9, name: 'Design critique', lead: 'Jules', people: 9, needs: 'whiteboard' },
  { n: 10, name: 'Finance 101', lead: 'Idris', people: 30, needs: 'projector' },
  { n: 11, name: 'Onboarding retro', lead: 'Jules', people: 12, needs: 'whiteboard' },
  { n: 12, name: 'Security drill', lead: 'Kofi', people: 45, needs: 'projector' },
];

const normSlot = (s) => {
  const m = String(s ?? '').match(/(\d{1,2})[:.]?(\d{2})?/);
  return m ? `${m[1].padStart(2, '0')}:${m[2] ?? '00'}` : '';
};
const normRoom = (r) => Object.keys(ROOMS).find((k) => k.toLowerCase() === String(r ?? '').trim().toLowerCase()) ?? '';

/** rows: [{ session: 1..12, room, start }] in any order. Returns [{ check, pass }]. */
export function validateSchedule(rows) {
  const list = Array.isArray(rows) ? rows.filter((x) => x && typeof x === 'object') : [];
  const at = {};
  for (const r of list) {
    const n = Number(r.session);
    if (!at[n]) at[n] = { room: normRoom(r.room), slot: normSlot(r.start) };
  }
  const placed = (n) => at[n] && ROOMS[at[n].room] && SLOTS.includes(at[n].slot);
  const all = SESSIONS.every((s) => placed(s.n));
  const slot = (n) => (placed(n) ? at[n].slot : null);
  const room = (n) => (placed(n) ? at[n].room : null);
  const idx = (n) => SLOTS.indexOf(slot(n));
  const both = (...ns) => ns.every(placed);
  const leadSessions = (lead) => SESSIONS.filter((s) => s.lead === lead).map((s) => s.n);
  const in_ = (n, slots) => placed(n) && slots.includes(slot(n));

  const pairs = [];
  for (let i = 0; i < SESSIONS.length; i++) for (let j = i + 1; j < SESSIONS.length; j++) pairs.push([SESSIONS[i].n, SESSIONS[j].n]);

  return [
    { check: 'All 12 sessions have a known room and start time, once each', pass: all && list.length === 12 },
    { check: 'No two sessions share a room at the same time', pass: all && pairs.every(([a, b]) => !(room(a) === room(b) && slot(a) === slot(b))) },
    { check: 'Every room has enough seats', pass: all && SESSIONS.every((s) => ROOMS[room(s.n)].seats >= s.people) },
    { check: 'Every room has the equipment the session needs', pass: all && SESSIONS.every((s) => !s.needs || ROOMS[room(s.n)][s.needs]) },
    { check: 'Pine is not used at 13:00', pass: all && SESSIONS.every((s) => !(room(s.n) === 'Pine' && slot(s.n) === '13:00')) },
    { check: 'Nobody runs two sessions at once', pass: all && pairs.every(([a, b]) => SESSIONS[a - 1].lead !== SESSIONS[b - 1].lead || slot(a) !== slot(b)) },
    { check: 'Keynote is at 09:00 with nothing else at that time', pass: all && slot(1) === '09:00' && SESSIONS.every((s) => s.n === 1 || slot(s.n) !== '09:00') },
    { check: 'Pricing workshop comes after Pricing basics', pass: both(2, 3) && idx(3) > idx(2) },
    { check: 'Goran is only scheduled after lunch', pass: in_(2, ['13:00', '14:00', '15:00']) && in_(3, ['13:00', '14:00', '15:00']) },
    { check: 'Goran has both sessions in the same room', pass: both(2, 3) && room(2) === room(3) },
    { check: 'Hana is done by 14:00', pass: in_(4, ['09:00', '10:00', '11:00', '13:00']) && in_(7, ['09:00', '10:00', '11:00', '13:00']) },
    { check: 'Kofi is scheduled between 11:00 and 14:00', pass: in_(12, ['11:00', '13:00']) },
    { check: 'Idris has both sessions before lunch', pass: in_(6, ['09:00', '10:00', '11:00']) && in_(10, ['09:00', '10:00', '11:00']) },
    { check: 'Finance 101 comes before the Sales pipeline review', pass: both(6, 10) && idx(10) < idx(6) },
    { check: 'Jules starts nothing before 11:00', pass: leadSessions('Jules').every((n) => in_(n, ['11:00', '13:00', '14:00', '15:00'])) },
    {
      check: 'Jules has no back-to-back sessions',
      pass: both(9, 11) && ![['09:00', '10:00'], ['10:00', '11:00'], ['13:00', '14:00'], ['14:00', '15:00']].some(([a, b]) => [slot(9), slot(11)].sort().join() === [a, b].join()),
    },
    { check: 'Farah is free at 10:00 and at 14:00', pass: leadSessions('Farah').every((n) => placed(n) && !['10:00', '14:00'].includes(slot(n))) },
    { check: 'Hiring plan review is in Birch', pass: room(5) === 'Birch' },
    { check: 'Hiring plan review is after lunch', pass: in_(5, ['13:00', '14:00', '15:00']) },
    { check: 'Roadmap Q&A is at 15:00', pass: slot(8) === '15:00' },
    { check: 'Design critique is at 15:00', pass: slot(9) === '15:00' },
    { check: 'Onboarding retro and Support tooling demo do not overlap', pass: both(4, 11) && slot(4) !== slot(11) },
    { check: 'Pricing basics and Sales pipeline review do not overlap', pass: both(2, 6) && slot(2) !== slot(6) },
  ];
}
