import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreadcrumbSchema, CollectionSchema } from '@/components/breadcrumb-schema';
import { KineticText } from '@/components/kinetic-text';
import { ogImage } from '@/lib/og/image';
import { TOOLS, toolHref } from '@/lib/tools';

const description =
  'Free Claude Code tools that run in your browser: look up any error message, build a CLAUDE.md for your job, and see how many tokens your setup uses. No sign-up.';

export const metadata: Metadata = {
  title: { absolute: 'Free Claude Code Tools: Error Lookup, CLAUDE.md Generator, Calculator' },
  description,
  alternates: { canonical: 'https://claudecodeguide.dev/tools' },
  openGraph: { images: [ogImage('tools', 'Free Claude Code tools')] },
};

export default function ToolsPage() {
  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'Free tools', path: '/tools' }]} />
      <CollectionSchema
        name="Free Claude Code tools"
        description={description}
        path="/tools"
        items={TOOLS.map((t) => ({ name: t.name, path: toolHref(t.slug) }))}
      />
      <section className="px-4 pt-12 pb-6 sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-display-article leading-[1.08] font-semibold tracking-[-0.035em] text-fd-foreground">
            <KineticText>Free Claude Code tools</KineticText>
          </h1>
          <p className="hm-rise mt-4 text-lead leading-relaxed text-fd-muted-foreground">
            Three small tools for the moments Claude Code gets confusing. Each one runs in your browser, needs no
            account and sends nothing you type to a server.
          </p>
        </div>
      </section>

      <section className="px-4 pt-4 pb-20 sm:px-6">
        <ul className="mx-auto grid max-w-3xl gap-4">
          {TOOLS.map((t) => (
            <li key={t.slug}>
              <Link
                href={toolHref(t.slug)}
                className="glass group block rounded-xl p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:p-8"
              >
                <h2 className="flex items-center gap-2 text-title font-semibold tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--acc)]">
                  {t.name}
                  <ArrowRight aria-hidden="true" className="h-5 w-5" />
                </h2>
                <p className="mt-2 text-[var(--ink)]">{t.blurb}</p>
                <p className="mt-1.5 text-[15px] text-[var(--muted)]">You leave with: {t.outcome}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
