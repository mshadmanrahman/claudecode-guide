import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreadcrumbSchema } from '@/components/breadcrumb-schema';
import { FaqSchema } from '@/components/faq-schema';
import { GuideHeader } from '@/components/guide/guide-header';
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

      <section className="px-4 pt-10 pb-2 sm:px-6 sm:pt-14">
        <div className={`mx-auto ${width}`}>
          <GuideHeader
            hub={{ label: 'Free tools', href: '/tools' }}
            meta="free / no sign-up / runs in your browser"
            title={title}
            lead={lead}
            pages={TOOLS.map((t) => ({ slug: `tools/${t.slug}`, url: toolHref(t.slug), title: t.name }))}
            current={`tools/${slug}`}
          />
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
          <ul className="ruled mt-4 list-none p-0">
            {TOOLS.filter((t) => t.slug !== slug).map((t) => (
              <li key={t.slug}>
                <Link href={toolHref(t.slug)} className="ruled-row guide-row">
                  <span className="min-w-0">
                    <span className="block font-semibold text-[var(--ink)]">{t.name}</span>
                    <span className="mt-1 block text-[15px] text-[var(--muted)]">{t.blurb}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="ruled-arrow h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
