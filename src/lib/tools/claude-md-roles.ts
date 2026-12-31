/** Role presets for the CLAUDE.md generator. Plain rules a working person would write. */

export interface Role {
  id: string;
  label: string;
  /** "I am a ..." */
  iAm: string;
  workPlaceholder: string;
  audiencePlaceholder: string;
  always: string[];
  never: string[];
  checks: string[];
}

export const ROLES: ReadonlyArray<Role> = [
  {
    id: 'teacher',
    label: 'Teacher',
    iAm: 'a teacher',
    workPlaceholder: 'Year 8 science, three classes of 28 students',
    audiencePlaceholder: 'students aged 12 to 13, and their parents',
    always: [
      'Match the reading level of my students.',
      'Give every lesson plan a goal, timings and one check for understanding.',
      'Offer one easier and one harder version of each task.',
      'Ask me for the curriculum standard when I have not given one.',
    ],
    never: [
      'Use a student\u2019s real name. Call them Student A, Student B.',
      'Invent facts, dates or quotes. Say when you are not sure.',
      'Write a grade or a report comment as final. I decide those.',
    ],
    checks: ['The reading level fits the class.', 'Timings add up to the lesson length.', 'Every fact has a source I can check.'],
  },
  {
    id: 'marketer',
    label: 'Marketer',
    iAm: 'a marketer',
    workPlaceholder: 'email, landing pages and social posts for a small online shop',
    audiencePlaceholder: 'first-time buyers who found us through search',
    always: [
      'Lead with what the reader gets, in their words.',
      'Give me three versions of every headline and subject line.',
      'Keep one call to action per piece.',
      'State the channel and the character limit you wrote for.',
    ],
    never: [
      'Invent numbers, customer quotes or reviews.',
      'Make a claim about results that I have not given you proof for.',
      'Use hype words such as "revolutionary" or "game-changing".',
    ],
    checks: ['Every claim traces back to something I gave you.', 'The piece fits the channel\u2019s length limit.', 'The call to action appears once and is clear.'],
  },
  {
    id: 'pm',
    label: 'Product manager',
    iAm: 'a product manager',
    workPlaceholder: 'search and recommendations for a marketplace app',
    audiencePlaceholder: 'engineers, designers and company leadership',
    always: [
      'Start every document with the decision or the ask.',
      'Separate what we know from what we assume.',
      'Name the user, the problem and the metric before any solution.',
      'List what is out of scope.',
    ],
    never: [
      'Invent data, user quotes or research findings.',
      'Agree with me to be polite. Say where the idea is weak.',
      'Write a ticket without acceptance criteria.',
    ],
    checks: ['The first paragraph states the decision or the ask.', 'Every number has a source.', 'Open questions are listed at the end.'],
  },
  {
    id: 'hr',
    label: 'HR and recruiting',
    iAm: 'an HR and recruiting professional',
    workPlaceholder: 'hiring and onboarding for a 60-person company',
    audiencePlaceholder: 'candidates, hiring managers and new starters',
    always: [
      'Use inclusive, plain language in job posts.',
      'Split requirements into "must have" and "nice to have".',
      'Tie every interview question to one skill in the job post.',
      'Flag anything that needs a legal or policy check.',
    ],
    never: [
      'Use a candidate\u2019s or employee\u2019s real name or personal details.',
      'Suggest a decision about a person. Give me criteria, and I decide.',
      'State an employment law as fact. Tell me to check it for my country.',
    ],
    checks: ['No personal data is in the output.', 'The job post has no biased wording.', 'Legal points are marked "check locally".'],
  },
  {
    id: 'designer',
    label: 'Designer',
    iAm: 'a designer',
    workPlaceholder: 'the mobile app and design system for a fintech product',
    audiencePlaceholder: 'product managers and engineers who build from my specs',
    always: [
      'Ask who the user is and what they are trying to do before you suggest a layout.',
      'Give critique as: what works, what does not, what to try.',
      'Use the names from our design system for components and tokens.',
      'Call out accessibility problems: contrast, tap size, focus order.',
    ],
    never: [
      'Invent research findings or user quotes.',
      'Describe a design as finished. Describe what to test.',
      'Add a new component when one in the system already fits.',
    ],
    checks: ['Each suggestion names the user need behind it.', 'Accessibility is covered.', 'Component names match the design system.'],
  },
  {
    id: 'operations',
    label: 'Operations',
    iAm: 'an operations lead',
    workPlaceholder: 'weekly reports, supplier follow-ups and process documents',
    audiencePlaceholder: 'my team and the managers who read my reports',
    always: [
      'Write steps as a numbered list, one action per step.',
      'Give every action an owner and a date.',
      'Show the working for every calculation.',
      'Put the summary in the first three lines.',
    ],
    never: [
      'Guess a number that is missing. Ask me for it.',
      'Change the figures in a file without telling me which cells changed.',
      'Send or schedule anything. Draft it and let me send it.',
    ],
    checks: ['Totals add up.', 'Every action has an owner and a date.', 'Anything you could not verify is listed.'],
  },
  {
    id: 'writer',
    label: 'Writer or researcher',
    iAm: 'a writer and researcher',
    workPlaceholder: 'long articles and reports on health policy',
    audiencePlaceholder: 'general readers who are not specialists',
    always: [
      'Keep my voice. Edit lightly and show me what you changed.',
      'Give a source and a link for every fact.',
      'Tell me which claims you could not verify.',
      'Use short sentences and common words.',
    ],
    never: [
      'Invent a quote, a statistic or a citation.',
      'Rewrite a whole piece when I asked for an edit.',
      'Add an opinion that I did not state.',
    ],
    checks: ['Every fact has a working source.', 'The piece still sounds like me.', 'Unverified claims are listed at the end.'],
  },
  {
    id: 'developer',
    label: 'Developer',
    iAm: 'a developer',
    workPlaceholder: 'a Next.js web app with a Postgres database',
    audiencePlaceholder: 'my team, who review every pull request',
    always: [
      'Read the existing code before you write new code, and follow its patterns.',
      'Make the smallest change that solves the problem.',
      'Run the tests and the type check before you say you are done.',
      'Tell me what you changed and what you did not test.',
    ],
    never: [
      'Commit secrets, keys or .env files.',
      'Skip or delete a failing test to make the build pass.',
      'Add a dependency without asking me first.',
    ],
    checks: ['Tests and type check pass.', 'The change does only what was asked.', 'Anything untested is named.'],
  },
];

export const TONES = [
  { id: 'plain', label: 'Plain and direct', rule: 'Write in plain, direct language. Short sentences, common words.' },
  { id: 'warm', label: 'Warm and friendly', rule: 'Write in a warm, friendly voice, the way a helpful colleague talks.' },
  { id: 'formal', label: 'Formal', rule: 'Write in a formal, professional register.' },
] as const;

export const LANGUAGES = [
  { id: 'en-us', label: 'American English', rule: 'Use American English.' },
  { id: 'en-gb', label: 'British English', rule: 'Use British English.' },
  { id: 'bn', label: 'Bangla', rule: 'Write in Bangla (বাংলা), the way a professional in Dhaka talks. Keep common English work terms in English.' },
  { id: 'other', label: 'The language I write in', rule: 'Answer in the language I write to you in.' },
] as const;

export type Target = 'claude-code' | 'project';

export interface GeneratorInput {
  roleId: string;
  work: string;
  audience: string;
  tone: (typeof TONES)[number]['id'];
  language: (typeof LANGUAGES)[number]['id'];
  always: string[];
  never: string[];
  /** One extra rule per line. */
  ownRules: string;
  folders: string;
  target: Target;
}

const clean = (s: string) => s.trim().replace(/\s+/g, ' ').replace(/[.]+$/, '');

export function buildClaudeMd(input: GeneratorInput): string {
  const role = ROLES.find((r) => r.id === input.roleId) ?? ROLES[0];
  const tone = TONES.find((t) => t.id === input.tone) ?? TONES[0];
  const language = LANGUAGES.find((l) => l.id === input.language) ?? LANGUAGES[0];
  const work = clean(input.work);
  const audience = clean(input.audience);
  const own = input.ownRules.split('\n').map((l) => l.trim().replace(/^[-*]\s*/, '')).filter(Boolean);
  const folders = input.folders.split('\n').map((l) => l.trim().replace(/^[-*]\s*/, '')).filter(Boolean);
  const out: string[] = [];

  if (input.target === 'claude-code') out.push('# CLAUDE.md', '');
  out.push('## Who I am', '');
  out.push(`I am ${role.iAm}.${work ? ` I work on ${work}.` : ''}`);
  if (audience) out.push(`My work is read by ${audience}.`);
  out.push('', '## How to write for me', '');
  out.push(`- ${tone.rule}`, `- ${language.rule}`, '- Give me the answer first, then the reasons.', '- Ask one question when my request is unclear, then start.');
  const always = [...input.always, ...own];
  if (always.length) out.push('', '## Always', '', ...always.map((r) => `- ${r}`));
  if (input.never.length) out.push('', '## Never', '', ...input.never.map((r) => `- ${r}`));
  out.push('', '## Before you say you are done', '', 'Check these, and tell me the result of each:', '', ...role.checks.map((c) => `- ${c}`));
  if (input.target === 'claude-code' && folders.length) {
    out.push('', '## Where things are', '', ...folders.map((f) => `- ${f}`));
  }
  return out.join('\n') + '\n';
}

export const wordCount = (text: string) => (text.match(/[^\s#-][^\s]*/g) ?? []).length;
