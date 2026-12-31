import { createMDX } from 'fumadocs-mdx/next';
import type { NextConfig } from 'next';

/** [vanity path, target page, utm_campaign] */
const SHORTS_REDIRECTS: ReadonlyArray<readonly [string, string, string]> = [
  ['/quiz', '/for-teachers/create-quiz-questions-with-claude', 'quiz'],
  ['/plan', '/docs/foundations/plan-mode', 'plan'],
  ['/context', '/docs/foundations/context-window', 'context'],
  ['/rewind', '/docs/foundations/shortcuts', 'rewind'],
  ['/shorts', '/videos', 'shorts'],
];

/** Pages that have a Markdown copy, served by src/app/md. */
const MARKDOWN_PAGES = [
  '/docs/:path+',
  '/:section(tutorials|for-[a-z]+|blog)/:slug',
  '/pm-pilot/guide/:path*',
  '/bn/docs/:path+',
  '/bn/:section(tutorials|for-[a-z]+)/:slug',
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  experimental: {
    // Needed for app/global-not-found.tsx: English and Bangla have separate root layouts.
    globalNotFound: true,
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [{ protocol: 'https', hostname: 'substackcdn.com' }],
  },
  async redirects() {
    return [
      // Old production alias: send it to the real domain, keeping path and
      // query. Exact host only, so preview *.vercel.app URLs are untouched.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'claudecode-guide\\.vercel\\.app' }],
        destination: 'https://claudecodeguide.dev/:path*',
        permanent: true,
      },
      // Short vanity paths spoken in YouTube Shorts / TikTok / Reels. Temporary
      // (307) so targets can change; UTM lets GA4 count Shorts traffic.
      ...SHORTS_REDIRECTS.map(([source, target, campaign]) => ({
        source,
        destination: `${target}?utm_source=shorts&utm_medium=social&utm_campaign=${campaign}`,
        permanent: false,
      })),
      // Section-level redirects: send bare folder URLs to first page in section
      {
        source: '/docs/foundations',
        destination: '/docs/foundations/what-is-claude-code',
        permanent: false,
      },
      {
        source: '/docs/patterns',
        destination: '/docs/patterns/skills',
        permanent: false,
      },
      {
        source: '/docs/workflows',
        destination: '/docs/workflows/daily-practice',
        permanent: false,
      },
      {
        source: '/docs/comparisons',
        destination: '/docs/comparisons/vs-cursor',
        permanent: false,
      },
      // Folded into the template gallery.
      {
        source: '/docs/workflows/claude-md-templates',
        destination: '/docs/templates',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      // A client that asks for Markdown (Claude Code, Cursor) gets the page as Markdown.
      beforeFiles: MARKDOWN_PAGES.map((page) => ({
        source: page,
        has: [{ type: 'header' as const, key: 'accept', value: '(.*)text/markdown(.*)' }],
        destination: `/md${page.replace(/\([^)]*\)/, '')}`,
      })),
      // Any page address with ".md" added. Files in public/ come first.
      afterFiles: [{ source: '/:page(.+)\\.md', destination: `/md/:page` }],
      fallback: [],
    };
  },
  async headers() {
    return [
      // Markdown copies and raw skill files are for assistants, not pages to rank.
      { source: '/:page(.+)\\.md', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      { source: '/md/:page*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ];
  },
};

const withMDX = createMDX();
export default withMDX(nextConfig);
