'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, PenLine, Megaphone, BarChart2 } from 'lucide-react';
import { useInView } from '@/hooks/use-in-view';
import { trackEvent } from '@/lib/analytics';
import { MARKETER_GUIDES, type MarketerGuide } from '@/lib/marketer-guides';
import { MARKETERS_HUB, type MarketersHubCopy } from '@/lib/hubs/marketers';
import { localePrefix, type Locale } from '@/lib/i18n/locale';

type Journey = 'content' | 'campaigns' | 'strategy';

/** The fields a card needs, so a page can pass translated guides. */
export type MarketerCardGuide = Pick<MarketerGuide, 'slug' | 'title' | 'description' | 'duration' | 'difficulty'>;

const JOURNEY_ICONS: Record<Journey, React.ReactNode> = {
  content: <PenLine className="h-4 w-4" aria-hidden="true" />,
  campaigns: <Megaphone className="h-4 w-4" aria-hidden="true" />,
  strategy: <BarChart2 className="h-4 w-4" aria-hidden="true" />,
};

const JOURNEY_GUIDES: Record<Journey, string[]> = {
  content: [
    'give-claude-your-brand-voice',
    'write-social-media-posts-with-claude',
    'write-blog-posts-with-claude',
    'repurpose-content-with-claude',
  ],
  campaigns: ['write-email-campaigns-with-claude', 'write-ad-copy-with-claude'],
  strategy: ['do-market-research-with-claude', 'give-claude-your-brand-voice'],
};

interface MarketerGuideCardsProps {
  locale?: Locale;
  copy?: MarketersHubCopy['cards'];
  guides?: Record<string, MarketerCardGuide>;
}

const TAB_ACTIVE_BORDER: Record<Journey, string> = {
  content: 'border-[var(--acc)]',
  campaigns: 'border-[var(--line)]',
  strategy: 'border-[var(--acc)]',
};

const ENV_BADGE_STYLES: Record<Journey, string> = {
  content: 'bg-[var(--chip)] text-[var(--acc)]  ',
  campaigns: 'bg-[var(--code)] text-red-700 dark:text-red-300  ',
  strategy: 'bg-[var(--chip)] text-[var(--acc)]  ',
};

function DifficultyBadge({ level, label }: { level: 'beginner' | 'intermediate'; label: string }) {
  const styles =
    level === 'beginner'
      ? 'bg-[var(--chip)] text-[var(--acc)] '
      : 'bg-[var(--chip)] text-[var(--acc)] ';
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${styles}`}>{label}</span>
  );
}

export function MarketerGuideCards({ locale = 'en', copy = MARKETERS_HUB.cards, guides = MARKETER_GUIDES }: MarketerGuideCardsProps) {
  const [ref, inView] = useInView(0.05);
  const [journey, setJourney] = useState<Journey>('content');
  const prefix = localePrefix(locale);

  const activeJourney = copy.journeys.find((j) => j.id === journey) ?? copy.journeys[0];
  const clusters = [{ cluster: activeJourney.cluster, guideKeys: JOURNEY_GUIDES[journey] }];
  const journeyGuideCount = JOURNEY_GUIDES[journey].length;
  let guideIndex = 0;

  return (
    <section id="guides" className="py-28" ref={ref}>
      <div className="mx-auto max-w-5xl px-6">
        <div
          className={`mb-12 transition-all motion-reduce:transition-none duration-500 ${inView ? 'animate-slide-up-fade' : 'opacity-0'}`}
        >
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-fd-foreground sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mt-4 max-w-lg text-fd-muted-foreground">
            {copy.introBefore}{' '}
            <span className="font-medium text-fd-foreground">{copy.introCount.replace('{n}', String(journeyGuideCount))}</span>{' '}
            {copy.introAfter}
          </p>
        </div>

        {/* Journey tabs */}
        <div
          className={`mb-8 transition-all motion-reduce:transition-none duration-500 delay-100 ${inView ? 'animate-slide-up-fade' : 'opacity-0'}`}
        >
          <div className="flex flex-wrap gap-1 border-b border-fd-border">
            {copy.journeys.map((j) => (
              <button
                key={j.id}
                onClick={() => {
                  setJourney(j.id as Journey);
                  trackEvent('marketer_journey_tab_click', {
                    journey: j.id,
                    section: 'for-marketers',
                  });
                }}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 -mb-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] ${
                  journey === j.id
                    ? `${TAB_ACTIVE_BORDER[j.id as Journey]} text-fd-foreground`
                    : 'border-transparent text-fd-muted-foreground hover:text-fd-foreground'
                }`}
              >
                {JOURNEY_ICONS[j.id as Journey]}
                {j.label}
              </button>
            ))}
          </div>
        </div>

        {/* Journey context */}
        <div
          className={`mb-10 glass rounded-xl p-5 transition-all motion-reduce:transition-none duration-300 ${inView ? 'animate-slide-up-fade' : 'opacity-0'}`}
        >
          <div className="flex items-start gap-4">
            <span
              className={`mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${ENV_BADGE_STYLES[journey]}`}
            >
              {JOURNEY_ICONS[journey]}
              {activeJourney.tagline}
            </span>
            <div>
              <p className="text-sm font-medium text-fd-foreground">{activeJourney.label}</p>
              <p className="mt-1 text-sm text-fd-muted-foreground">{activeJourney.note}</p>
            </div>
          </div>
        </div>

        {/* Guide clusters */}
        <div className="space-y-12">
          {clusters.map((cluster, ci) => {
            const clusterGuides = cluster.guideKeys
              .map((key) => guides[key])
              .filter(Boolean);

            return (
              <div key={cluster.cluster}>
                <p className="mb-4 text-xs font-semibold text-[var(--muted)]">
                  {cluster.cluster}
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {clusterGuides.map((guide) => {
                    guideIndex++;
                    const num = guideIndex;
                    return (
                      <Link
                        key={guide.slug}
                        href={`${prefix}/for-marketers/${guide.slug}`}
                        onClick={() =>
                          trackEvent('marketer_guide_card_click', {
                            guide_slug: guide.slug,
                            guide_title: guide.title,
                            cluster: cluster.cluster,
                            journey,
                            position: num,
                            section: 'for-marketers',
                          })
                        }
                        className={`group flex flex-col glass rounded-xl p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] transition-all motion-reduce:transition-none hover:border-fd-muted-foreground/30  duration-500 ${
                          inView ? 'animate-slide-up-fade' : 'opacity-0'
                        }`}
                        style={{ animationDelay: `${(ci * 3 + (num % 3)) * 80 + 100}ms` }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <span className="font-mono text-2xl font-light text-[var(--muted)]">
                            {String(num).padStart(2, '0')}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="flex items-center gap-1 text-xs text-fd-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {guide.duration}
                            </span>
                            <DifficultyBadge level={guide.difficulty} label={copy.difficulty[guide.difficulty]} />
                          </div>
                        </div>
                        <h3 className="mb-2 font-display text-base font-semibold text-fd-foreground leading-snug group-hover:text-fd-primary transition-colors">
                          {guide.title}
                        </h3>
                        <p className="text-sm text-fd-muted-foreground leading-relaxed flex-1">
                          {guide.description}
                        </p>
                        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-fd-foreground opacity-0 transition-opacity motion-reduce:transition-none group-hover:opacity-100">
                          {copy.open} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
