import type { ReactNode } from 'react';
import { ArticleHeader } from '@/components/docs/article-header';
import { SectionRuler, type RulerPage } from '@/components/docs/section-ruler';

interface GuideHeaderProps {
  locale?: 'en' | 'bn';
  /** The hub this page belongs to, e.g. "All designer guides" at /for-designers. */
  hub: { label: string; href: string };
  /** Pill after the crumbs, e.g. "25 min / intermediate". */
  meta?: ReactNode;
  title: string;
  lead?: string;
  /** Every page of the hub, in hub order, for the ruler. */
  pages: ReadonlyArray<RulerPage>;
  /** Ruler slug of this page. */
  current: string;
  children?: ReactNode;
}

/**
 * The article header for job guides, tutorials, tools and PM Pilot: the same
 * crumbs, title, lead, byline and section ruler as docs pages and blog posts.
 */
export function GuideHeader({ locale = 'en', hub, meta, title, lead, pages, current, children }: GuideHeaderProps) {
  return (
    <ArticleHeader
      crumbs={[{ label: locale === 'en' ? hub.label.toLowerCase() : hub.label, href: hub.href }]}
      meta={meta}
      title={title}
      lead={lead}
      ruler={<SectionRuler section={hub.label} sectionHref={hub.href} pages={pages} current={current} locale={locale} />}
    >
      {children}
    </ArticleHeader>
  );
}
