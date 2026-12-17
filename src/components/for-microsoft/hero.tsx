'use client';

import { SafeToPasteNote } from "@/components/safe-to-paste-note";
import Link from 'next/link';
import { FileText, BarChart2, Monitor } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

import { AudienceDemoPanel } from '@/components/audience-demo-panel';
import { KineticText } from '@/components/kinetic-text';
const JOURNEYS = [
  {
    id: 'word',
    label: 'Microsoft Word',
    icon: FileText,
    tagline: 'Draft and edit documents',
    note: 'Give Claude a brief, get a first draft. Paste existing text, get it improved.',
  },
  {
    id: 'excel',
    label: 'Microsoft Excel',
    icon: BarChart2,
    tagline: 'Formulas and data analysis',
    note: 'Describe what you want to calculate. Claude writes the formula. Works every time.',
  },
  {
    id: 'powerpoint',
    label: 'Microsoft PowerPoint',
    icon: Monitor,
    tagline: 'Presentations and slides',
    note: "Outline decks, write talking points, sharpen slides that aren't clicking.",
  },
];

export function MicrosoftHero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-32 pb-20">
      <h1 className="font-display text-[clamp(38px,9vw,48px)] font-semibold tracking-[-0.035em] text-fd-foreground sm:text-6xl lg:text-[5.5rem] leading-[1.05]">
        <KineticText>Claude in Word, Excel,<br />
        <span className="text-[var(--muted)]">PowerPoint and Outlook.</span><br />
        Here&apos;s the workflow.</KineticText>
      </h1>

      <p className="hm-rise mt-6 max-w-lg text-sm font-medium text-fd-muted-foreground">
        Add-in on a paid plan, or copy and paste on Free.
      </p>

      <p className="mt-4 max-w-lg text-lg text-fd-muted-foreground leading-relaxed">
        Yes, Claude works with Office. Claude for Word, Excel, PowerPoint and Outlook are generally
        available on all paid plans (checked December 2026). On the Free plan, copy your text into
        claude.ai and paste the answer back. These guides cover both.
      </p>
      <SafeToPasteNote className="mt-4" />

      <AudienceDemoPanel
        audience="microsoft"
        className="hm-rise mt-12 h-[660px] rounded-3xl border border-[var(--line)] md:h-[460px]"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {JOURNEYS.map((j) => {
          const Icon = j.icon;
          return (
            <div key={j.id} className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-1.5">
                <Icon className="h-4 w-4 text-fd-foreground/70" />
                <span className="text-sm font-semibold text-fd-foreground">{j.label}</span>
              </div>
              <p className="text-xs font-medium text-fd-foreground mb-1">{j.tagline}</p>
              <p className="text-xs leading-relaxed text-[var(--muted)]">{j.note}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Link
          href="/for-microsoft/write-faster-in-word-with-claude"
          onClick={() =>
            trackEvent('microsoft_hero_cta_click', {
              cta: 'start_with_word',
              section: 'for-microsoft',
            })
          }
          className="btn-primary inline-flex h-12 items-center justify-center px-6 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          Start with Word
        </Link>
        <Link
          href="#guides"
          onClick={() =>
            trackEvent('microsoft_hero_cta_click', {
              cta: 'browse_guides',
              section: 'for-microsoft',
            })
          }
          className="btn-secondary inline-flex h-12 items-center justify-center gap-2 px-6 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          Browse all guides
        </Link>
      </div>
    </section>
  );
}
