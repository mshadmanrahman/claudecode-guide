"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { englishPathFor } from "@/lib/i18n/english-path";

interface FooterLanguageLinkProps {
  className?: string;
}

/**
 * On a Bangla page this links to the English page for it; everywhere else it
 * links to the Bangla hub.
 */
export function FooterLanguageLink({ className }: FooterLanguageLinkProps) {
  const pathname = usePathname() ?? "/";
  const englishHref = englishPathFor(pathname);

  if (englishHref) {
    return (
      <Link href={englishHref} hrefLang="en" lang="en" className={className}>
        Read in English
      </Link>
    );
  }
  return (
    <Link href="/bn" hrefLang="bn" lang="bn" className={className}>
      বাংলায় পড়ুন
    </Link>
  );
}
