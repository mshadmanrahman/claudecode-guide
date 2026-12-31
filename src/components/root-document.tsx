import "@/app/globals.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Clarity } from "@/components/clarity";
import { ProfileClickTracker } from "@/components/profile-click-tracker";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ogImage } from "@/lib/og/image";
import { siteGraph } from "@/lib/schema";
import { X_HANDLE } from "@/lib/site";
import type { Locale } from "@/lib/i18n/locale";

const siteUrl = "https://claudecodeguide.dev";

/** Site-wide defaults, exported by both root layouts: `app/(en)` and `app/(bn)`. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | Claude Code Guide",
    default: "Claude Code Guide: Claude for the job you already do",
  },
  description:
    "Claude for the job you already do. Pick your job, copy a prompt, leave with finished work. Plain guides for teachers, marketers, HR, designers and office work, plus Claude Code for developers.",
  // The PNG has a dark background: search results show it on white, where the gray SVG mark vanishes.
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Claude Code Guide: Claude for the job you already do",
    description:
      "Pick your job, copy a prompt, leave with finished work. No install. Independent, checked against official sources.",
    type: "website",
    siteName: "Claude Code Guide",
    url: siteUrl,
    images: [ogImage("")],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: "Claude Code Guide",
    description:
      "Claude for the job you already do. Pick your job, copy a prompt, leave with finished work. No install.",
  },
  keywords: [
    "claude code",
    "claude code guide",
    "claude code tutorial",
    "claude code setup",
    "claude code beginner",
    "how to use claude code",
    "claude code vs cursor",
    "claude code vs copilot",
    "claude code CLAUDE.md",
    "claude code hooks",
    "claude code skills",
    "claude code agents",
    "claude code workflow",
    "claude code cost",
    "claude pro vs max",
    "ai coding tools",
    "ai coding tutorial",
    "anthropic claude code",
    "claude code for beginners",
    "claude code templates",
  ],
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

interface RootDocumentProps {
  lang: Locale;
  children: ReactNode;
}

/**
 * The <html> shell. English and Bangla routes each have their own root layout
 * so `/bn/*` prerenders `lang="bn"` instead of inheriting the English one.
 */
export function RootDocument({ lang, children }: RootDocumentProps) {
  return (
    <html
      lang={lang}
      className={cn(GeistSans.variable, GeistMono.variable, "font-sans")}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="application/rss+xml" title="Claude Code Guide" href="/feed.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased bg-fd-background text-fd-foreground">
        <RootProvider
          theme={{
            defaultTheme: "light",
            attribute: "class",
            enableSystem: true,
          }}
          // preload: false keeps the search code off every page load. It arrives when someone opens search.
          search={{
            preload: false,
            options: { api: lang === "bn" ? "/api/search?locale=bn" : "/api/search" },
          }}
        >
          {children}
        </RootProvider>
        <Analytics />
        <ProfileClickTracker />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
        {process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID && (
          <Clarity projectId={process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID} />
        )}
      </body>
    </html>
  );
}
