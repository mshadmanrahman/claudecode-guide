/**
 * Numbers for the context calculator. Every value is a difference between two
 * rows of the measured table in public/data/claude-code-context-overhead.json
 * (42 scenarios, Claude Code 2.1.358, measured 2026-12-31 with
 * scripts/measure-context/measure.mjs). "Tokens" here means the input tokens
 * the API reported for the first request of a session.
 */

export const MEASURED_ON = '2026-12-31';
export const MEASURED_VERSION = '2.1.358';
/** Context window Claude Code reported for all four models in the test. */
export const WINDOW = 400_000;
/** Space Claude Code keeps free so it can summarize a full conversation. */
export const AUTOCOMPACT_BUFFER = 33_000;

export type ModelId = 'sonnet' | 'opus' | 'haiku' | 'fable';

/** Empty folder, nothing installed, tool search on. */
export const BASELINE: Record<ModelId, { label: string; tokens: number }> = {
  sonnet: { label: 'Sonnet 5.6', tokens: 19_202 },
  opus: { label: 'Opus 5.6', tokens: 18_853 },
  haiku: { label: 'Haiku 5.5', tokens: 19_399 },
  fable: { label: 'Fable 5.2', tokens: 19_996 },
};

/** Empty folder with tool search off (37,564) minus with it on (19,202). */
export const TOOL_SEARCH_OFF_EXTRA = 37_564 - 19_202;

/** CLAUDE.md length in words -> tokens it added (row minus the empty-folder row). */
export const CLAUDE_MD_LADDER: ReadonlyArray<readonly [words: number, tokens: number]> = [
  [0, 0],
  [100, 19_590 - 19_202],
  [250, 19_969 - 19_202],
  [500, 20_550 - 19_202],
  [1000, 21_878 - 19_202],
  [2000, 24_298 - 19_202],
  [5000, 31_708 - 19_202],
];

/** Straight line between the two nearest measured lengths. */
export function claudeMdTokens(words: number): number {
  const w = Math.max(0, Math.min(5000, words));
  for (let i = 1; i < CLAUDE_MD_LADDER.length; i++) {
    const [w0, t0] = CLAUDE_MD_LADDER[i - 1];
    const [w1, t1] = CLAUDE_MD_LADDER[i];
    if (w <= w1) return Math.round(t0 + ((w - w0) / (w1 - w0)) * (t1 - t0));
  }
  return CLAUDE_MD_LADDER[CLAUDE_MD_LADDER.length - 1][1];
}

/** 10 project skills added 880 tokens, 50 added 4,400: 88 each. */
export const TOKENS_PER_SKILL = (20_082 - 19_202) / 10;
/** 10 project subagents added 850 tokens: 85 each. */
export const TOKENS_PER_SUBAGENT = (20_052 - 19_202) / 10;

export interface McpServer {
  id: string;
  label: string;
  what: string;
  /** Added with tool search on (the default). */
  on: number;
  /** Added with tool search off, when every tool description loads up front. */
  off: number;
}

const OFF_BASE = 37_564;
export const MCP_SERVERS: ReadonlyArray<McpServer> = [
  { id: 'filesystem', label: 'Filesystem', what: 'Reads and writes files', on: 19_411 - 19_202, off: 40_547 - OFF_BASE },
  { id: 'memory', label: 'Memory', what: 'Keeps notes between sessions', on: 19_353 - 19_202, off: 40_071 - OFF_BASE },
  { id: 'sequential-thinking', label: 'Sequential Thinking', what: 'Step-by-step reasoning', on: 19_222 - 19_202, off: 39_094 - OFF_BASE },
  { id: 'context7', label: 'Context7', what: 'Looks up library docs', on: 21_761 - 19_202, off: 40_854 - OFF_BASE },
  { id: 'playwright', label: 'Playwright', what: 'Drives a browser', on: 19_587 - 19_202, off: 44_790 - OFF_BASE },
  { id: 'chrome-devtools', label: 'Chrome DevTools', what: 'Inspects a web page', on: 19_899 - 19_202, off: 51_726 - OFF_BASE },
];

export interface Setup {
  model: ModelId;
  claudeMdWords: number;
  skills: number;
  subagents: number;
  mcp: ReadonlyArray<string>;
  toolSearch: boolean;
}

export interface Line {
  id: string;
  label: string;
  tokens: number;
}

export function overhead(setup: Setup): { lines: Line[]; total: number; share: number; usable: number } {
  const lines: Line[] = [
    { id: 'base', label: 'Claude Code itself', tokens: BASELINE[setup.model].tokens },
  ];
  if (!setup.toolSearch) lines.push({ id: 'tool-search', label: 'Tool search turned off', tokens: TOOL_SEARCH_OFF_EXTRA });
  lines.push({ id: 'claude-md', label: 'CLAUDE.md', tokens: claudeMdTokens(setup.claudeMdWords) });
  lines.push({ id: 'skills', label: 'Skills', tokens: Math.round(setup.skills * TOKENS_PER_SKILL) });
  lines.push({ id: 'subagents', label: 'Subagents', tokens: Math.round(setup.subagents * TOKENS_PER_SUBAGENT) });
  const mcp = MCP_SERVERS.filter((s) => setup.mcp.includes(s.id)).reduce(
    (sum, s) => sum + (setup.toolSearch ? s.on : s.off),
    0,
  );
  lines.push({ id: 'mcp', label: 'MCP servers', tokens: mcp });
  const total = lines.reduce((sum, l) => sum + l.tokens, 0);
  return { lines, total, share: total / WINDOW, usable: WINDOW - AUTOCOMPACT_BUFFER - total };
}
