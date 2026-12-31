"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CopyBlock } from "@/components/guide/copy-block";
import { engravingSrc } from "@/components/engraving";
import { JOBS } from "@/data/jobs";
import { DESK } from "@/data/job-desk";
import { jobObjectSrc } from "@/data/card-objects";
import { trackEvent } from "@/lib/analytics";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]";

const ENTRIES = DESK.flatMap((entry) => {
  const job = JOBS.find((j) => j.object === entry.object);
  return job ? [{ ...entry, job }] : [];
});

function StepLabel({ n, children }: { n: number; children: string }) {
  return (
    <p className="m-0 flex items-baseline gap-2.5 text-ui font-semibold tracking-[-0.01em] text-[var(--ink)]">
      <span className="font-mono text-xs font-normal text-[var(--acc)]" aria-hidden="true">
        {n}
      </span>
      {children}
    </p>
  );
}

/**
 * The home page desk. Pick a job on the left and the engraving on the right
 * changes to that job's room, with a real prompt lying on it: fill in the
 * violet fields, copy, paste into Claude. Every job also keeps a plain link to
 * its own page, so the desk works without JavaScript as a list of links.
 */
export function JobDesk() {
  const [active, setActive] = useState(0);
  // Art that has been asked for, and art that has arrived. The stage keeps the
  // last loaded scene on screen until the next one is ready, so it never blanks.
  const [wanted, setWanted] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set());
  const [shown, setShown] = useState(0);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const frame = useRef(0);

  const select = useCallback((index: number, how: "click" | "hover" | "key") => {
    setActive(index);
    setWanted((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
    if (how !== "hover") trackEvent("home_desk_pick", { job: ENTRIES[index]?.object ?? "", how });
  }, []);

  useEffect(() => {
    if (loaded.has(active)) setShown(active);
  }, [active, loaded]);

  useEffect(
    () => () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      cancelAnimationFrame(frame.current);
    },
    [],
  );

  // Fetch the other rooms once the page is idle, so the first hover is instant.
  useEffect(() => {
    // Only where a pointer can hover, and never for a reader who asked to save data.
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || !window.matchMedia("(hover: hover)").matches) return;
    const warm = () => setWanted(new Set(ENTRIES.map((_, i) => i)));
    const idle = window.requestIdleCallback?.(warm, { timeout: 4000 });
    const fallback = idle === undefined ? window.setTimeout(warm, 2500) : undefined;
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      if (fallback !== undefined) window.clearTimeout(fallback);
    };
  }, []);

  const onHover = (index: number) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => select(index, "hover"), 90);
  };
  const cancelHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };

  const onKey = (index: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = ENTRIES.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? index === last ? 0 : index + 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? index === 0 ? last : index - 1
          : e.key === "Home" ? 0
          : e.key === "End" ? last
          : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next, "key");
    tabRefs.current[next]?.focus();
  };

  // The art leans a few pixels away from the pointer. Mouse only, one frame at a time.
  const onStageMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = stageRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", ((clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--py", ((clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  };
  const onStageLeave = () => {
    cancelAnimationFrame(frame.current);
    stageRef.current?.style.setProperty("--px", "0");
    stageRef.current?.style.setProperty("--py", "0");
  };

  const current = ENTRIES[active];
  if (!current) return null;

  return (
    <div className="jd">
      {/* 1. The jobs */}
      <div className="jd-rail-col hidden md:flex">
        <StepLabel n={1}>Pick your job</StepLabel>
        <div role="tablist" aria-label="Pick your job" aria-orientation="vertical" className="jd-rail">
          {ENTRIES.map((entry, i) => {
            const on = i === active;
            const src = jobObjectSrc(entry.object);
            return (
              <div key={entry.object} className="jd-row" data-on={on}>
                <button
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`jd-tab-${entry.object}`}
                  aria-selected={on}
                  aria-controls="jd-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i, "click")}
                  onPointerEnter={onHover(i)}
                  onPointerLeave={cancelHover}
                  onKeyDown={onKey(i)}
                  className={`jd-tab ${focusRing}`}
                >
                  {src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt="" aria-hidden="true" width={36} height={36} decoding="async" className="ccg-card-object jd-obj" />
                  ) : null}
                  <span className="flex min-w-0 flex-col">
                    <span className="jd-tab-label">{entry.job.label}</span>
                    <span className="jd-tab-blurb">{entry.job.blurb}</span>
                  </span>
                </button>
                <Link href={entry.job.href} className={`jd-go ${focusRing}`} aria-label={`${entry.job.label}: ${entry.more}`}>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2 and 3. The room, with the prompt on it */}
      <div
        ref={stageRef}
        id="jd-panel"
        role="tabpanel"
        aria-labelledby={`jd-tab-${current.object}`}
        className="jd-stage engr-panel"
        onPointerMove={onStageMove}
        onPointerLeave={onStageLeave}
      >
        <div className="jd-art" aria-hidden="true">
          {ENTRIES.map((entry, i) =>
            wanted.has(i) ? (
              <Image
                key={entry.object}
                src={engravingSrc(entry.scene)}
                alt=""
                fill
                sizes="(min-width: 1440px) 960px, (min-width: 768px) 68vw, 100vw"
                quality={80}
                priority={i === 0}
                onLoad={() => setLoaded((prev) => (prev.has(i) ? prev : new Set(prev).add(i)))}
                data-on={i === shown}
                className="engr-ink jd-img"
                style={{ objectPosition: entry.focus ?? "right bottom" }}
              />
            ) : null,
          )}
        </div>

        <div className="jd-sheet">
          {/* Phones pick the job here; the cards above the desk are plain links. */}
          <div className="jd-chips md:hidden" role="group" aria-label="Show a prompt for">
            {ENTRIES.map((entry, i) => (
              <button
                key={entry.object}
                type="button"
                aria-pressed={i === active}
                onClick={() => select(i, "click")}
                className={`jd-chip ${focusRing}`}
              >
                {entry.job.label}
              </button>
            ))}
          </div>

          <StepLabel n={2}>Copy a prompt</StepLabel>
          <div key={current.object} className="jd-card">
            <CopyBlock
              code={current.prompt}
              language="prompt"
              title={current.title}
              hint={`Paste into ${current.runsIn}`}
              onCopy={() => trackEvent("prompt_copy_click", { prompt_id: `home-desk-${current.object}`, variant: "home-desk", page_path: "/" })}
            />
          </div>

          <div className="jd-after">
            <StepLabel n={3}>Leave with finished work</StepLabel>
            <p className="m-0 text-ui leading-normal text-[var(--muted)]">
              You leave with {current.leaveWith}. Check it, fix what is off, and use it.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
              <Link href={current.job.href} className={`jd-link ${focusRing}`}>
                {current.more}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {current.object === "developers" ? null : (
                <a href="https://claude.ai/new" target="_blank" rel="noopener noreferrer" className={`jd-link jd-link--quiet ${focusRing}`}>
                  Open claude.ai
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
