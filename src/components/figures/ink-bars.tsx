import type { CSSProperties } from "react";

export interface InkBarRow {
  label: string;
  value: number;
  /** Text shown for the value. Defaults to the number with thousands separators. */
  display?: string;
  /** The one row the figure is about. Drawn in the accent. */
  accent?: boolean;
}

interface InkBarsProps {
  rows: ReadonlyArray<InkBarRow>;
  /** Where the numbers come from, under the bars. */
  caption?: string;
  /** Accessible name for the figure. */
  label: string;
  className?: string;
}

/**
 * Horizontal bars drawn the way the site's engravings are: an ink outline
 * filled with hatching. Every value is printed beside its bar, so the figure
 * reads without color and without JavaScript. Bars are scaled to the largest row.
 */
export function InkBars({ rows, caption, label, className = "" }: InkBarsProps) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <figure className={`ink-bars not-prose ${className}`} aria-label={label}>
      <ol className="ink-bars-list">
        {rows.map((row) => (
          <li key={row.label} className="ink-bars-row" data-accent={row.accent ? "true" : undefined}>
            <span className="ink-bars-label">{row.label}</span>
            <span className="ink-bars-track" aria-hidden="true">
              <span className="ink-bars-bar" style={{ "--w": `${Math.max((row.value / max) * 100, 0.4)}%` } as CSSProperties} />
            </span>
            <span className="ink-bars-value">{row.display ?? row.value.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ol>
      {caption ? <figcaption className="ink-bars-caption">{caption}</figcaption> : null}
    </figure>
  );
}
