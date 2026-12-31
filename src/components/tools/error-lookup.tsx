'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { matchErrors, tokens, type ErrorIndex, type ErrorMatch } from '@/lib/tools/error-match';
import { EXTRA_MESSAGES, categoryLabel, noteFor, type Note } from '@/lib/tools/error-notes';

const EXAMPLES = [
  "You've hit your session limit",
  'API Error: 529 Overloaded',
  'Prompt is too long',
  'Credit balance is too low',
  'Invalid API key',
  'command not found: claude',
];

interface Result {
  title: string;
  category: string;
  url: string;
  messages: string[];
  note: Note;
  specific: boolean;
}

function extras(input: string): Result[] {
  const typed = new Set(tokens(input));
  return EXTRA_MESSAGES.filter(({ message }) => {
    const words = tokens(message);
    return words.filter((w) => typed.has(w)).length >= Math.min(3, words.length);
  }).map(({ message, title, url, note }) => ({
    title,
    category: 'Installation',
    url,
    messages: [message],
    note,
    specific: true,
  }));
}

function toResult(match: ErrorMatch): Result {
  const { note, specific } = noteFor(match.section);
  return {
    title: match.section.title,
    category: categoryLabel(match.section.category),
    url: match.section.url,
    messages: match.messages,
    note,
    specific,
  };
}

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]';

export function ErrorLookup() {
  const [index, setIndex] = useState<ErrorIndex | null>(null);
  const [failed, setFailed] = useState(false);
  const [input, setInput] = useState('');
  const tracked = useRef('');

  useEffect(() => {
    let live = true;
    import('@/data/tools/claude-code-errors.json')
      .then((m) => live && setIndex(m.default as unknown as ErrorIndex))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const query = input.trim();
  const results = useMemo<Result[]>(() => {
    if (!index || query.length < 3) return [];
    return [...extras(query), ...matchErrors(index, query, 4).map(toResult)].slice(0, 4);
  }, [index, query]);

  // Count one lookup per settled query, without sending what was pasted.
  useEffect(() => {
    if (query.length < 3 || !index) return;
    const timer = setTimeout(() => {
      if (tracked.current === query) return;
      tracked.current = query;
      trackEvent('tool_error_lookup', {
        found: results.length > 0,
        top_section: results[0]?.title ?? 'none',
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [query, index, results]);

  const [best, ...others] = results;

  return (
    <div>
      <label htmlFor="error-input" className="block text-sm font-medium text-[var(--ink)]">
        Paste the error, or type a few words from it
      </label>
      <div className="relative mt-2">
        <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-[var(--muted)]" />
        <textarea
          id="error-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
          maxLength={4000}
          spellCheck={false}
          placeholder="API Error: 500 Internal server error"
          className={`block w-full resize-y rounded-xl border border-[var(--line)] bg-[var(--surface)] py-3.5 pl-12 pr-4 font-mono text-[15px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--muted)] placeholder:opacity-70 ${ring}`}
        />
      </div>
      <p className="mt-2 text-caption text-[var(--muted)]">
        The lookup runs in your browser. What you paste is not sent anywhere.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Example errors">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setInput(example)}
            className={`rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-left font-mono text-caption text-[var(--ink)] hover:border-[var(--acc)] hover:text-[var(--acc)] ${ring}`}
          >
            {example}
          </button>
        ))}
      </div>

      <div className="mt-8" aria-live="polite">
        {failed && (
          <p className="rounded-xl border border-[var(--line)] p-5 text-[var(--ink)]">
            The error list did not load. Reload the page, or open the{' '}
            <a className="underline underline-offset-4" href="https://code.claude.com/docs/en/errors">
              official error reference
            </a>
            .
          </p>
        )}

        {!failed && query.length >= 3 && index && !best && (
          <div className="rounded-xl border border-[var(--line)] p-5">
            <h2 className="text-title font-semibold text-[var(--ink)]">No match for that text</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[var(--muted)]">
              <li>Paste only the line that starts with the error, without your own text around it.</li>
              <li>Or type two or three words from it, such as &ldquo;session limit&rdquo;.</li>
              <li>
                If it appeared while installing, see the official{' '}
                <a className="underline underline-offset-4" href="https://code.claude.com/docs/en/troubleshoot-install">
                  installation troubleshooting
                </a>{' '}
                page.
              </li>
            </ul>
          </div>
        )}

        {best && (
          <article className="glass rounded-xl p-6 sm:p-8" data-testid="error-result">
            <div className="flex flex-wrap items-center gap-2 text-caption">
              <span className="rounded-full bg-[var(--chip)] px-2.5 py-1 font-medium text-[var(--acc)]">{best.category}</span>
              <span className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[var(--muted)]">
                Where the problem is: {best.note.side}
              </span>
            </div>
            <h2 className="mt-4 text-title font-semibold tracking-[-0.02em] text-[var(--ink)]">{best.title}</h2>
            <p className="mt-1 font-mono text-caption text-[var(--muted)] break-words">{best.messages[0]}</p>

            <h3 className="mt-6 text-sm font-semibold text-[var(--ink)]">What it means</h3>
            <p className="mt-1.5 leading-relaxed text-[var(--ink)]">{best.note.means}</p>

            <h3 className="mt-6 text-sm font-semibold text-[var(--ink)]">What to do</h3>
            <ol className="mt-2 list-decimal space-y-2 pl-5 leading-relaxed text-[var(--ink)]">
              {best.note.todo.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            {!best.specific && (
              <p className="mt-5 text-compact text-[var(--muted)]">
                These steps cover every error in this group. The official section has the steps for this exact message.
              </p>
            )}

            <a
              href={best.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-secondary mt-6 inline-flex h-11 items-center gap-2 px-4 text-sm font-medium ${ring}`}
              onClick={() => trackEvent('tool_error_official_click', { section: best.title })}
            >
              Open the official section
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </article>
        )}

        {others.length > 0 && (
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-[var(--ink)]">Not the one? It may be one of these</h2>
            <ul className="mt-3 space-y-2">
              {others.map((r) => (
                <li key={r.url}>
                  <button
                    type="button"
                    onClick={() => setInput(r.messages[0])}
                    className={`block w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-left hover:border-[var(--acc)] ${ring}`}
                  >
                    <span className="block text-[15px] font-medium text-[var(--ink)]">{r.title}</span>
                    <span className="mt-0.5 block font-mono text-caption text-[var(--muted)] break-words">{r.messages[0]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
