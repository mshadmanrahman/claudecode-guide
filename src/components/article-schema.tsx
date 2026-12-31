/**
 * Article JSON-LD for a page, with its dates, social card, author and publisher
 * (src/lib/schema.ts), plus an optional breadcrumb trail.
 */
import { BreadcrumbSchema, type Crumb } from "@/components/breadcrumb-schema";
import { articleJsonLd, SITE_URL } from "@/lib/schema";

interface ArticleSchemaProps {
  headline: string;
  description: string;
  url: string;
  /** ISO date string, for posts that carry their own. Other pages use their git date. */
  datePublished?: string;
  /** Day the page's facts were last checked against official sources. */
  checkedOn?: string;
  /** Trail from home to this page, emitted as BreadcrumbList JSON-LD. */
  crumbs?: Crumb[];
}

export function ArticleSchema({ url, crumbs, ...article }: ArticleSchemaProps) {
  const jsonLd = articleJsonLd({ ...article, path: url.replace(SITE_URL, "") });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {crumbs ? <BreadcrumbSchema crumbs={crumbs} /> : null}
    </>
  );
}
