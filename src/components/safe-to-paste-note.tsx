import Link from "next/link";

/** One line pointing to the privacy guide, placed near a page's first prompt. */
export function SafeToPasteNote({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-lg text-sm leading-relaxed text-fd-muted-foreground ${className}`}>
      Before you paste student work, staff notes or client files, read{" "}
      <Link
        href="/tutorials/what-is-safe-to-paste"
        className="font-medium text-fd-foreground underline underline-offset-4 hover:text-[var(--acc)]"
      >
        what is safe to paste into Claude
      </Link>
      .
    </p>
  );
}
