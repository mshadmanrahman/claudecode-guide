import type { Metadata } from 'next';
import Link from 'next/link';
import { ContextCalculator } from '@/components/tools/context-calculator';
import { ToolPage, type ToolFaq } from '@/components/tools/tool-page';
import { ogImage } from '@/lib/og/image';
import { BASELINE, MEASURED_ON, MEASURED_VERSION, TOOL_SEARCH_OFF_EXTRA, WINDOW } from '@/lib/tools/context-overhead';

const fmt = (n: number) => n.toLocaleString('en-US');

const description =
  'See how many tokens Claude Code uses before you type: set your CLAUDE.md length, skills, subagents and MCP servers. Built on 42 measured setups. Free.';

export const metadata: Metadata = {
  title: { absolute: 'Claude Code Context Calculator: Tokens Used Before You Type' },
  description,
  alternates: { canonical: 'https://claudecodeguide.dev/tools/claude-code-context-calculator' },
  openGraph: { images: [ogImage('tools/claude-code-context-calculator', 'Claude Code context calculator')] },
};

const faq: ToolFaq[] = [
  {
    question: 'How many tokens does Claude Code use before I type anything?',
    answer: `About ${fmt(BASELINE.sonnet.tokens)} tokens in an empty folder with nothing installed, measured on Claude Code ${MEASURED_VERSION} with Sonnet 5.6. That is the system prompt, the built-in tools and the built-in skills.`,
  },
  {
    question: 'How many tokens does a CLAUDE.md cost?',
    answer:
      'In our test, 100 words added 388 tokens, 500 words added 1,348 and 2,000 words added 5,096. That is roughly 2.5 to 4 tokens per word, paid again in every session.',
  },
  {
    question: 'Do MCP servers use a lot of context?',
    answer: `With tool search on, which is the default, the six servers we tested added between 20 and 2,559 tokens each. With tool search off, the same servers added between 1,530 and 14,162 each, and turning it off costs ${fmt(TOOL_SEARCH_OFF_EXTRA)} tokens by itself.`,
  },
  {
    question: 'Are these numbers exact for my setup?',
    answer:
      'No. They are measured for specific test files on one version. Your CLAUDE.md, skills and servers differ. Run /context in your own project for your real number.',
  },
  {
    question: 'Does this overhead cost money?',
    answer:
      'It counts toward your usage on every request. Claude Code caches the repeated part, so later requests in a session pay a reduced rate for it, but it still takes space in the context window.',
  },
];

export default function Page() {
  return (
    <ToolPage
      wide
      slug="claude-code-context-calculator"
      title="Claude Code context calculator"
      lead="Every Claude Code session starts with part of its memory already used. Set up your CLAUDE.md, skills, subagents and MCP servers below to see how much, and which part costs the most."
      faq={faq}
      notes={
        <>
          <h2>How it works</h2>
          <p>
            We ran Claude Code {MEASURED_VERSION} in 42 setups on {MEASURED_ON}, each in an empty folder with a clean
            home directory, and recorded the input tokens the API reported for the first request. The calculator adds
            up the differences between those rows. For a CLAUDE.md length between two measured lengths, it draws a
            straight line between them.
          </p>
          <ul>
            <li>Claude Code by itself: {fmt(BASELINE.sonnet.tokens)} tokens on Sonnet 5.6.</li>
            <li>One skill: about 88 tokens for its name and description. One subagent: about 85.</li>
            <li>Tool search off: {fmt(TOOL_SEARCH_OFF_EXTRA)} more tokens, before any MCP server.</li>
            <li>Context window in the test: {fmt(WINDOW)} tokens for all four models.</li>
          </ul>
          <h2>What the test found that the sliders do not show</h2>
          <ul>
            <li>
              A CLAUDE.md in a subfolder, and a rule file scoped to a path, added 0 tokens at the start. They load when
              Claude works in that place.
            </li>
            <li>Text inside an HTML comment in CLAUDE.md added almost nothing: 129 tokens for 500 words.</li>
            <li>A skill that only you can start, with model invocation turned off, added 0 tokens until you ran it.</li>
          </ul>
          <h2>Check your own number</h2>
          <p>
            Type <code>/context</code> inside Claude Code. It prints the total and a breakdown for your real setup. For
            ways to bring the number down, read{' '}
            <Link href="/docs/foundations/context-window">how the context window works</Link> and{' '}
            <Link href="/docs/foundations/cost-optimization">how to spend less</Link>.
          </p>
          <h2>Limits of this calculator</h2>
          <p>
            The MCP list holds only the six servers we measured. Skills and subagents were measured with short test
            descriptions, so long descriptions cost more. Numbers change between Claude Code versions. This site is
            independent and is not made by Anthropic.
          </p>
        </>
      }
    >
      <ContextCalculator />
    </ToolPage>
  );
}
