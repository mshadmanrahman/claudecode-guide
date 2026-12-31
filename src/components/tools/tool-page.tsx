import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreadcrumbSchema } from '@/components/breadcrumb-schema';
import { FaqSchema } from '@/components/faq-schema';
import { KineticText } from '@/components/kinetic-text';
import { TOOLS, toolHref } from '@/lib/tools';

const SITE = 'https://claudecodeguide.dev';

export interface ToolFaq {
  question: string;
  answer: string;
}

interface ToolPageProps {
  slug: string;
  title: string;
  lead: string;
  /** The interactive part. */
  children: ReactNode;
  /** Sections under the tool: how it works, sources. */
  notes: ReactNode;
  faq: ToolFaq[];
  wide?: boolean;
}

/** Shared frame for every page under /tools: heading, the tool, notes, questions, other tools. */
export function ToolPage({ slug, title, lead, children, notes, faq, wide = false }: ToolPageProps) {
  const tool = TOOLS.find((t) => t.slug === slug);
  const width = wide ? 'max-w-6xl' : 'max-w-3xl';
  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool?.name ?? title,
    url: `${SITE}${toolHref(slug)}`,
    description: lead,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Person', name: 'Shadman Rahman', url: `${SITE}/about` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <BreadcrumbSchema
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Free tools', path: '/tools' },
          { name: tool?.name ?? title, path: toolHref(slug) },
        ]}
      />
      <FaqSchema items={faq} />

      <section className="px-4 pt-12 pb-6 sm:px-6 sm:pt-20">
        <div className={`mx-auto ${width}`}>
          <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted)]">
            <Link href="/tools" className="underline underline-offset-4 hover:text-[var(--acc)]">
              Free tools
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{tool?.name ?? title}</span>
          </nav>
          <h1 className="mt-4 max-w-3xl font-display text-display-article leading-[1.08] font-semibold tracking-[-0.035em] text-fd-foreground">
            <KineticText>{title}</KineticText>
          </h1>
          <p className="hm-rise mt-4 max-w-2xl text-lead leading-relaxed text-fd-muted-foreground">{lead}</p>
          <p className="mt-3 text-sm text-[var(--muted)]">Free. No sign-up. Runs in your browser.</p>
        </div>
      </section>

      <section className="px-4 py-6 sm:px-6">
        <div className={`mx-auto ${width}`}>{children}</div>
      </section>

      <section className="px-4 py-10 sm:px-6">
        <div className="tool-notes mx-auto max-w-3xl space-y-4 leading-relaxed text-[var(--ink)] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:text-title [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_li]:mt-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
          {notes}
          <h2>Questions</h2>
          <dl className="space-y-5">
            {faq.map(({ question, answer }) => (
              <div key={question}>
                <dt className="font-semibold">{question}</dt>
                <dd className="mt-1 text-[var(--muted)]">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-4 pt-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-title font-semibold tracking-[-0.02em] text-[var(--ink)]">More free tools</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {TOOLS.filter((t) => t.slug !== slug).map((t) => (
              <li key={t.slug}>
                <Link
                  href={toolHref(t.slug)}
                  className="glass group flex h-full flex-col rounded-xl p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
                >
                  <span className="flex items-center gap-2 font-semibold text-[var(--ink)] group-hover:text-[var(--acc)]">
                    {t.name}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="mt-1.5 text-[15px] text-[var(--muted)]">{t.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
