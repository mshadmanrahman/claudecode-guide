import type { ReactNode } from 'react';
import type { CSSProperties } from 'react';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { source } from '@/lib/source';

// `relative isolate` keeps the footer band (z-index -1) above the body
// background and anchors it to the bottom of the shell.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="ccg-docs-shell relative isolate bg-[var(--bg)] flex min-h-screen flex-col">
      <SiteHeader />
      <DocsLayout
        tree={source.pageTree}
        // The sidebar still renders a home link from nav.title; give it a name.
        nav={{ enabled: false, title: <span className="sr-only">Claude Code Guide home</span> }}
        containerProps={{
          style: { '--fd-banner-height': 'var(--site-header-h)' } as CSSProperties,
        }}
      >
        {/* `contents` keeps the page and its table of contents as items of the layout grid. */}
        <main className="contents">{children}</main>
      </DocsLayout>
      <SiteFooter />
    </div>
  );
}
