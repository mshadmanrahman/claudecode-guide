import { GuideHeader } from "@/components/guide/guide-header";
import { pmPilotSource } from '@/lib/source-pm-pilot';
import { notFound } from 'next/navigation';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import type { ComponentProps } from 'react';
import { SkillExample } from '@/components/pm-pilot-docs/skill-example';
import { GitHubCta } from '@/components/pm-pilot-docs/github-cta';
import { ogImage } from '@/lib/og/image';
import { ArticleSchema } from '@/components/article-schema';
import { PromptCard } from '@/components/prompt-card';
import { DocPre } from '@/components/docs/doc-pre';

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

const mdxComponents = {
  ...defaultMdxComponents,
  SkillExample,
  GitHubCta,
  PromptCard,
  pre: (props: ComponentProps<typeof DocPre>) => <DocPre {...props} wrap />,
};

export default async function PmPilotGuidePage(props: PageProps) {
  const params = await props.params;
  const slug = params.slug ?? [];

  const page = pmPilotSource.getPage(slug);
  if (!page) notFound();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = page.data as any;
  const MDX = data.body;

  const allPages = pmPilotSource.getPages();
  const currentUrl = slug.length === 0 ? '/pm-pilot/guide' : `/pm-pilot/guide/${slug.join('/')}`;
  const currentIndex = allPages.findIndex((p) => p.url === currentUrl);
  const prev = currentIndex > 0 ? allPages[currentIndex - 1] : null;
  const next = currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;

  return (
    <article className="mx-auto w-full max-w-2xl">
      <ArticleSchema
        headline={data.title as string}
        description={(data.description as string | undefined) ?? ''}
        url={`https://claudecodeguide.dev${currentUrl}`}
      />
      <GuideHeader
        hub={{ label: "PM Pilot guide", href: "/pm-pilot/guide" }}
        meta={data.command as string | undefined}
        title={data.title as string}
        lead={data.description as string | undefined}
        pages={allPages.map((p) => ({ slug: p.url.slice(1), url: p.url, title: p.data.title as string }))}
        current={currentUrl.slice(1)}
      />

      <div className="prose prose-fd ccg-prose max-w-none">
        <MDX components={mdxComponents} />
      </div>

      <nav aria-label="Previous and next page" className="ccg-pager">
        {prev ? (
          <Link href={prev.url} className="ccg-pager-card">
            <span className="ccg-pager-label">previous</span>
            <span className="ccg-pager-title">{prev.data.title as string}</span>
          </Link>
        ) : (
          <span aria-hidden="true" className="max-sm:hidden" />
        )}
        {next ? (
          <Link href={next.url} className="ccg-pager-card ccg-pager-card--next">
            <span className="ccg-pager-label">next</span>
            <span className="ccg-pager-title">{next.data.title as string}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}

// Unknown slugs get the server-rendered 404 page (with links) instead of a client-rendered one.
export const dynamicParams = false;

export async function generateStaticParams() {
  return pmPilotSource.generateParams();
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const slug = params.slug ?? [];
  const page = pmPilotSource.getPage(slug);
  if (!page) notFound();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = page.data as any;
  const canonicalUrl = slug.length === 0
    ? 'https://claudecodeguide.dev/pm-pilot/guide'
    : `https://claudecodeguide.dev/pm-pilot/guide/${slug.join('/')}`;

  return {
    title: `${data.title as string} - PM Pilot`,
    description: data.description as string | undefined,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      images: [ogImage(slug.length === 0 ? 'pm-pilot/guide' : `pm-pilot/guide/${slug.join('/')}`, data.title as string)],
    },
  };
}
