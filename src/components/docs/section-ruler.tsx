'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useReadingProgress } from '@/hooks/use-reading-progress';

export interface RulerPage {
  slug: string;
  url: string;
  title: string;
}

interface SectionRulerProps {
  /** Section name as shown in the sidebar, e.g. "Foundations". */
  section: string;
  /** Link to the section on the /docs index. */
  sectionHref: string;
  /** Every page of the section, in sidebar order. */
  pages: ReadonlyArray<RulerPage>;
  /** Slug of the page being read. */
  current: string;
  /** Bangla pages: Bangla digits and wording in the caption. */
  locale?: 'en' | 'bn';
}

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const bn = (n: number | string) => String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

/**
 * The hairline under an article's byline, drawn as a ruler: one tick per page
 * of the section. The page being read is the violet tick, pages already read
 * are inked, the rest stay faint. Pointing at a tick names its page.
 */
export function SectionRuler({ section, sectionHref, pages, current, locale = 'en' }: SectionRulerProps) {
  const { visited, markVisited, loaded } = useReadingProgress();
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (loaded) markVisited(current);
  }, [loaded, current, markVisited]);

  const at = pages.findIndex((p) => p.slug === current);
  if (at < 0 || pages.length < 2) return <div className="sec-ruler sec-ruler--plain" />;

  const read = loaded ? pages.filter((p) => p.slug !== current && visited.has(p.slug)).length : 0;
  const pointed = hover !== null ? pages[hover] : null;
  const isBn = locale === 'bn';
  const pad = (n: number) => (isBn ? bn(String(n).padStart(2, '0')) : String(n).padStart(2, '0'));

  return (
    <nav
      className="sec-ruler"
      aria-label={isBn ? `${section}, ${bn(pages.length)}টির মধ্যে ${bn(at + 1)} নম্বর পেজ` : `${section}, page ${at + 1} of ${pages.length}`}
    >
      <div className="sec-ruler-ticks" onMouseLeave={() => setHover(null)}>
        {pages.map((page, i) => {
          const state = i === at ? 'current' : loaded && visited.has(page.slug) ? 'read' : 'todo';
          return (
            <Link
              key={page.slug}
              href={page.url}
              className="sec-tick"
              data-state={state}
              tabIndex={-1}
              aria-hidden="true"
              prefetch={false}
              onMouseEnter={() => setHover(i)}
            />
          );
        })}
      </div>
      <p className="sec-ruler-cap">
        {pointed ? (
          <span className="sec-ruler-point">
            {pad((hover ?? 0) + 1)} {pointed.title}
          </span>
        ) : (
          <>
            <Link href={sectionHref}>{section}</Link>
            <span>{isBn ? `${bn(at + 1)} / ${bn(pages.length)}` : `${at + 1} of ${pages.length}`}</span>
            {read > 0 ? <span>{isBn ? `${bn(read)}টি পড়া হয়েছে` : `${read} read`}</span> : null}
          </>
        )}
      </p>
    </nav>
  );
}
