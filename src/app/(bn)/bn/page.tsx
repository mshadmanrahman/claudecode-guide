import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Terminal, FileText, Zap, Globe } from 'lucide-react';
import type { ChatStep } from '@/components/app-chat-demo';
import { ClaudeDesktopCodeMock } from '@/components/claude-desktop-code-mock';
import { chatToSession } from '@/lib/chat-session';

import { KineticText } from '@/components/kinetic-text';
import { ogImage } from '@/lib/og/image';
import { BN_TUTORIALS } from '@/lib/i18n/bn/tutorials';
import { sourceBn } from '@/lib/source';
import { BN_DESIGNER_GUIDES } from '@/lib/i18n/bn/designer-guides';
import { BN_TEACHER_GUIDES } from '@/lib/i18n/bn/teacher-guides';
import { BN_MARKETER_GUIDES } from '@/lib/i18n/bn/marketer-guides';
import { BN_DESIGNERS_HUB } from '@/lib/i18n/bn/hubs/designers';
import { BN_TEACHERS_HUB } from '@/lib/i18n/bn/hubs/teachers';
import { BN_MARKETERS_HUB } from '@/lib/i18n/bn/hubs/marketers';
import { CollectionSchema } from '@/components/breadcrumb-schema';
import { GuideCard, cardImage } from './_components/guide-card';
const tutorialCount = Object.values(BN_TUTORIALS).filter(Boolean).length.toLocaleString('bn-BD');
const title = 'ক্লড (Claude) কী? Claude Code গাইড, বাংলায় | Claude in Bangla';
const description = `ক্লড (Claude) হলো Anthropic-এর বানানো AI assistant, ফ্রিতেও ব্যবহার করা যায়। বাংলায় জানুন Claude কী, দাম কত, আপনার কাজে কীভাবে লাগাবেন, আর ${tutorialCount}টা টিউটোরিয়ালে Claude Code দিয়ে প্রথম project। Claude guide in Bangla.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: 'https://claudecodeguide.dev/bn',
    languages: {
      'x-default': 'https://claudecodeguide.dev/',
      en: 'https://claudecodeguide.dev/',
      bn: 'https://claudecodeguide.dev/bn',
    },
  },
  openGraph: {
    images: [ogImage('bn', 'Claude Code in Bangla')],
    title,
    description,
    type: 'article',
    url: 'https://claudecodeguide.dev/bn',
  },
};

/** The Code tab of the Claude desktop app, the same mock the tutorials use. Its transcript is plain text, so backticks are dropped. */
function AppDemo({ folder, steps }: { folder: string; steps: ChatStep[] }) {
  const first = steps.find((s) => s.role === 'user')?.text ?? '';
  const title = first.length > 42 ? `${first.slice(0, 40).trimEnd()}…` : first;
  return (
    <div className="mt-8">
      <ClaudeDesktopCodeMock
        steps={chatToSession(steps.map((s) => ({ ...s, text: s.text.replace(/`/g, '') })))}
        title={title}
        folder={folder}
      />
    </div>
  );
}

/** Job pages that exist only in English for now. */
const BN_EN_JOBS: ReadonlyArray<{ href: string; label: string; note: string }> = [
  { href: '/for-hr', label: 'HR', note: 'Job description, interview, onboarding' },
  { href: '/for-microsoft', label: 'Word, Excel, PowerPoint', note: 'Office-এর ভেতরে Claude' },
  { href: '/for-chrome', label: 'Browser', note: 'Chrome-এ Claude' },
  { href: '/tutorials/job-application-assistant', label: 'চাকরি খুঁজছেন', note: 'CV, cover letter, interview' },
  { href: '/tutorials/what-is-safe-to-paste', label: 'কী paste করা নিরাপদ', note: 'Privacy setting আর checklist' },
];

/** Number of translated guides, in Bangla digits. */
function guideCount(guides: Record<string, unknown>): string {
  return `${Object.values(guides).filter(Boolean).length.toLocaleString('bn-BD')}টা গাইড`;
}

export default function BengaliGuidePage() {
  return (
    <div lang="bn" className="min-h-screen">
      <CollectionSchema
        name="Claude Code গাইড : বাংলায়"
        description="শিক্ষক, marketer আর designer-দের জন্য বাংলায় Claude গাইড, সঙ্গে Claude Code দিয়ে প্রথম project।"
        path="/bn"
        items={[
          { name: 'বাংলায় Claude Code টিউটোরিয়াল', path: '/bn/tutorials' },
          ...Object.entries(BN_TUTORIALS).flatMap(([slug, t]) => (t ? [{ name: t.content.title, path: `/bn/tutorials/${slug}` }] : [])),
          { name: 'ডিজাইনারদের জন্য Claude', path: '/bn/for-designers' },
          { name: 'শিক্ষকদের জন্য Claude', path: '/bn/for-teachers' },
          { name: 'Marketer-দের জন্য Claude', path: '/bn/for-marketers' },
          { name: 'Claude, ChatGPT নাকি Gemini', path: '/bn/docs/comparisons/claude-vs-chatgpt-vs-gemini' },
        ]}
      />
      {/* Hero: what Claude is, the name, whether it is free */}
      <section className="border-b border-fd-border px-6 pt-12 pb-12 sm:pt-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] px-4 py-2 text-base text-fd-muted-foreground">
            <Globe className="h-4 w-4" />
            বাংলায় পড়ুন
          </div>
          <h1 className="font-display text-display-article leading-[1.1] font-semibold tracking-[-0.035em] text-fd-foreground">
            <KineticText>ক্লড (Claude) কী?</KineticText>
          </h1>
          <p className="hm-rise mt-5 text-lead leading-relaxed text-fd-foreground">
            ক্লড (Claude) হলো Anthropic নামের একটা AI কোম্পানির বানানো AI assistant। ChatGPT-এর মতো এর সঙ্গে বাংলা বা ইংরেজিতে কথা বলে লেখা, হিসাব, research আর file-এর কাজ করিয়ে নিতে পারেন। আর হ্যাঁ, ফ্রিতেও ব্যবহার করা যায়।
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="glass rounded-xl p-5">
              <dt className="font-semibold text-fd-foreground">নামটা কীভাবে বলবেন</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">
                ইংরেজিতে Claude, বলা হয় &ldquo;ক্লড&rdquo;। বাংলায় অনেকে ক্লড, ক্লদ বা ক্লোড লেখেন, সবগুলো একই জিনিস। Claude একটা মানুষের নাম, কোনো শব্দের সংক্ষেপ নয়।
              </dd>
            </div>
            <div className="glass rounded-xl p-5">
              <dt className="font-semibold text-fd-foreground">ফ্রি কি?</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">
                হ্যাঁ। claude.ai-তে Free plan-এ chat, web search, file আর memory চলে, সীমিত usage-এ। বেশি ব্যবহারে Pro মাসে $20। Claude Code শুধু paid plan-এ।{' '}
                <Link href="/bn/pricing" className="font-medium text-fd-foreground underline underline-offset-4">
                  দাম আর pay করার নিয়ম
                </Link>
              </dd>
            </div>
            <div className="glass rounded-xl p-5 sm:col-span-2">
              <dt className="font-semibold text-fd-foreground">Claude আর &ldquo;cloud&rdquo; কি এক?</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">
                না। Cloud (ক্লাউড) মানে internet-এর ওপারের server, যেখানে file আর app থাকে। Claude (ক্লড) একটা AI assistant-এর নাম। উচ্চারণ কাছাকাছি, কিন্তু দুটো আলাদা জিনিস।
              </dd>
            </div>
          </dl>

          <p className="mt-6 text-sm text-fd-muted-foreground">
            শুরু করতে কিছু install লাগে না: browser-এ{' '}
            <a href="https://claude.ai" className="underline hover:text-fd-foreground" target="_blank" rel="noopener noreferrer">
              claude.ai
            </a>{' '}
            খুলে account বানান। এই site Anthropic-এর নয়, স্বাধীনভাবে লেখা।{' '}
            <Link href="/" className="underline hover:text-fd-foreground">
              English version
            </Link>
          </p>
        </div>
      </section>

      {/* Jobs first */}
      <section className="border-b border-fd-border px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
            আপনার কাজের জন্য
          </h2>
          <p className="mt-3 text-fd-muted-foreground">
            আগে আপনার কাজটা বেছে নিন। শিক্ষক, marketer আর designer-দের গাইড বাংলায় আছে, বাকিগুলো এখনও English-এ।
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            <GuideCard
              href="/bn/for-teachers"
              title="শিক্ষকদের জন্য Claude"
              duration={guideCount(BN_TEACHER_GUIDES)}
              description={BN_TEACHERS_HUB.content.hero.lead}
            />
            <GuideCard
              href="/bn/for-designers"
              title="ডিজাইনারদের জন্য Claude"
              duration={guideCount(BN_DESIGNER_GUIDES)}
              description={BN_DESIGNERS_HUB.content.hero.lead}
            />
            <GuideCard
              href="/bn/for-marketers"
              title="Marketer-দের জন্য Claude"
              duration={guideCount(BN_MARKETER_GUIDES)}
              description={BN_MARKETERS_HUB.content.hero.lead}
            />
            <GuideCard
              href="/bn/docs/comparisons/claude-vs-chatgpt-vs-gemini"
              title="Claude, ChatGPT নাকি Gemini?"
              duration="তুলনা"
              description="কোন কাজে কোনটা, কোনটা ফ্রি, আর Codex ও Antigravity আসলে কী।"
            />
          </ul>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {BN_EN_JOBS.map((job) => (
              <li key={job.href}>
                <Link
                  href={job.href}
                  hrefLang="en"
                  className="flex h-full flex-col rounded-xl border border-fd-border p-4 transition-colors hover:border-[var(--acc)]"
                >
                  <span className="font-medium text-fd-foreground">{job.label}</span>
                  <span className="mt-1 text-sm text-fd-muted-foreground">{job.note} (English)</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 1: What is Claude Code */}
      <section className="border-b border-fd-border px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] border border-fd-border">
              <Terminal className="h-5 w-5 text-fd-foreground" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
              এরপর: Claude Code কী?
            </h2>
          </div>

          <div className="space-y-4 text-fd-muted-foreground leading-relaxed">
            <p>
              <strong className="text-fd-foreground">Claude Code হলো এমন একটা AI, যেটা আপনার কম্পিউটারের folder-এ বসে কাজ করে।</strong>{' '}
              File পড়ে, code লেখে, command চালায়, web-এও খুঁজতে পারে।
              আপনি সাধারণ বাংলা বা ইংরেজিতে বলবেন কী চান, বাকিটা ও করে দেবে।
            </p>
            <p>
              ধরুন, chat app হলো এমন এক বন্ধু, যাকে message দিয়ে পরামর্শ নেন। Claude Code হলো
              পাশের চেয়ারে বসা সহকর্মী, যে আপনার আসল file-গুলোতেই কাজটা করে দেয়।
            </p>
          </div>

          <AppDemo
            folder="my-resume"
            steps={[
              { role: 'user', text: 'আমার resume দিয়ে একটা website বানিয়ে দিন।' },
              {
                role: 'claude',
                text: 'ঠিক আছে, আপনার folder-এর resume পড়ে নিলাম। দুটা file বানিয়েছি:\n\n- `index.html`\n- `styles.css`\n\nWebsite তৈরি হয়ে গেছে। `index.html` খুলে দেখুন। এগুলো আপনার computer-এ আসল file হিসেবে save হয়েছে।',
              },
            ]}
          />

          <div className="mt-8 overflow-hidden rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-fd-border bg-[var(--code)]">
                  <th className="px-4 py-3 text-left font-medium text-fd-foreground"></th>
                  <th className="px-4 py-3 text-left font-medium text-fd-foreground">Chat app</th>
                  <th className="px-4 py-3 text-left font-medium text-fd-foreground">Claude Code</th>
                </tr>
              </thead>
              <tbody className="text-fd-muted-foreground">
                <tr className="border-b border-fd-border">
                  <td className="px-4 py-3 font-medium text-fd-foreground">কোথায় চলে</td>
                  <td className="px-4 py-3">Browser, phone বা desktop app-এ</td>
                  <td className="px-4 py-3">আপনার কম্পিউটারে</td>
                </tr>
                <tr className="border-b border-fd-border">
                  <td className="px-4 py-3 font-medium text-fd-foreground">কী দেখতে পায়</td>
                  <td className="px-4 py-3">যা paste, upload বা connect করেন</td>
                  <td className="px-4 py-3">আপনার পুরো project folder</td>
                </tr>
                <tr className="border-b border-fd-border">
                  <td className="px-4 py-3 font-medium text-fd-foreground">কী করতে পারে</td>
                  <td className="px-4 py-3">উত্তর আর draft দেয়</td>
                  <td className="px-4 py-3">File পড়ে, লেখে, command চালায়</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-fd-foreground">কোন কাজে ভালো</td>
                  <td className="px-4 py-3">প্রশ্ন, লেখালেখি, idea</td>
                  <td className="px-4 py-3">আসল জিনিস বানানো</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2: Installation */}
      <section className="border-b border-fd-border px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] border border-fd-border">
              <Zap className="h-5 w-5 text-fd-foreground" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
              কীভাবে install করবেন
            </h2>
          </div>

          <div className="space-y-4 text-fd-muted-foreground leading-relaxed">
            <p>
              <strong className="text-fd-foreground">যা লাগবে:</strong> একটা কম্পিউটার (Mac বা Windows),
              internet, আর একটা paid Claude account। Terminal বা command লাগবে না।
            </p>
          </div>

          <div className="mt-6 space-y-4">
            <h3 className="text-lead font-semibold text-fd-foreground">ধাপ ১: Claude app download করুন</h3>
            <p className="text-fd-muted-foreground">
              <a
                href="https://claude.ai/download"
                className="underline hover:text-fd-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                claude.ai/download
              </a>{' '}
              এ যান। Mac হলে &ldquo;Download for Mac&rdquo; চাপুন, তারপর .dmg file খুলে Claude-কে Applications folder-এ drag করুন।
              Windows হলে &ldquo;Download for Windows&rdquo; চাপুন, তারপর .exe installer চালিয়ে screen-এর কথামতো এগোন।
            </p>

            <h3 className="text-lead font-semibold text-fd-foreground">ধাপ ২: app খুলে sign in করুন</h3>
            <p className="text-fd-muted-foreground">
              Mac-এ Applications থেকে, Windows-এ Start menu থেকে Claude খুলুন। তারপর আপনার account দিয়ে sign in করুন।
            </p>

            <h3 className="text-lead font-semibold text-fd-foreground">ধাপ ৩: Code tab-এ একটা folder দিন</h3>
            <p className="text-fd-muted-foreground">
              app-এর ভেতরে Code tab খুলুন, আর যে folder-এ কাজ করতে চান সেটা বেছে নিন। তারপর সাধারণ বাংলায় বলুন আপনি কী চান।
            </p>
            <AppDemo
              folder="my-project"
              steps={[
                { role: 'user', text: 'এই folder-এ কী কী আছে, short করে বুঝিয়ে দিন।' },
                {
                  role: 'claude',
                  text: 'আপনার folder-এ তিনটা জিনিস আছে:\n\n- `resume.pdf`: আপনার resume\n- `notes.txt`: কিছু ছোট note\n- `photos`: ১২টা ছবি\n\nএরপর কী করব?',
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Section 3: CLAUDE.md */}
      <section className="border-b border-fd-border px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] border border-fd-border">
              <FileText className="h-5 w-5 text-fd-foreground" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
              CLAUDE.md: যে file-টা আগে বানাবেন
            </h2>
          </div>

          <div className="space-y-4 text-fd-muted-foreground leading-relaxed">
            <p>
              CLAUDE.md একটা সাধারণ text file। এখানে লেখা থাকে Claude Code আপনার project-এ কীভাবে কাজ করবে।
              File-টা না থাকলে Claude আন্দাজ করে। থাকলে জানে project-টা কী, আপনি কী চান,
              আর কোন ভুলগুলো করা যাবে না।
            </p>
            <p>
              <strong className="text-fd-foreground">সবচেয়ে সহজ উপায়:</strong>{' '}
              Claude-কে বলুন আপনার project দেখে একটা CLAUDE.md বানিয়ে দিতে। Claude আপনার project পড়ে নিজেই file-টা তৈরি করে দেবে।
            </p>
          </div>

          <AppDemo
            folder="my-project"
            steps={[
              { role: 'user', text: 'আমার project-এর জন্য একটা CLAUDE.md বানিয়ে দিন।' },
              {
                role: 'claude',
                text: 'আপনার project দেখে নিলাম। এটা Next.js, TypeScript আর Tailwind CSS দিয়ে বানানো। `CLAUDE.md` বানিয়ে দিয়েছি।\n\nএখন থেকে প্রতিটা session-এর শুরুতে Claude এই file পড়ে নেবে।',
              },
            ]}
          />

          <div className="mt-8 rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-6">
            <h3 className="mb-3 text-lead font-semibold text-fd-foreground">
              CLAUDE.md-তে কী থাকে?
            </h3>
            <ul className="space-y-2 text-fd-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--acc)]" />
                <span><strong className="text-fd-foreground">Project-এর তথ্য:</strong> কী বানাচ্ছেন, কোন framework, কোথায় deploy হয়</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--acc)]" />
                <span><strong className="text-fd-foreground">আপনার পছন্দ:</strong> code style, output-এর format, কীভাবে উত্তর চান</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--acc)]" />
                <span><strong className="text-fd-foreground">নিয়ম:</strong> কী করা যাবে না, আর কাজ শেষে কীভাবে test করবে</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--acc)]" />
                <span><strong className="text-fd-foreground">শুরু আর শেষ:</strong> প্রতিটা session-এর শুরুতে আর শেষে কী করবে</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="border-b border-fd-border px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
            বাংলা টিউটোরিয়াল
          </h2>
          <p className="mt-3 text-fd-muted-foreground">
            প্রতিটা টিউটোরিয়াল বাংলায় পড়তে পারবেন। প্রতিটা পেজের উপরে English-এ যাওয়ার switch আছে।{' '}
            <Link href="/bn/tutorials" className="underline hover:text-fd-foreground">
              সব টিউটোরিয়াল এক পেজে দেখুন
            </Link>
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {Object.entries(BN_TUTORIALS).map(([slug, t]) =>
              t ? (
                <GuideCard
                  key={slug}
                  href={`/bn/tutorials/${slug}`}
                  image={cardImage('tutorials', slug)}
                  title={t.content.title}
                  duration={t.content.duration}
                  description={t.content.description}
                />
              ) : null,
            )}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
            শুরুর গাইড
          </h2>
          <p className="mt-3 text-fd-muted-foreground">
            Claude Code কী, কীভাবে install করবেন, CLAUDE.md-তে কী লিখবেন, আর কোন Claude কোন কাজে।
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {sourceBn.getPages().map((page) => (
              <li key={page.url}>
                <Link
                  href={page.url}
                  className="block h-full rounded-xl border border-fd-border p-4 transition-colors hover:border-[var(--acc)]"
                >
                  <span className="font-medium text-fd-foreground">{page.data.title}</span>
                  {page.data.description ? (
                    <span className="mt-1 block text-sm text-fd-muted-foreground line-clamp-2">{page.data.description}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
            Designer-দের জন্য গাইড
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {Object.entries(BN_DESIGNER_GUIDES).map(([slug, g]) =>
              g ? (
                <GuideCard
                  key={slug}
                  href={`/bn/for-designers/${slug}`}
                  image={cardImage('for-designers', slug)}
                  title={g.content.title}
                  duration={g.content.duration}
                  description={g.content.description}
                />
              ) : null,
            )}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
            শিক্ষকদের জন্য গাইড
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {Object.entries(BN_TEACHER_GUIDES).map(([slug, g]) =>
              g ? (
                <GuideCard
                  key={slug}
                  href={`/bn/for-teachers/${slug}`}
                  image={cardImage('for-teachers', slug)}
                  title={g.content.title}
                  duration={g.content.duration}
                  description={g.content.description}
                />
              ) : null,
            )}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
            Marketer-দের জন্য গাইড
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {Object.entries(BN_MARKETER_GUIDES).map(([slug, g]) =>
              g ? (
                <GuideCard
                  key={slug}
                  href={`/bn/for-marketers/${slug}`}
                  image={cardImage('for-marketers', slug)}
                  title={g.content.title}
                  duration={g.content.duration}
                  description={g.content.description}
                />
              ) : null,
            )}
          </ul>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-fd-foreground tracking-[-0.035em]">
            এরপর কী করবেন?
          </h2>
          <p className="mt-3 text-fd-muted-foreground">
            গাইডের কিছু অংশ এখনও English-এ। নিচের যেকোনোটা দিয়ে শুরু করতে পারেন:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href="/guide"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Interactive Guide</p>
                <p className="text-sm text-fd-muted-foreground">ধাপে ধাপে setup (English)</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/tutorials"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Tutorials</p>
                <p className="text-sm text-fd-muted-foreground">সব টিউটোরিয়াল, বাংলায়</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/what-is-claude-code"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Claude Code কী?</p>
                <p className="text-sm text-fd-muted-foreground">পুরো explainer, বাংলায়</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/claude-md"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">CLAUDE.md গাইড</p>
                <p className="text-sm text-fd-muted-foreground">কী লিখবেন, উদাহরণসহ</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/basics-quick-reference"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">গোড়ার আটটা শব্দ</p>
                <p className="text-sm text-fd-muted-foreground">প্রথম এক ঘণ্টায় যা যা সামনে আসবে</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/glossary"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">শব্দকোষ</p>
                <p className="text-sm text-fd-muted-foreground">token, context, MCP, skill: সব শব্দ সহজ বাংলায়</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/prompting"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Prompt কীভাবে লিখবেন</p>
                <p className="text-sm text-fd-muted-foreground">তিনটা নিয়ম, উদাহরণসহ</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/model-selection"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">কোন model ব্যবহার করব?</p>
                <p className="text-sm text-fd-muted-foreground">Opus, Sonnet, Haiku নাকি Fable</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/comparisons/pro-vs-max"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Pro, Max নাকি Ultra</p>
                <p className="text-sm text-fd-muted-foreground">কোন plan কখন নেবেন</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/permissions"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Permission ঠিক করা</p>
                <p className="text-sm text-fd-muted-foreground">বারবার Allow click করা বন্ধ করুন</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/comparisons/vs-chatgpt"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Claude Code নাকি ChatGPT</p>
                <p className="text-sm text-fd-muted-foreground">$20-এর কোন plan নেবেন</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/usage-limits"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Usage limit শেষ হলে</p>
                <p className="text-sm text-fd-muted-foreground">কখন reset হয়, আর কী করবেন</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/plan-mode"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Plan mode</p>
                <p className="text-sm text-fd-muted-foreground">বানানোর আগে plan দেখে নিন</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/troubleshooting"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">সমস্যা আর সমাধান</p>
                <p className="text-sm text-fd-muted-foreground">আপনার error-টা খুঁজে নিন</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/shortcuts"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">সব command-এর cheatsheet</p>
                <p className="text-sm text-fd-muted-foreground">যে দশটা আগে শিখবেন, তারপর বাকি সব</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/context-window"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Context window</p>
                <p className="text-sm text-fd-muted-foreground">/clear নাকি /compact, কখন কোনটা</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/cost-optimization"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">খরচ কমানো</p>
                <p className="text-sm text-fd-muted-foreground">Limit বেশি দিন টেকানোর সাতটা অভ্যাস</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/comparisons/vs-cursor"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Claude Code নাকি Cursor</p>
                <p className="text-sm text-fd-muted-foreground">Cursor এখন Grok Build: দাম আর রায়</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/memory-system"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Memory system</p>
                <p className="text-sm text-fd-muted-foreground">এক session থেকে আরেক session-এ কী মনে থাকে</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/session-lifecycle"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Session: resume, compact, clear</p>
                <p className="text-sm text-fd-muted-foreground">কোন command-এর পর কী টিকে থাকে</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/foundations/prompt-caching"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Prompt caching</p>
                <p className="text-sm text-fd-muted-foreground">কীসে cache ভাঙে, কীসে টেকে</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/comparisons/vs-copilot"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Claude Code নাকি GitHub Copilot</p>
                <p className="text-sm text-fd-muted-foreground">দাম, AI credit আর রায়</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
            <Link
              href="/bn/docs/comparisons/vs-codex"
              className="group flex items-center justify-between rounded-xl border border-fd-border bg-[var(--glass)] backdrop-blur-[16px] backdrop-saturate-[1.2] p-4 transition-colors hover:bg-[var(--code)]"
            >
              <div>
                <p className="font-medium text-fd-foreground">Claude Code নাকি Codex</p>
                <p className="text-sm text-fd-muted-foreground">দাম, model, sandbox আর রায়</p>
              </div>
              <ArrowRight className="h-4 w-4 text-fd-muted-foreground transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 rounded-xl border border-fd-border bg-[var(--code)] p-6 text-center">
            <p className="text-fd-muted-foreground">
              আর কোন পেজ বাংলায় চান?{' '}
              <a
                href="https://github.com/mshadmanrahman/claudecode-guide/issues"
                className="underline hover:text-fd-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub-এ জানান
              </a>।
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
