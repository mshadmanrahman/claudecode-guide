'use client';

import { SafeToPasteNote } from "@/components/safe-to-paste-note";
import Link from 'next/link';
import { PenLine, Megaphone, BarChart2, type LucideIcon } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

import { AudienceDemoPanel } from '@/components/audience-demo-panel';
import { KineticText } from '@/components/kinetic-text';
import { LanguageSwitch } from '@/components/language-switch';
import { MARKETERS_HUB, type MarketersHubCopy } from '@/lib/hubs/marketers';
import { localePrefix, type Locale } from '@/lib/i18n/locale';

const JOURNEY_ICONS: Record<string, LucideIcon> = {
  content: PenLine,
  campaigns: Megaphone,
  strategy: BarChart2,
};

interface MarketerHeroProps {
  locale?: Locale;
  copy?: MarketersHubCopy;
}

export function MarketerHero({ locale = 'en', copy = MARKETERS_HUB }: MarketerHeroProps) {
  const hero = copy.hero;
  const prefix = localePrefix(locale);
  return (
    <section className="mx-auto max-w-5xl px-6 pt-32 pb-20">
      <LanguageSwitch
        locale={locale}
        href={locale === 'en' ? '/bn/for-marketers' : '/for-marketers'}
        className="mb-8"
      />

      <h1 className="font-display text-5xl font-semibold tracking-[-0.035em] text-fd-foreground sm:text-6xl lg:text-[5.5rem] leading-[1.05]">
        <KineticText>{hero.headline[0]}<br />
        {hero.headline[1]}<br />
        <span className="text-[var(--muted)]">{hero.headlineMuted}</span></KineticText>
      </h1>

      <p className="hm-rise mt-8 max-w-lg text-lg text-fd-muted-foreground leading-relaxed">
        {hero.lead}
      </p>
      {locale === 'en' ? (
        <SafeToPasteNote className="mt-4" />
      ) : (
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-fd-muted-foreground">
          Client বা company-র কোনো file paste করার আগে পড়ে নিন:{' '}
          <Link
            href="/bn/tutorials/what-is-safe-to-paste"
            className="font-medium text-fd-foreground underline underline-offset-4 hover:text-[var(--acc)]"
          >
            Claude-এ কী paste করা safe
          </Link>
          ।
        </p>
      )}

      <AudienceDemoPanel
        audience="marketers"
        copy={locale === 'en' ? undefined : copy.demo}
        className="hm-rise mt-12 h-[660px] rounded-3xl border border-[var(--line)] md:h-[460px]"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {hero.journeys.map((j) => {
          const Icon = JOURNEY_ICONS[j.id] ?? PenLine;
          return (
            <div key={j.id} className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-1.5">
                <Icon className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                <span className="text-sm font-semibold text-fd-foreground">{j.label}</span>
              </div>
              <p className="text-xs font-medium text-fd-foreground mb-1">{j.tagline}</p>
              <p className="text-xs leading-relaxed text-fd-muted-foreground">{j.note}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link
          href={`${prefix}/for-marketers/give-claude-your-brand-voice`}
          onClick={() =>
            trackEvent('marketer_hero_cta_click', { cta: 'start_guide_1', section: 'for-marketers' })
          }
          className="btn-primary inline-flex h-12 items-center justify-center px-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          {hero.ctaPrimary}
        </Link>
        <Link
          href="#guides"
          onClick={() =>
            trackEvent('marketer_hero_cta_click', { cta: 'browse_guides', section: 'for-marketers' })
          }
          className="btn-secondary inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          {hero.ctaSecondary}
        </Link>
      </div>
    </section>
  );
}
