import Link from "next/link";
import { JOBS } from "@/data/jobs";
import { jobObjectSrc } from "@/data/card-objects";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]";

interface JobCardsProps {
  /** Accessible name for the list. */
  label?: string;
  className?: string;
}

/** Compact job cards: two columns on a phone, five on a wide screen, so all ten sit near the top. */
export function JobCards({ label = "Pick your job", className = "" }: JobCardsProps) {
  return (
    <ul aria-label={label} className={`m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-3 lg:grid-cols-5 ${className}`}>
      {JOBS.map((job) => {
        const src = jobObjectSrc(job.object);
        return (
          <li key={job.object}>
            <Link
              href={job.href}
              className={`glass hm-card flex h-full flex-col gap-1 rounded-xl px-3.5 py-3 sm:px-4 sm:py-3.5 ${focusRing}`}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-[15px] font-semibold leading-snug tracking-[-0.015em] sm:text-lead">{job.label}</span>
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    decoding="async"
                    className="ccg-card-object ccg-card-object--job"
                  />
                ) : null}
              </span>
              <span className="text-[13px] leading-snug text-[var(--muted)] sm:text-sm">{job.blurb}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
