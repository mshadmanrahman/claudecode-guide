'use client';

import { useInView } from '@/hooks/use-in-view';
import { MARKETERS_HUB, type MarketersHubCopy } from '@/lib/hubs/marketers';

interface MarketerGettingStartedProps {
  copy?: MarketersHubCopy['gettingStarted'];
}

export function MarketerGettingStarted({ copy = MARKETERS_HUB.gettingStarted }: MarketerGettingStartedProps) {
  const [ref, inView] = useInView(0.1);

  return (
    <section className="px-4 py-12 sm:px-6" ref={ref}>
      <div className="glass mx-auto max-w-5xl rounded-2xl px-6 py-16 sm:px-10">
        <div
          className={`mb-16 transition-all motion-reduce:transition-none duration-500 ${
            inView ? 'animate-slide-up-fade' : 'opacity-0'
          }`}
        >
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-fd-foreground sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mt-4 max-w-lg text-fd-muted-foreground">
            {copy.lead}
          </p>
        </div>

        <div
          className={`grid gap-8 sm:grid-cols-2 transition-all motion-reduce:transition-none duration-500 delay-100 ${
            inView ? 'animate-slide-up-fade' : 'opacity-0'
          }`}
        >
          {/* What you need */}
          <div>
            <p className="mb-5 text-xs font-semibold text-[var(--muted)]">
              {copy.needHeading}
            </p>
            <ul className="space-y-3">
              {copy.need.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-fd-border bg-[var(--glass2)] font-mono text-xs text-fd-muted-foreground">
                    {i + 1}
                  </span>
                  <span className="text-sm text-fd-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* The basic workflow */}
          <div className="glass rounded-xl p-6">
            <p className="mb-5 text-xs font-semibold text-[var(--muted)]">
              {copy.howHeading}
            </p>
            <ol className="space-y-4">
              {copy.how.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[var(--muted)] mt-0.5 w-5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-fd-foreground leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-xs text-fd-muted-foreground leading-relaxed border-t border-fd-border pt-4">
              {copy.tierNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
