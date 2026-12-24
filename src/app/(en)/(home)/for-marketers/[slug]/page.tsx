import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MARKETER_GUIDES } from '@/lib/marketer-guides';
import { BN_MARKETER_GUIDES } from '@/lib/i18n/bn/marketer-guides';
import { MarketerGuideArticle } from '@/components/marketer-guide-article';
import { ogImage } from '@/lib/og/image';
import { seoTitle } from '@/lib/seo-title';
import { X_HANDLE } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = MARKETER_GUIDES[slug];

  if (!guide) return {};

  const canonicalUrl = `https://claudecodeguide.dev/for-marketers/${slug}`;

  return {
    title: { absolute: seoTitle(guide.title, 'Claude for Marketers') },
    description: guide.description,
    alternates: {
      canonical: canonicalUrl,
      languages: BN_MARKETER_GUIDES[slug]
        ? { 'x-default': canonicalUrl, en: canonicalUrl, bn: `https://claudecodeguide.dev/bn/for-marketers/${slug}` }
        : undefined,
    },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: 'article',
      url: canonicalUrl,
      images: [ogImage(`for-marketers/${slug}`, guide.title)],
    },
    twitter: {
      site: X_HANDLE,
      creator: X_HANDLE,
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
    },
  };
}

// Unknown slugs get the server-rendered 404 page (with links) instead of a client-rendered one.
export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(MARKETER_GUIDES).map((slug) => ({ slug }));
}

export default async function MarketerGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = MARKETER_GUIDES[slug];

  if (!guide) {
    notFound();
  }

  return (
    <MarketerGuideArticle
      guide={guide}
      locale="en"
      alternateHref={BN_MARKETER_GUIDES[slug] ? `/bn/for-marketers/${slug}` : undefined}
    />
  );
}
