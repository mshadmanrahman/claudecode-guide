import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedLink {
  href: string;
  title: string;
}

/**
 * The guides that follow `current` in hub order, wrapping around, skipping any
 * href in `skip` (usually the "What's next?" link already on the page).
 */
export function pickRelated(
  guides: { slug: string; title: string }[],
  current: string,
  hrefFor: (slug: string) => string,
  skip: string[] = [],
  count = 3,
): RelatedLink[] {
  const start = guides.findIndex((g) => g.slug === current);
  const ordered = [...guides.slice(start + 1), ...guides.slice(0, Math.max(start, 0))];
  return ordered
    .map((g) => ({ href: hrefFor(g.slug), title: g.title }))
    .filter((l) => !skip.includes(l.href))
    .slice(0, count);
}

/** A short list of same-section guides at the end of an article. */
export function RelatedGuides({ heading, links }: { heading: string; links: RelatedLink[] }) {
  if (links.length === 0) return null;
  return (
    <nav aria-label={heading}>
      <p className="mb-3 font-mono text-xs text-[var(--muted)]">{heading}</p>
      <ul className="ruled m-0 list-none p-0">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="ruled-row guide-row">
              <span className="min-w-0 font-medium text-fd-foreground">{l.title}</span>
              <ArrowRight className="ruled-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
