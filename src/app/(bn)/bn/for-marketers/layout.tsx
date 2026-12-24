import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ogImage } from '@/lib/og/image';

const url = 'https://claudecodeguide.dev/bn/for-marketers';
const title = 'মার্কেটারদের জন্য Claude: Post, blog, email আর ad copy-র guide';
const description =
  'মার্কেটারদের জন্য Claude-এর practical guide: social media post, blog post, email campaign আর ad copy আরও তাড়াতাড়ি লিখুন। Brand voice setup-ও আছে।';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: url,
    languages: { 'x-default': 'https://claudecodeguide.dev/for-marketers', en: 'https://claudecodeguide.dev/for-marketers', bn: url },
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url,
    locale: 'bn_BD',
    images: [ogImage('for-marketers', 'Claude for Marketers: Social Media, Blog Posts, Email Campaigns, and Ad Copy')],
  },
};

export default function BnForMarketersLayout({ children }: { children: ReactNode }) {
  return children;
}
