import type { Metadata } from 'next';
import Link from 'next/link';
import { ErrorLookup } from '@/components/tools/error-lookup';
import { ToolPage, type ToolFaq } from '@/components/tools/tool-page';
import index from '@/data/tools/claude-code-errors.json';
import { ogImage } from '@/lib/og/image';
import { CHECKED_ON, OFFICIAL_ERRORS_URL, SECTION_NOTES, STATUS_URL } from '@/lib/tools/error-notes';

const messages = index.messages.length;
const sections = index.sections.length;
const written = Object.keys(SECTION_NOTES).length;

const description = `Paste a Claude Code error and get what it means, what to do next and the link to the official fix. Covers ${messages} messages. Free, no sign-up.`;

export const metadata: Metadata = {
  title: { absolute: 'Claude Code Error Lookup: Paste an Error, Get the Fix' },
  description,
  alternates: { canonical: 'https://claudecodeguide.dev/tools/claude-code-error-lookup' },
  openGraph: { images: [ogImage('tools/claude-code-error-lookup', 'Claude Code error lookup')] },
};

const faq: ToolFaq[] = [
  {
    question: 'Is my error message sent anywhere?',
    answer:
      'No. The list of messages downloads to your browser and the matching happens there. The site only counts that a lookup happened and which section it matched.',
  },
  {
    question: 'Where do the answers come from?',
    answer: `The ${messages} messages and the links come from the official Claude Code error reference, read on ${CHECKED_ON}. The plain-English notes are written by this site from those official sections. ${written} common errors have their own note, and the rest get the note for their group plus the official link.`,
  },
  {
    question: 'What does "API Error: 529 Overloaded" mean in Claude Code?',
    answer:
      'The model you picked is too busy. Claude Code retries by itself first. Run /model to switch to another model, or wait a few minutes and try again.',
  },
  {
    question: 'What should I do when Claude Code says I hit my session limit?',
    answer:
      'Wait for the reset time shown in the message, or run /usage to see every limit. If the message names one model family, /model lets you switch to another. /usage-credits lets you pay for more.',
  },
  {
    question: 'My error is not in the list. What now?',
    answer:
      'Try two or three words from the message. Errors during installation are on a separate official page, linked from the no-match message. Inside Claude Code, /feedback reports a problem to Anthropic.',
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="claude-code-error-lookup"
      title="Claude Code error lookup"
      lead="Paste the error Claude Code showed you. You get what it means in plain words, what to do next, and the link to the official section for that exact message."
      faq={faq}
      notes={
        <>
          <h2>How it works</h2>
          <ol>
            <li>You paste the error, or type a few words from it.</li>
            <li>
              The page compares your text with {messages} messages from the{' '}
              <a href={OFFICIAL_ERRORS_URL}>official Claude Code error reference</a>, grouped into {sections} sections.
            </li>
            <li>You get the closest match, a plain-English note and the link to the official section.</li>
          </ol>
          <h2>Before you look anything up</h2>
          <ul>
            <li>
              A message that starts with <code>API Error: 5</code> is on Anthropic&rsquo;s side. Check{' '}
              <a href={STATUS_URL}>status.claude.com</a> and try again in a minute.
            </li>
            <li>
              A message about a limit is your plan working as designed. <code>/usage</code> shows when it resets. Our
              page on <Link href="/docs/foundations/usage-limits">usage limits</Link> explains the windows.
            </li>
            <li>
              A message about login is usually fixed by <code>/login</code>. <code>/status</code> shows
              which account or key is in use.
            </li>
            <li>
              For problems that have no error message, see our{' '}
              <Link href="/docs/foundations/troubleshooting">troubleshooting page</Link>.
            </li>
          </ul>
          <h2>Sources</h2>
          <p>
            Message list and links: <a href={OFFICIAL_ERRORS_URL}>code.claude.com/docs/en/errors</a>, read on{' '}
            {CHECKED_ON}. This site is independent and is not made by Anthropic. When the official page and this tool
            disagree, the official page is right.
          </p>
        </>
      }
    >
      <ErrorLookup />
    </ToolPage>
  );
}
