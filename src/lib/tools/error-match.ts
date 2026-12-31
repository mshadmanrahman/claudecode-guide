/**
 * Matches text a reader pasted against the message list built from the
 * official Claude Code error reference (scripts/tools/build-error-index.mjs).
 */

export interface ErrorSection {
  title: string;
  category: string;
  url: string;
}

export interface ErrorIndex {
  source: string;
  readOn: string;
  sections: ErrorSection[];
  /** [message, section index, optional note about when it applies] */
  messages: Array<[string, number] | [string, number, string]>;
}

export interface ErrorMatch {
  section: ErrorSection;
  /** The official messages in this section that matched, best first. */
  messages: string[];
  score: number;
}

const STOP = new Set([
  'the', 'a', 'an', 'to', 'of', 'in', 'is', 'for', 'and', 'or', 'on', 'it', 'at', 'by', 'be', 'this', 'that',
  'your', 'you', 'with', 'from', 'was', 'not', 'no', 'error', 'claude', 'code', 'api',
]);

/** Lowercase words and numbers, with placeholders such as <model> removed. */
export function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, ' ')
    .replace(/[’`]/g, "'")
    .replace(/[^a-z0-9_']+/g, ' ')
    .split(' ')
    .map((t) => t.replace(/^'+|'+$/g, ''))
    .filter(Boolean);
}

interface Prepared {
  message: string;
  section: number;
  all: string[];
  key: string[];
}

let cache: { index: ErrorIndex; prepared: Prepared[]; rarity: Map<string, number> } | null = null;

function prepare(index: ErrorIndex) {
  if (cache?.index === index) return cache;
  const seen = new Map<string, number>();
  const prepared = index.messages.map(([message, section]) => {
    const all = tokens(message);
    const key = all.filter((t) => !STOP.has(t));
    for (const t of new Set(all)) seen.set(t, (seen.get(t) ?? 0) + 1);
    return { message, section, all, key: key.length ? key : all };
  });
  const total = prepared.length;
  const rarity = new Map<string, number>();
  for (const [t, n] of seen) rarity.set(t, Math.log(1 + total / n));
  cache = { index, prepared, rarity };
  return cache;
}

/**
 * Returns up to `limit` sections, best first. A section scores well when one
 * of its messages appears almost whole in the pasted text, or when the words
 * the reader typed are rare words from that message.
 */
export function matchErrors(index: ErrorIndex, input: string, limit = 5): ErrorMatch[] {
  const { prepared, rarity } = prepare(index);
  const typed = tokens(input);
  if (typed.length === 0) return [];
  const typedSet = new Set(typed);
  const typedKey = typed.filter((t) => !STOP.has(t));
  const typedText = ` ${typed.join(' ')} `;
  const weight = (t: string) => rarity.get(t) ?? 0;

  const bySection = new Map<number, { score: number; messages: Array<[number, string]> }>();
  for (const p of prepared) {
    if (p.all.length === 0) continue;
    let hit = 0;
    let possible = 0;
    for (const t of p.key) {
      const w = weight(t);
      possible += w;
      if (typedSet.has(t)) hit += w;
    }
    if (hit === 0) continue;
    // How much of the official message is present in what was pasted.
    const covered = hit / possible;
    // How much of what was typed is explained by this message.
    let typedHit = 0;
    let typedPossible = 0;
    const keySet = new Set(p.key);
    for (const t of typedKey) {
      const w = weight(t) || 1;
      typedPossible += w;
      if (keySet.has(t)) typedHit += w;
    }
    const explains = typedPossible ? typedHit / typedPossible : 0;
    const whole = typedText.includes(` ${p.all.join(' ')} `);
    // Long messages that are fully present beat short ones that are fully present.
    const length = Math.min(1, p.key.length / 6);
    let score = Math.max(covered * (0.6 + 0.4 * length), explains * 0.85 * (0.5 + 0.5 * covered));
    if (whole) score = 1 + length;
    if (score < 0.34) continue;
    const entry = bySection.get(p.section) ?? { score: 0, messages: [] };
    entry.score = Math.max(entry.score, score);
    entry.messages.push([score, p.message]);
    bySection.set(p.section, entry);
  }

  return [...bySection.entries()]
    .map(([section, { score, messages }]) => ({
      section: index.sections[section],
      score,
      messages: messages
        .sort((a, b) => b[0] - a[0])
        .slice(0, 3)
        .map(([, m]) => m),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
