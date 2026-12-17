'use client';

import { SafeToPasteNote } from "@/components/safe-to-paste-note";
import Link from 'next/link';
import { PenLine, Megaphone, BarChart2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

import { AudienceDemoPanel } from '@/components/audience-demo-panel';
import { KineticText } from '@/components/kinetic-text';
const JOURNEYS = [
  {
    id: 'content',
    label: 'Content & copy',
    icon: PenLine,
    tagline: 'From brief to draft',
    note: 'Blog posts, social media, emails, and ad copy. Brief Claude properly and get a first draft worth editing.',
  },
  {
    id: 'campaigns',
    label: 'Campaigns',
    icon: Megaphone,
    tagline: 'Launch to results',
    note: 'Campaign copy, email sequences, ad variations, and landing page headlines for any campaign.',
  },
  {
    id: 'strategy',
    label: 'Research & strategy',
    icon: BarChart2,
    tagline: 'Before you write',
    note: 'Competitive analysis, customer persona research, and positioning angles.',
  },
];

export function MarketerHero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-32 pb-20">

      <h1 className="font-display text-5xl font-semibold tracking-[-0.035em] text-fd-foreground sm:text-6xl lg:text-[5.5rem] leading-[1.05]">
        <KineticText>You have more to write<br />
        than hours to write it.<br />
        <span className="text-[var(--muted)]">Claude doesn&apos;t replace your thinking. It removes the blank page.</span></KineticText>
      </h1>

      <p className="hm-rise mt-8 max-w-lg text-lg text-fd-muted-foreground leading-relaxed">
        Yes, Claude can draft social posts, blogs, email campaigns and ad copy in your brand voice. Open claude.ai, paste five of your own posts and a prompt from a guide below, then edit what comes back. It works on the Free plan with nothing to install; you keep the strategy and the final call.
      </p>
      <SafeToPasteNote className="mt-4" />

      <AudienceDemoPanel
        audience="marketers"
        className="hm-rise mt-12 h-[660px] rounded-3xl border border-[var(--line)] md:h-[460px]"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {JOURNEYS.map((j) => {
          const Icon = j.icon;
          return (
            <div key={j.id} className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-1.5">
                <Icon className="h-4 w-4 text-[var(--muted)]" />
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
          href="/for-marketers/give-claude-your-brand-voice"
          onClick={() =>
            trackEvent('marketer_hero_cta_click', { cta: 'start_guide_1', section: 'for-marketers' })
          }
          className="btn-primary inline-flex h-12 items-center justify-center px-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          Start with brand voice
        </Link>
        <Link
          href="#guides"
          onClick={() =>
            trackEvent('marketer_hero_cta_click', { cta: 'browse_guides', section: 'for-marketers' })
          }
          className="btn-secondary inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          Browse all guides
        </Link>
      </div>
    </section>
  );
}
