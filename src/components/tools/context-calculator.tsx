'use client';

import { useMemo, useState } from 'react';
import {
  AUTOCOMPACT_BUFFER,
  BASELINE,
  MCP_SERVERS,
  WINDOW,
  overhead,
  type ModelId,
  type Setup,
} from '@/lib/tools/context-overhead';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]';
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const WORDS_PER_PAGE = 500;

const PRESETS: ReadonlyArray<{ label: string; setup: Setup }> = [
  { label: 'Fresh install', setup: { model: 'sonnet', claudeMdWords: 0, skills: 0, subagents: 0, mcp: [], toolSearch: true } },
  { label: 'Tidy setup', setup: { model: 'sonnet', claudeMdWords: 250, skills: 5, subagents: 2, mcp: ['context7'], toolSearch: true } },
  {
    label: 'Everything installed',
    setup: { model: 'sonnet', claudeMdWords: 2000, skills: 50, subagents: 10, mcp: MCP_SERVERS.map((s) => s.id), toolSearch: true },
  },
];

function Slider({
  id, label, value, min, max, step, onChange, hint,
}: {
  id: string; label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; hint: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[15px] font-medium text-[var(--ink)]">{label}</label>
        <output htmlFor={id} className="font-mono text-sm tabular-nums text-[var(--ink)]">{hint}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`mt-2 h-11 w-full cursor-pointer accent-[var(--acc)] ${ring}`}
      />
    </div>
  );
}

export function ContextCalculator() {
  const [setup, setSetup] = useState<Setup>(PRESETS[1].setup);
  const set = <K extends keyof Setup>(key: K, value: Setup[K]) => setSetup((s) => ({ ...s, [key]: value }));
  const result = useMemo(() => overhead(setup), [setup]);
  const extra = result.total - BASELINE[setup.model].tokens;
  const biggest = [...result.lines].filter((l) => l.id !== 'base').sort((a, b) => b.tokens - a.tokens)[0];
  const max = Math.max(...result.lines.map((l) => l.tokens));

  const advice = (() => {
    if (!setup.toolSearch) return 'Turn tool search back on. It is the largest single saving in the test.';
    if (!biggest || biggest.tokens === 0) return 'Nothing to trim. This is the smallest a session gets.';
    if (biggest.id === 'claude-md')
      return 'Your CLAUDE.md is the largest part you control. Move rules that apply to one folder into that folder, where they load only when Claude works there.';
    if (biggest.id === 'skills')
      return 'Your skills are the largest part you control. Each one costs about 88 tokens for its name and description, whether you use it or not.';
    if (biggest.id === 'mcp')
      return 'Your MCP servers are the largest part you control. Remove the ones you did not use this week.';
    return 'Your subagents are the largest part you control. Each one costs about 85 tokens for its description.';
  })();

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)]">
      <div className="glass rounded-xl p-6 sm:p-8">
        <div className="flex flex-wrap gap-2" aria-label="Start from an example">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setSetup(p.setup)}
              className={`rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--ink)] hover:border-[var(--acc)] hover:text-[var(--acc)] ${ring}`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-7 space-y-6">
          <div>
            <label htmlFor="calc-model" className="text-[15px] font-medium text-[var(--ink)]">Model</label>
            <select
              id="calc-model"
              value={setup.model}
              onChange={(e) => set('model', e.target.value as ModelId)}
              className={`mt-2 block h-11 w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-[15px] text-[var(--ink)] ${ring}`}
            >
              {(Object.keys(BASELINE) as ModelId[]).map((id) => (
                <option key={id} value={id}>{BASELINE[id].label}</option>
              ))}
            </select>
          </div>

          <Slider
            id="calc-md" label="CLAUDE.md length" min={0} max={5000} step={50}
            value={setup.claudeMdWords} onChange={(n) => set('claudeMdWords', n)}
            hint={`${fmt(setup.claudeMdWords)} words (about ${(setup.claudeMdWords / WORDS_PER_PAGE).toFixed(1)} pages)`}
          />
          <Slider
            id="calc-skills" label="Skills" min={0} max={50} step={1}
            value={setup.skills} onChange={(n) => set('skills', n)} hint={`${setup.skills}`}
          />
          <Slider
            id="calc-agents" label="Subagents" min={0} max={10} step={1}
            value={setup.subagents} onChange={(n) => set('subagents', n)} hint={`${setup.subagents}`}
          />

          <fieldset>
            <legend className="text-[15px] font-medium text-[var(--ink)]">MCP servers</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {MCP_SERVERS.map((s) => {
                const on = setup.mcp.includes(s.id);
                return (
                  <label
                    key={s.id}
                    className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 ${on ? 'border-[var(--acc)] bg-[var(--chip)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => set('mcp', on ? setup.mcp.filter((id) => id !== s.id) : [...setup.mcp, s.id])}
                      className="mt-1 h-4 w-4 accent-[var(--acc)]"
                    />
                    <span>
                      <span className="block text-[15px] text-[var(--ink)]">{s.label}</span>
                      <span className="block text-caption text-[var(--muted)]">
                        {s.what} · +{fmt(setup.toolSearch ? s.on : s.off)}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <label className="flex min-h-11 cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={setup.toolSearch}
              onChange={(e) => set('toolSearch', e.target.checked)}
              className="mt-1 h-4 w-4 accent-[var(--acc)]"
            />
            <span>
              <span className="block text-[15px] font-medium text-[var(--ink)]">Tool search is on</span>
              <span className="block text-caption text-[var(--muted)]">
                On by default. Claude loads a tool&rsquo;s full description only when it needs the tool.
              </span>
            </span>
          </label>
        </div>
      </div>

      <div className="glass h-fit rounded-xl p-6 sm:p-8 lg:sticky lg:top-24" aria-live="polite">
        <p className="text-sm text-[var(--muted)]">Used before you type</p>
        <p className="mt-1 font-display text-[44px] font-semibold leading-none tracking-[-0.035em] text-[var(--ink)]" data-testid="calc-total">
          {fmt(result.total)} <span className="text-lead font-normal text-[var(--muted)]">tokens</span>
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]">
          That is {(result.share * 100).toFixed(1)}% of the {fmt(WINDOW)}-token window. Your setup adds{' '}
          <strong>{fmt(extra)}</strong> on top of the {fmt(BASELINE[setup.model].tokens)} Claude Code uses by itself.
        </p>

        <ul className="mt-6 space-y-3">
          {result.lines.map((line) => (
            <li key={line.id}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="text-[var(--ink)]">{line.label}</span>
                <span className="font-mono tabular-nums text-[var(--ink)]">{fmt(line.tokens)}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--surface2)]">
                <div
                  className={`h-full rounded-full ${line.id === 'base' ? 'bg-[var(--muted)]' : 'bg-[var(--acc)]'}`}
                  style={{ width: `${max ? Math.max(line.tokens ? 1.5 : 0, (line.tokens / max) * 100) : 0}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-[var(--muted)]">
          Left for your work: about {fmt(result.usable)} tokens, after the {fmt(AUTOCOMPACT_BUFFER)} Claude Code keeps
          free to summarize a full conversation.
        </p>
        <p className="mt-5 rounded-lg bg-[var(--chip)] p-4 text-[15px] leading-relaxed text-[var(--ink)]">{advice}</p>
      </div>
    </div>
  );
}
