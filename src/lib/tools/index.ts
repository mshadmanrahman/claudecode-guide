export interface ToolInfo {
  slug: string;
  name: string;
  /** One line for cards and menus. */
  blurb: string;
  /** What the reader leaves with. */
  outcome: string;
}

export const TOOLS: ReadonlyArray<ToolInfo> = [
  {
    slug: 'claude-code-error-lookup',
    name: 'Claude Code error lookup',
    blurb: 'Paste an error. Get what it means and what to do, in plain words.',
    outcome: 'A fix you can try in the next minute, and the link to the official page.',
  },
  {
    slug: 'claude-md-generator',
    name: 'CLAUDE.md generator',
    blurb: 'Pick your job, answer a few questions, copy your CLAUDE.md.',
    outcome: 'A short instruction file written for your work, ready to paste.',
  },
  {
    slug: 'claude-code-context-calculator',
    name: 'Claude Code context calculator',
    blurb: 'See how many tokens your setup uses before you type a word.',
    outcome: 'A number for your setup, and which part of it costs the most.',
  },
];

export const toolHref = (slug: string) => `/tools/${slug}`;
