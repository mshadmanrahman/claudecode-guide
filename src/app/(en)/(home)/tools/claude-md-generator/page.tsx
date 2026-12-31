import type { Metadata } from 'next';
import Link from 'next/link';
import { ClaudeMdGenerator } from '@/components/tools/claude-md-generator';
import { ToolPage, type ToolFaq } from '@/components/tools/tool-page';
import { ogImage } from '@/lib/og/image';
import { ROLES } from '@/lib/tools/claude-md-roles';

const description =
  'Free CLAUDE.md generator for teachers, marketers, product managers, HR, designers, operations, writers and developers. Pick your job, answer a few questions, copy the file.';

export const metadata: Metadata = {
  title: { absolute: 'CLAUDE.md Generator: Build Yours by Job, Free' },
  description,
  alternates: { canonical: 'https://claudecodeguide.dev/tools/claude-md-generator' },
  openGraph: { images: [ogImage('tools/claude-md-generator', 'CLAUDE.md generator')] },
};

const faq: ToolFaq[] = [
  {
    question: 'What is a CLAUDE.md file?',
    answer:
      'A plain text file of standing instructions. Claude Code reads it at the start of every session, so you do not repeat who you are and how you like work done.',
  },
  {
    question: 'Where do I put CLAUDE.md?',
    answer:
      'In the top folder of the project you open with Claude Code. A file at ~/.claude/CLAUDE.md applies to every project on your computer.',
  },
  {
    question: 'I do not use Claude Code. Can I still use this?',
    answer:
      'Yes. Choose "The Claude app" in step 8. You get the same rules as Project instructions, which you paste into a Project in the normal Claude app.',
  },
  {
    question: 'How long should a CLAUDE.md be?',
    answer:
      'Short. This generator writes about 150 to 250 words. In our test a 250-word file added 767 tokens to every session and a 2,000-word file added 5,096. Add a rule when Claude gets something wrong twice.',
  },
  {
    question: 'Is what I type saved?',
    answer: 'No. The file is built in your browser. Nothing you type is sent to a server or stored.',
  },
];

export default function Page() {
  return (
    <ToolPage
      wide
      slug="claude-md-generator"
      title="CLAUDE.md generator"
      lead="Most generators ask for your tech stack. This one asks for your job. Pick it, answer a few questions, and copy a short instruction file that tells Claude who you are and how you want work done."
      faq={faq}
      notes={
        <>
          <h2>How it works</h2>
          <ol>
            <li>Pick one of {ROLES.length} jobs. Each comes with rules a person in that job would write.</li>
            <li>Say what you work on and who reads it. Untick any rule that does not fit, and add your own.</li>
            <li>Copy the result, or download it as a file named CLAUDE.md.</li>
          </ol>
          <h2>What makes a good one</h2>
          <ul>
            <li>It says who you are and who the work is for, in two lines.</li>
            <li>Its rules are specific enough to check. &ldquo;Three headline versions&rdquo; works. &ldquo;Be creative&rdquo; does not.</li>
            <li>It ends with checks Claude runs before it says the work is done.</li>
            <li>It stays short. Every word is read again in every session.</li>
          </ul>
          <p>
            For the full method, read the <Link href="/docs/foundations/claude-md">CLAUDE.md guide</Link>. Developers
            who want a file built around a code stack can start from the{' '}
            <Link href="/docs/templates">CLAUDE.md templates</Link>. To see what your file costs in tokens next to
            skills and MCP servers, use the{' '}
            <Link href="/tools/claude-code-context-calculator">context calculator</Link>.
          </p>
          <h2>After you paste it</h2>
          <p>
            Work with it for a week. When Claude does something you did not want, add one line. When a rule never
            matters, delete it. A file you edit beats a file you generated.
          </p>
        </>
      }
    >
      <ClaudeMdGenerator />
    </ToolPage>
  );
}
