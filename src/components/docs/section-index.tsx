import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { DocPageInfo } from '@/lib/docs-navigation';
import { FOOTER_ART } from '@/lib/footer-art-manifest';
import type { FooterScene } from '@/lib/footer-scenes';

interface SectionIndexProps {
  sections: { name: string; pages: DocPageInfo[] }[];
}

/** Each section opens on the landscape that also closes its pages (see footer-art.tsx). */
const SCENES: Record<string, FooterScene> = {
  Foundations: 'cairn',
  Frameworks: 'bridge',
  Patterns: 'terraces',
  Workflows: 'switchbacks',
  Recipes: 'switchbacks',
  Templates: 'hut',
  Comparisons: 'fork',
  Tests: 'standingstones',
};

const DESCRIPTIONS: Record<string, string> = {
  Foundations: "The vocabulary, mental models, and comparisons you need before anything else makes sense.",
  Frameworks:  "Structured operating systems for working with Claude Code consistently, every session.",
  Patterns:    "Advanced techniques: hooks, skills, agents, and thinking modes that multiply your output.",
  Workflows:   "Step-by-step playbooks for developers, PMs, and designers. Real tasks, real outputs.",
  Templates:   "Drop-in CLAUDE.md starters for any project type, ready to customize and commit.",
  Comparisons: "How Claude Code stacks up against every major AI coding tool, side by side.",
  Tests:       "Measured results with the script and the raw data: token overhead, and four models on easy and hard office jobs.",
};

const FEATURED_COUNT: Record<string, number> = {
  Foundations: 5,
  Frameworks:  4,
  Patterns:    4,
  Workflows:   4,
  Templates:   4,
  Comparisons: 4,
};

const NUMBER_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

export function SectionIndex({ sections }: SectionIndexProps) {
  const count = NUMBER_WORDS[sections.length] ?? String(sections.length);
  return (
    <div className="di mx-auto w-full min-w-0 max-w-[1100px] px-4 pb-16 max-md:col-span-full sm:px-8">
      <header className="flex flex-col gap-4 pb-10 pt-10 sm:pt-14">
        <h1 className="m-0 max-w-[16ch] text-balance text-display-article font-semibold leading-[1.04] tracking-[-0.04em] text-fd-foreground">
          A guide for every kind of builder.
        </h1>
        <p className="m-0 max-w-[52ch] text-lead leading-[1.5] text-fd-muted-foreground">
          {count} sections. One mental model. Start wherever it makes sense for you.
        </p>
      </header>

      {sections.map((section, i) => {
        const description = DESCRIPTIONS[section.name];
        const featuredCount = FEATURED_COUNT[section.name] ?? 4;
        const featured = section.pages.slice(0, featuredCount);
        const remaining = section.pages.length - featured.length;
        const firstPage = section.pages[0];
        const slug = section.name.toLowerCase();
        const scene = SCENES[section.name];
        const art = scene ? FOOTER_ART[scene] : undefined;

        return (
          <section key={section.name} aria-labelledby={`section-${slug}`} className="di-sec">
            <div className="di-head">
              {art ? (
                <div className="di-plate" aria-hidden="true">
                  <Image
                    src={art}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 420px, 100vw"
                    quality={80}
                    priority={i === 0}
                    className="engr-ink object-cover"
                  />
                </div>
              ) : null}
              <span className="font-mono text-xs text-[var(--acc)]">
                {String(i + 1).padStart(2, '0')} / {slug}
              </span>
              <h2 id={`section-${slug}`} className="m-0 text-headline font-semibold leading-[1.1] tracking-[-0.035em] text-fd-foreground">
                {section.name}
              </h2>
              {description ? <p className="m-0 max-w-[44ch] text-ui leading-normal text-fd-muted-foreground">{description}</p> : null}
            </div>

            <ul className="ruled m-0 list-none self-start p-0">
              {featured.map((page) => (
                <li key={page.slug}>
                  <Link href={page.url} className="ruled-row di-row">
                    <span className="min-w-0 text-body font-medium leading-snug tracking-[-0.01em]">{page.title}</span>
                    <ArrowRight className="ruled-arrow h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
              {remaining > 0 && firstPage ? (
                <li>
                  <Link href={firstPage.url} className="ruled-row di-row di-row--more">
                    <span className="font-mono text-xs">
                      {remaining} more {remaining === 1 ? 'page' : 'pages'} in this section
                    </span>
                    <ArrowRight className="ruled-arrow h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ) : null}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
