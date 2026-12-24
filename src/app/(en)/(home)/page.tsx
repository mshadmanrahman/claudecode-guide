import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FieldNotes } from "@/components/home/field-notes";
import { getLatestPosts, SUBSTACK_NAME } from "@/lib/substack";
import { AuthorPhoto } from "@/components/author-photo";
import { SayHiPill } from "@/components/say-hi-pill";
import { KineticText } from "@/components/kinetic-text";
import { ogImage } from "@/lib/og/image";
import { ICONS } from "@/lib/engraving-manifest";
import { AudienceDemoPanel } from "@/components/audience-demo-panel";
import { JobCards } from "@/components/job-cards";
import { topicObjectSrc } from "@/data/card-objects";
import { SOCIAL } from "@/lib/site";
import { X_HANDLE } from "@/lib/site";

const heroTagline = "Claude for the job you already do.";
const heroSupport = "Pick your job, copy a prompt, leave with finished work. No install.";
const trustLine = "Independent, checked against official sources, dated on every page.";
const heroMetaDescription =
  "Pick your job, copy a prompt, leave with finished work. Plain guides to Claude for teachers, marketers, HR, designers, office work and job seekers, plus Claude Code for developers. Independent and checked against official sources.";
const homeOg = ogImage("", heroTagline);

export const metadata: Metadata = {
  title: {
    absolute: "Claude for the Job You Already Do | Claude Code Guide",
  },
  description: heroMetaDescription,
  alternates: {
    canonical: "https://claudecodeguide.dev/",
    languages: {
      "x-default": "https://claudecodeguide.dev/",
      en: "https://claudecodeguide.dev/",
      bn: "https://claudecodeguide.dev/bn",
    },
  },
  openGraph: {
    title: heroTagline,
    description: heroMetaDescription,
    type: "website",
    siteName: "Claude Code Guide",
    url: "https://claudecodeguide.dev",
    images: [homeOg],
  },
  twitter: {
    site: X_HANDLE,
    creator: X_HANDLE,
    card: "summary_large_image",
    title: heroTagline,
    description: heroMetaDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://claudecodeguide.dev/#website",
      url: "https://claudecodeguide.dev",
      name: "Claude Code Guide",
      description: heroMetaDescription,
      publisher: { "@id": "https://claudecodeguide.dev/#organization" },
      author: { "@id": "https://claudecodeguide.dev/about#person" },
    },
    {
      "@type": "Organization",
      "@id": "https://claudecodeguide.dev/#organization",
      name: "Claude Code Guide",
      url: "https://claudecodeguide.dev",
      logo: {
        "@type": "ImageObject",
        url: "https://claudecodeguide.dev/logo.png",
      },
    },
    {
      "@type": "Person",
      "@id": "https://claudecodeguide.dev/about#person",
      name: "Shadman Rahman",
      jobTitle: "Principal Product Manager",
      url: "https://claudecodeguide.dev/about",
    },
  ],
};

const JOURNEY_HREF = "/start";
const ESSAY_HREF = "/blog/claude-code-memory-at-scale-966-files";

interface LinkCard {
  href: string;
  title: string;
  blurb: string;
}

/** Foundation topics, CLAUDE.md first: it is the most-read page on the site. */
const DOCS: ReadonlyArray<LinkCard> = [
  {
    href: "/docs/foundations/claude-md",
    title: "CLAUDE.md",
    blurb: "The five things it needs, a worked example, and the mistakes that make Claude ignore half of it.",
  },
  {
    href: "/docs/foundations/memory-system",
    title: "Memory system",
    blurb: "Claude forgets everything when a session ends. This is how you make it remember.",
  },
  {
    href: "/docs/foundations/context-window",
    title: "Context window",
    blurb: "What fills it, how to read /context, and when /compact is the wrong fix.",
  },
  {
    href: "/docs/foundations/permissions",
    title: "Permissions",
    blurb: "Five minutes of config so you stop clicking Allow on every step.",
  },
  {
    href: "/docs/foundations/installation",
    title: "Installation",
    blurb: "Mac, Windows or Linux, from zero to a first real prompt.",
  },
  {
    href: "/docs/foundations/what-is-claude-code",
    title: "What is Claude Code?",
    blurb: "What it does, what it is good at, and whether it is worth your time.",
  },
];

const PRACTICE: ReadonlyArray<LinkCard> = [
  {
    href: "/tutorials",
    title: "Tutorials",
    blurb: "Step-by-step builds, picked by the job you do. Each one ends with something working.",
  },
  {
    href: "/workflow",
    title: "Claude in your day",
    blurb: "How the setup runs through a real working day, from the morning brief to the last commit.",
  },
  {
    href: "/certification",
    title: "Certification",
    blurb: "The Claude certification exams: what each covers, the cost and how to book.",
  },
];

/** Two pages every new reader should see before their first real task. */
const FIRST_READS: ReadonlyArray<LinkCard & { object: string }> = [
  {
    href: "/tutorials/give-claude-a-whole-task",
    object: "whole-task",
    title: "Give Claude a whole task",
    blurb: "Hand over the goal, the material, the limits and a check. Works in the normal Claude app.",
  },
  {
    href: "/tutorials/what-is-safe-to-paste",
    object: "safe-to-paste",
    title: "What is safe to paste",
    blurb: "What never to paste, what to remove first, and where the privacy settings are.",
  },
];

const JOURNEY_STEPS = [
  { title: "Pick your job", text: "Open the page for the work you do. Most start in the normal Claude app at claude.ai." },
  { title: "Copy a prompt", text: "Start with a prompt that already works, then change it to fit your own task." },
  { title: "Leave with finished work", text: "A lesson plan, a job post, a status report. Check it, fix what is off, and use it." },
] as const;

/** The card's engraved icon, named after the last segment of its link, once rendered. */
function CardIcon({ href, size }: { href: string; size: number }) {
  const name = href.split("/").pop() ?? "";
  const file = ICONS.get(name);
  if (!file) return null;
  return (
    <Image
      src={`/engraving/icons/${file}`}
      alt=""
      width={size}
      height={size}
      className="engr-ink -ml-1 object-contain"
    />
  );
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]";

const h2Class = "m-0 text-headline font-semibold tracking-[-0.035em]";

function SectionHead({ id, title, sub, more }: { id: string; title: string; sub?: string; more?: { href: string; label: string } }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex max-w-full flex-col gap-1.5">
        <h2 id={id} className={h2Class}>
          {title}
        </h2>
        {sub ? <p className="m-0 text-ui leading-normal text-[var(--muted)]">{sub}</p> : null}
      </div>
      {more ? (
        <Link
          href={more.href}
          className={`btn-secondary flex h-11 items-center px-4 text-ui font-medium ${focusRing}`}
        >
          {more.label}
        </Link>
      ) : null}
    </div>
  );
}

export default async function HomePage() {
  const posts = await getLatestPosts(3);
  const latest = posts[0];
  return (
    <div className="overflow-x-clip text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero: the line, then the jobs, all on the first screen */}
      <section
        aria-labelledby="home-title"
        className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 pt-7 md:gap-7 md:px-16 md:pt-12"
      >
        <div className="flex flex-col items-start gap-3 md:gap-4">
          <h1
            id="home-title"
            className="m-0 max-w-[20ch] text-balance text-[clamp(34px,6.4vw,72px)] font-semibold leading-[1.04] tracking-[-0.045em]"
          >
            <KineticText>{heroTagline}</KineticText>
          </h1>
          <p className="hm-rise m-0 max-w-[640px] text-body leading-[1.5] text-[var(--ink)] md:text-lead">{heroSupport}</p>
          <p className="hm-rise [--d:0.2s] m-0 font-mono text-caption leading-normal text-[var(--muted)]">{trustLine}</p>
        </div>
        <JobCards className="hm-rise [--d:0.3s]" />
        <p className="m-0 text-body text-[var(--muted)]">
          Not sure which AI app to use?{" "}
          <Link href="/docs/comparisons/claude-vs-chatgpt-vs-gemini" className="font-medium text-[var(--ink)] underline underline-offset-4">
            Claude vs ChatGPT vs Gemini, in plain words
          </Link>
        </p>
      </section>

      {/* 2. How it works, next to the live demo */}
      <section
        aria-labelledby="home-how"
        className="mx-auto mt-14 grid max-w-[1440px] items-center gap-10 px-4 md:mt-20 md:grid-cols-2 md:gap-12 md:px-16"
      >
        <div className="flex flex-col items-start gap-6">
          <h2 id="home-how" className={h2Class}>
            Three steps, no install
          </h2>
          <ol className="m-0 flex list-none flex-col gap-3 p-0">
            {JOURNEY_STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="mt-1 font-mono text-xs text-[var(--acc)]" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-lead font-semibold leading-snug tracking-[-0.015em]">{step.title}</span>
                  <span className="text-ui leading-normal text-[var(--muted)]">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="flex w-full max-w-[520px] flex-col items-stretch gap-3 sm:flex-row">
            <Link
              href={JOURNEY_HREF}
              className={`btn-primary flex h-12 items-center justify-center px-6 text-ui font-medium ${focusRing}`}
            >
              New to Claude? Start here
            </Link>
            <Link
              href="/tutorials"
              className={`btn-secondary flex h-12 items-center justify-center px-6 text-ui font-medium ${focusRing}`}
            >
              Browse tutorials
            </Link>
          </div>
          <SayHiPill
            href={SOCIAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            hoverText="Let's connect"
            label="Shadman Rahman, principal PM, writes every page. Connect on LinkedIn."
            className={`!w-[272px] ${focusRing}`}
            idleClassName="justify-start gap-3 pl-1.5 pr-4 text-left"
            idle={
              <>
                <AuthorPhoto variant="avatar" size={36} />
                <span className="flex flex-col leading-tight">
                  <span className="text-ui font-medium">Shadman Rahman</span>
                  <span className="text-caption font-normal text-[var(--muted)]">Principal PM, writes every page</span>
                </span>
              </>
            }
          />
          {latest ? (
            <a
              href={latest.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass max-w-[560px] rounded-lg px-4 py-2 text-ui leading-snug transition-colors hover:bg-[var(--glass2)] ${focusRing}`}
            >
              <span className="text-[var(--muted)]">New on {SUBSTACK_NAME}: </span>
              <span className="font-medium underline underline-offset-4">{latest.title}</span>
            </a>
          ) : null}
        </div>

        <AudienceDemoPanel
          audience="home"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-[660px] rounded-3xl border border-[var(--line)] md:h-[540px]"
        />
      </section>

      {/* 2b. Read these first */}
      <section
        aria-labelledby="home-first"
        className="mx-auto mt-16 flex max-w-[1440px] flex-col gap-[22px] px-4 md:mt-[88px] md:px-16"
      >
        <SectionHead id="home-first" title="Before your first real task" sub="Two short pages that save you trouble later." />
        <div className="grid gap-3.5 md:grid-cols-2">
          {FIRST_READS.map((item) => {
            const src = topicObjectSrc(item.object);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`glass hm-card flex flex-col gap-2.5 rounded-xl p-6 ${focusRing}`}
              >
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt=""
                    aria-hidden="true"
                    width={72}
                    height={72}
                    loading="lazy"
                    decoding="async"
                    className="ccg-card-object ccg-card-object--topic"
                  />
                ) : null}
                <span className="text-title font-semibold leading-[1.15] tracking-[-0.02em]">{item.title}</span>
                <span className="text-ui leading-normal text-[var(--muted)]">{item.blurb}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Docs entry */}
      <section
        aria-labelledby="home-docs"
        className="mx-auto mt-16 flex max-w-[1440px] flex-col gap-[22px] px-4 md:mt-[88px] md:px-16"
      >
        <SectionHead
          id="home-docs"
          title="Using Claude Code? Start with the foundations"
          sub="For developers and anyone who works in Claude Code. CLAUDE.md is the page most read."
          more={{ href: "/docs", label: "All docs" }}
        />
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {DOCS.map((doc) => (
            <Link
              key={doc.href}
              href={doc.href}
              className={`glass hm-card flex min-h-[150px] flex-col gap-2.5 rounded-xl p-6 ${focusRing}`}
            >
              <CardIcon href={doc.href} size={56} />
              <span className="text-title font-semibold leading-[1.15] tracking-[-0.02em]">{doc.title}</span>
              <span className="text-ui leading-normal text-[var(--muted)]">{doc.blurb}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Tutorials and workflows */}
      <section
        aria-labelledby="home-practice"
        className="mx-auto mt-16 flex max-w-[1440px] flex-col gap-[22px] px-4 md:px-16"
      >
        <SectionHead id="home-practice" title="Then learn it by doing" />
        <div className="grid gap-3.5 md:grid-cols-3">
          {PRACTICE.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`glass hm-card flex flex-col gap-2.5 rounded-xl p-6 md:p-8 ${focusRing}`}
            >
              <CardIcon href={item.href} size={72} />
              <span className="text-2xl font-semibold leading-[1.15] tracking-[-0.02em]">{item.title}</span>
              <span className="text-ui leading-normal text-[var(--muted)]">{item.blurb}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Essay as proof */}
      <section className="mx-auto mt-16 max-w-[1440px] px-4 md:px-16">
        <Link
          href={ESSAY_HREF}
          className={`glass hm-card flex flex-col overflow-hidden rounded-xl md:flex-row ${focusRing}`}
        >
          <span className="relative block aspect-[16/9] w-full md:aspect-auto md:min-h-[320px] md:w-1/2">
            <Image
              src="/blog-hero-claude-code-memory-at-scale-966-files.png"
              alt=""
              fill
              sizes="(min-width: 1440px) 656px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_40%] md:object-[35%_55%]"
            />
          </span>
          <span className="flex flex-col items-start gap-2.5 px-6 py-8 md:w-1/2 md:justify-center md:px-9">
            <h2 className="m-0 text-headline font-semibold leading-tight tracking-[-0.03em]">
              966 memory files later, here is what stuck.
            </h2>
            <p className="m-0 max-w-[560px] text-ui leading-normal text-[var(--muted)]">
              The long read on running Claude Code with a memory that size: what held up, and what I threw away.
            </p>
            <span className="mt-3.5 flex h-12 items-center rounded-lg border border-[var(--line)] px-5 text-ui font-medium">
              Read the essay
            </span>
          </span>
        </Link>
      </section>

      {/* 7. Substack */}
      <FieldNotes posts={posts} />

      {/* 8. Author bio */}

      <section aria-labelledby="home-author" className="mx-auto mb-20 mt-16 max-w-[1440px] px-4 md:px-16">
        <div className="glass flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:items-center md:gap-10 md:p-9">
          <AuthorPhoto variant="portrait" size={220} className="h-auto w-full max-w-[220px] shrink-0" />
          <div className="flex flex-col gap-3">
            <h2 id="home-author" className="m-0 text-headline font-semibold tracking-[-0.03em]">
              Who writes this
            </h2>
            <p className="m-0 max-w-[620px] text-body leading-[1.6] text-[var(--ink)]">
              I&apos;m Shadman Rahman, a principal product manager. I lead product for student experience and search
              at Keystone Education Group, and I trained as a designer before moving into product. I started this guide
              because I kept explaining the same Claude Code setup to colleagues, most of whom don&apos;t write code.
            </p>
            <Link
              href="/about"
              className={`self-start rounded-sm text-ui font-medium text-[var(--acc)] underline underline-offset-4 ${focusRing}`}
            >
              More about me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
