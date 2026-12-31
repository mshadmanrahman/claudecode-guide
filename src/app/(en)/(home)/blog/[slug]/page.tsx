import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Paintbrush,
  Mic,
  NotebookPen,
} from "lucide-react";
import { EmailCapture } from "@/components/email-capture";
import { GithubStarCta } from "@/components/github-star-cta";
import { BlogContent } from "@/components/blog-content";
import { AuthorBio } from "@/components/author-bio";
import { notFound } from "next/navigation";
import { getPostBySlug, getRelatedPosts, getSortedPosts, blogPosts } from "@/data/blog-posts";
import { SectionRuler } from "@/components/docs/section-ruler";
import { PostRail, type RailItem } from "@/components/blog/post-rail";
import type { Metadata } from "next";
import { ArticleSchema } from "@/components/article-schema";
import { ArticleHeader } from "@/components/docs/article-header";
import { ogImage } from "@/lib/og/image";
import { seoTitle } from "@/lib/seo-title";
import { X_HANDLE } from "@/lib/site";

const DESIGNER_RELEVANT_SLUGS = new Set([
  "claude-code-for-non-engineers",
  "8-ways-pms-use-claude-code-without-writing-code",
  "claude-md-is-not-optional",
  "context-beats-cleverness",
  "5-claude-md-mistakes",
  "7-claude-md-sections-every-project-needs",
  "why-most-people-use-claude-code-wrong",
  "the-cold-start-problem",
  "3-prompts-that-changed-everything",
  "rules-that-follow-claude-everywhere",
  "your-first-hour-with-claude-code",
]);

const WISPR_RELEVANT_SLUGS = new Set([
  "how-to-use-claude-in-chrome-browser",
  "how-to-use-claude-to-write-excel-formulas",
  "why-most-people-use-claude-code-wrong",
  "3-prompts-that-changed-everything",
  "context-beats-cleverness",
  "your-first-hour-with-claude-code",
]);

const GRANOLA_RELEVANT_SLUGS = new Set([
  "claude-for-teachers-reclaim-planning-time",
  "8-ways-pms-use-claude-code-without-writing-code",
  "weekly-status-writes-itself",
  "top-5-claude-code-workflows-for-solo-founders",
  "discovery-sprint",
]);

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };

  const canonicalUrl = `https://claudecodeguide.dev/blog/${post.slug}`;
  const metaTitle = post.seoTitle ?? post.title;
  const seoDescription = post.seoDescription ?? post.description;

  return {
    title: { absolute: seoTitle(metaTitle, "Claude Code Guide") },
    description: seoDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: canonicalUrl,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [ogImage(`blog/${post.slug}`, post.title)],
    },
    twitter: {
      site: X_HANDLE,
      creator: X_HANDLE,
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

// Unknown slugs get the server-rendered 404 page (with links) instead of a client-rendered one.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage(props: PageProps) {
  const params = await props.params;
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(params.slug);
  // Posts open with an inline hero <img>. Lift it out so next/image can size,
  // compress and preload it (it is the LCP element).
  const hero = post.content.match(/^\s*<img src="(\/blog-hero-[^"]+)" alt="([^"]*)"[^>]*\/>/);
  const rawBody = hero ? post.content.slice(hero[0].length) : post.content;

  // Give every <h2> an id so the margin rail (and anyone sharing a link) can point at it.
  const rail: RailItem[] = [];
  const bodyHtml = rawBody.replace(/<h2>([\s\S]*?)<\/h2>/g, (_match, inner: string) => {
    const text = inner
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .trim();
    const base =
      text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "section";
    let id = base;
    for (let n = 2; rail.some((item) => item.id === id); n++) id = `${base}-${n}`;
    rail.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });

  // Oldest first, so the ruler reads left to right like a timeline.
  const timeline = getSortedPosts().reverse();
  const at = timeline.findIndex((p) => p.slug === post.slug);
  const older = at > 0 ? timeline[at - 1] : null;
  const newer = at >= 0 && at < timeline.length - 1 ? timeline[at + 1] : null;
  const wordCount = post.content
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const readMinutes = Math.max(1, Math.round(wordCount / 230));

  return (
    <div className="flex flex-col">
      <ArticleSchema
        headline={post.title}
        description={post.description}
        url={`https://claudecodeguide.dev/blog/${post.slug}`}
        datePublished={post.date}
        crumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]}
      />
      <article className="ccg-post relative mx-auto w-full px-4 pt-10 pb-16 sm:px-6 sm:pt-14">
        <Link href="/blog" className="ccg-back">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          back to blog
        </Link>

        <ArticleHeader
          crumbs={[{ label: "blog", href: "/blog" }, formatDate(post.date)]}
          meta={`${readMinutes} min read`}
          title={post.title}
          lead={post.description}
          ruler={
            <SectionRuler
              section="Blog"
              sectionHref="/blog"
              pages={timeline.map((p) => ({ slug: `blog/${p.slug}`, url: `/blog/${p.slug}`, title: p.title }))}
              current={`blog/${post.slug}`}
            />
          }
        >
          <ul className="ccg-tags" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </ArticleHeader>

        {rail.length >= 3 ? <PostRail items={rail} /> : null}

        <div className="prose ccg-prose max-w-none">
          {hero && (
            <Image
              src={hero[1]}
              alt={hero[2]}
              width={1200}
              height={627}
              sizes="(min-width: 728px) 680px, calc(100vw - 32px)"
              priority
              className="mt-0 mb-8 h-auto w-full rounded-[14px]"
            />
          )}
          <BlogContent html={bodyHtml} />
        </div>

        {DESIGNER_RELEVANT_SLUGS.has(params.slug) && (
          <div className="glass mt-12 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Paintbrush className="h-4 w-4 text-fd-muted-foreground" />
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-fd-muted-foreground">
                For designers
              </span>
            </div>
            <p className="text-sm text-fd-muted-foreground leading-relaxed mb-4">
              If you are a UX or UI designer, we have a guide series built
              specifically for your work: decoding briefs, running heuristic
              evaluations, synthesizing research, and handing off to code. No
              terminal required for most of it.
            </p>
            <Link
              href="/for-designers"
              className="inline-flex items-center gap-2 text-sm font-medium text-fd-foreground hover:underline"
            >
              Browse the designer guides
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {WISPR_RELEVANT_SLUGS.has(params.slug) && (
          <div className="glass mt-6 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Mic className="h-4 w-4 text-fd-muted-foreground" />
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-fd-muted-foreground">
                What I use for this
              </span>
            </div>
            <p className="text-sm font-medium text-fd-foreground mb-2">
              Wispr Flow
            </p>
            <p className="text-sm text-fd-muted-foreground leading-relaxed mb-4">
              Instead of typing prompts, I speak them. Wispr Flow transcribes
              voice directly into any input field, including Claude. You end up
              giving Claude more context, faster. I use it constantly. Free to
              try.
            </p>
            <a
              href="https://ref.wisprflow.ai/shadman-rahman"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-fd-foreground hover:underline"
            >
              Try Wispr Flow free
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {GRANOLA_RELEVANT_SLUGS.has(params.slug) && (
          <div className="glass mt-6 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <NotebookPen className="h-4 w-4 text-fd-muted-foreground" />
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-fd-muted-foreground">
                What I use for this
              </span>
            </div>
            <p className="text-sm font-medium text-fd-foreground mb-2">
              Granola
            </p>
            <p className="text-sm text-fd-muted-foreground leading-relaxed mb-4">
              Granola transcribes and summarizes meetings automatically in the
              background. I paste the notes straight into Claude. No manual
              capture, no missed context. It has saved hours of admin time every
              week.
            </p>
            <a
              href="https://www.granola.ai?via=shadman-rahman"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-fd-foreground hover:underline"
            >
              Try Granola free
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        <GithubStarCta />

        {relatedPosts.length > 0 && (
          <section className="mt-16 border-t border-fd-border pt-8" aria-labelledby="related-posts">
            <h2
              id="related-posts"
              className="mb-6 text-title font-semibold tracking-[-0.025em] text-fd-foreground"
            >
              Related posts
            </h2>
            <ul className="ruled m-0 list-none p-0">
              {relatedPosts.map((related) => (
                <li key={related.slug}>
                  <Link href={`/blog/${related.slug}`} className="ruled-row post-row">
                    <time dateTime={related.date} className="font-mono text-xs text-fd-muted-foreground">
                      {formatDate(related.date)}
                    </time>
                    <span className="min-w-0">
                      <span className="block text-body font-medium tracking-[-0.01em] text-fd-foreground">
                        {related.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm text-fd-muted-foreground">
                        {related.description}
                      </span>
                    </span>
                    <ArrowRight className="ruled-arrow h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {older || newer ? (
          <nav aria-label="Older and newer posts" className="ccg-pager">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="ccg-pager-card">
                <span className="ccg-pager-label">older</span>
                <span className="ccg-pager-title">{older.title}</span>
              </Link>
            ) : (
              <span aria-hidden="true" className="max-sm:hidden" />
            )}
            {newer ? (
              <Link href={`/blog/${newer.slug}`} className="ccg-pager-card ccg-pager-card--next">
                <span className="ccg-pager-label">newer</span>
                <span className="ccg-pager-title">{newer.title}</span>
              </Link>
            ) : null}
          </nav>
        ) : null}

        <div className="mt-16 border-t border-fd-border pt-8">
          <EmailCapture placement="blog-post" />
        </div>

        <AuthorBio />
      </article>
    </div>
  );
}
