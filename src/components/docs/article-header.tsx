import { AuthorPhoto } from "@/components/author-photo";
import Link from 'next/link';
import type { ReactNode } from 'react';

interface ArticleHeaderProps {
  /** Mono breadcrumb segments, e.g. ["docs", "foundations"]. A segment with an href is a link. */
  crumbs: (string | { label: string; href: string })[];
  /** Replaces the hairline under the byline, e.g. the section ruler on docs pages. */
  ruler?: ReactNode;
  /** Optional pill after the crumbs, e.g. a reading time or date. */
  meta?: ReactNode;
  title: string;
  lead?: string;
  /** Extra row under the byline, e.g. tags. */
  children?: ReactNode;
}

/**
 * Shared header for docs pages and blog posts: mono crumbs, 54px title,
 * muted lead, author row with a hairline under it.
 */
export function ArticleHeader({ crumbs, meta, title, lead, ruler, children }: ArticleHeaderProps) {
  return (
    <header className="ccg-article-header not-prose">
      <div className="ccg-crumbs">
        {crumbs.map((crumb, i) => {
          const label = typeof crumb === 'string' ? crumb : crumb.label;
          return (
            <span key={`${label}-${i}`} className="contents">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {typeof crumb === 'string' ? <span>{crumb}</span> : <Link href={crumb.href}>{crumb.label}</Link>}
            </span>
          );
        })}
        {meta ? <span className="ccg-pill">{meta}</span> : null}
      </div>
      <h1 className="ccg-title">{title}</h1>
      {lead ? <p className="ccg-lead">{lead}</p> : null}
      <div className={ruler ? "ccg-byline ccg-byline--ruled" : "ccg-byline"}>
        <AuthorPhoto size={28} className="shrink-0" />
        <span className="font-medium text-fd-foreground">Shadman Rahman</span>
        <span className="text-fd-muted-foreground">Principal PM</span>
      </div>
      {ruler}
      {children}
    </header>
  );
}
