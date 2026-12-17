import Link from "next/link";
import { JobCards } from "@/components/job-cards";

/** The first question on /start: what the reader does for work. The tool comes after. */
export function StartJobPicker() {
  return (
    <section aria-labelledby="start-title" className="mx-auto flex w-full max-w-[1120px] flex-col gap-5 px-4 pt-10 md:px-6 md:pt-16">
      <div className="flex flex-col gap-3">
        <h1
          id="start-title"
          className="m-0 font-display text-display-article font-semibold leading-[1.08] tracking-[-0.035em] text-fd-foreground"
        >
          What is your job?
        </h1>
        <p className="m-0 max-w-[640px] text-lead leading-relaxed text-fd-muted-foreground">
          Pick it below. Most job pages start in the normal Claude app at{" "}
          <a href="https://claude.ai" className="underline underline-offset-4 hover:text-fd-foreground">
            claude.ai
          </a>
          , on the web, desktop or phone, with nothing to install. The developer and job seeker pages say up front when they need more.
        </p>
        <p className="m-0 text-sm text-fd-muted-foreground">
          New to this?{" "}
          <Link href="/tutorials/give-claude-a-whole-task" className="font-medium text-fd-foreground underline underline-offset-4 hover:text-[var(--acc)]">
            Give Claude a whole task
          </Link>{" "}
          and{" "}
          <Link href="/tutorials/what-is-safe-to-paste" className="font-medium text-fd-foreground underline underline-offset-4 hover:text-[var(--acc)]">
            what is safe to paste
          </Link>{" "}
          take about ten minutes each.
        </p>
      </div>
      <JobCards />
    </section>
  );
}
