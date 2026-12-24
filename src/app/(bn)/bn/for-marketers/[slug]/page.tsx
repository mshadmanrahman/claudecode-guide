import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MarketerGuideArticle } from '@/components/marketer-guide-article';
import { MARKETER_GUIDES } from '@/lib/marketer-guides';
import { BN_MARKETER_GUIDES } from '@/lib/i18n/bn/marketer-guides';
import { sourceHash } from '@/lib/i18n/source-hash';
import { ogImage } from '@/lib/og/image';
import { seoTitle } from '@/lib/seo-title';
import { X_HANDLE } from "@/lib/site";

/** Bangla marketer guides. Only translated slugs get a page. */
export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return Object.keys(BN_MARKETER_GUIDES).map((slug) => ({ slug }));
}

function isStale(slug: string): boolean {
  const bn = BN_MARKETER_GUIDES[slug];
  const en = MARKETER_GUIDES[slug];
  return Boolean(bn && en && bn.sourceHash !== sourceHash(en));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = BN_MARKETER_GUIDES[slug]?.content;
  if (!guide) return {};

  const url = `https://claudecodeguide.dev/bn/for-marketers/${slug}`;
  const title = seoTitle(guide.title, 'মার্কেটারদের জন্য Claude');

  return {
    title: { absolute: title },
    description: guide.description,
    alternates: {
      canonical: url,
      languages: { 'x-default': `https://claudecodeguide.dev/for-marketers/${slug}`, en: `https://claudecodeguide.dev/for-marketers/${slug}`, bn: url },
    },
    openGraph: {
      title,
      description: guide.description,
      type: 'article',
      url,
      locale: 'bn_BD',
      images: [ogImage(`for-marketers/${slug}`, MARKETER_GUIDES[slug]?.title ?? guide.title)],
    },
    twitter: { card: 'summary_large_image', site: X_HANDLE, creator: X_HANDLE, title, description: guide.description },
  };
}

export default async function BnMarketerGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = BN_MARKETER_GUIDES[slug]?.content;
  if (!guide) notFound();

  return (
    <MarketerGuideArticle
      guide={guide}
      locale="bn"
      alternateHref={`/for-marketers/${slug}`}
      stale={isStale(slug)}
    />
  );
}
