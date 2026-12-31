'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { claudeMdTokens } from '@/lib/tools/context-overhead';
import { LANGUAGES, ROLES, TONES, buildClaudeMd, wordCount, type GeneratorInput, type Target } from '@/lib/tools/claude-md-roles';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]';
const field = `mt-2 block w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-[15px] text-[var(--ink)] placeholder:text-[var(--muted)] placeholder:opacity-70 ${ring}`;
const labelClass = 'block text-[15px] font-medium text-[var(--ink)]';

function startFor(roleId: string, keep?: Partial<GeneratorInput>): GeneratorInput {
  const role = ROLES.find((r) => r.id === roleId) ?? ROLES[0];
  return {
    roleId: role.id,
    work: '',
    audience: '',
    tone: 'plain',
    language: 'en-us',
    ownRules: '',
    folders: '',
    target: 'claude-code',
    ...keep,
    always: [...role.always],
    never: [...role.never],
  };
}

function RuleList({
  legend, all, picked, onToggle,
}: { legend: string; all: string[]; picked: string[]; onToggle: (rule: string) => void }) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-2 space-y-1.5">
        {all.map((rule) => (
          <label key={rule} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5">
            <input type="checkbox" checked={picked.includes(rule)} onChange={() => onToggle(rule)} className="mt-1 h-4 w-4 shrink-0 accent-[var(--acc)]" />
            <span className="text-[15px] leading-snug text-[var(--ink)]">{rule}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ClaudeMdGenerator() {
  const [input, setInput] = useState<GeneratorInput>(() => startFor('teacher'));
  const [copied, setCopied] = useState(false);
  const role = ROLES.find((r) => r.id === input.roleId) ?? ROLES[0];
  const set = <K extends keyof GeneratorInput>(key: K, value: GeneratorInput[K]) => setInput((s) => ({ ...s, [key]: value }));
  const toggle = (key: 'always' | 'never', rule: string) =>
    setInput((s) => ({ ...s, [key]: s[key].includes(rule) ? s[key].filter((r) => r !== rule) : [...s[key], rule] }));

  const text = useMemo(() => buildClaudeMd(input), [input]);
  const words = wordCount(text);
  const isFile = input.target === 'claude-code';

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    trackEvent('tool_claude_md_copy', { role: input.roleId, target: input.target, words });
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CLAUDE.md';
    a.click();
    URL.revokeObjectURL(url);
    trackEvent('tool_claude_md_download', { role: input.roleId, words });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="glass space-y-6 rounded-xl p-6 sm:p-8">
        <fieldset>
          <legend className={labelClass}>1. What is your job?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {ROLES.map((r) => {
              const on = r.id === input.roleId;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setInput((s) => startFor(r.id, { work: s.work, audience: s.audience, tone: s.tone, language: s.language, ownRules: s.ownRules, folders: s.folders, target: s.target }))}
                  className={`min-h-11 rounded-full border px-4 text-sm ${on ? 'border-[var(--acc)] bg-[var(--chip)] font-medium text-[var(--acc)]' : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--acc)]'} ${ring}`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor="gen-work" className={labelClass}>2. What do you work on?</label>
          <input id="gen-work" className={field} value={input.work} maxLength={200} onChange={(e) => set('work', e.target.value)} placeholder={role.workPlaceholder} />
        </div>
        <div>
          <label htmlFor="gen-audience" className={labelClass}>3. Who reads your work?</label>
          <input id="gen-audience" className={field} value={input.audience} maxLength={200} onChange={(e) => set('audience', e.target.value)} placeholder={role.audiencePlaceholder} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="gen-tone" className={labelClass}>4. Tone</label>
            <select id="gen-tone" className={`${field} h-11 py-0`} value={input.tone} onChange={(e) => set('tone', e.target.value as GeneratorInput['tone'])}>
              {TONES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="gen-language" className={labelClass}>Language</label>
            <select id="gen-language" className={`${field} h-11 py-0`} value={input.language} onChange={(e) => set('language', e.target.value as GeneratorInput['language'])}>
              {LANGUAGES.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
            </select>
          </div>
        </div>

        <RuleList legend="5. Claude should always" all={role.always} picked={input.always} onToggle={(r) => toggle('always', r)} />
        <RuleList legend="6. Claude should never" all={role.never} picked={input.never} onToggle={(r) => toggle('never', r)} />

        <div>
          <label htmlFor="gen-own" className={labelClass}>7. Your own rules <span className="font-normal text-[var(--muted)]">(optional, one per line)</span></label>
          <textarea id="gen-own" rows={3} maxLength={1500} className={field} value={input.ownRules} onChange={(e) => set('ownRules', e.target.value)} placeholder="Use metric units." />
        </div>

        <fieldset>
          <legend className={labelClass}>8. Where will you use it?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {([
              ['claude-code', 'Claude Code', 'A CLAUDE.md file in your project folder'],
              ['project', 'The Claude app', 'Instructions for a Project, no install'],
            ] as Array<[Target, string, string]>).map(([id, name, what]) => (
              <label key={id} className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 ${input.target === id ? 'border-[var(--acc)] bg-[var(--chip)]' : 'border-[var(--line)] bg-[var(--surface)]'}`}>
                <input type="radio" name="gen-target" checked={input.target === id} onChange={() => set('target', id)} className="mt-1 h-4 w-4 accent-[var(--acc)]" />
                <span>
                  <span className="block text-[15px] text-[var(--ink)]">{name}</span>
                  <span className="block text-caption text-[var(--muted)]">{what}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {isFile && (
          <div>
            <label htmlFor="gen-folders" className={labelClass}>9. Where things are <span className="font-normal text-[var(--muted)]">(optional, one per line)</span></label>
            <textarea id="gen-folders" rows={3} maxLength={1500} className={field} value={input.folders} onChange={(e) => set('folders', e.target.value)} placeholder={'drafts/ holds work in progress\nfinal/ holds what I have sent'} />
          </div>
        )}
      </div>

      <div className="h-fit lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--acc)_35%,var(--line))] bg-[var(--surface)]">
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--line)] px-4 py-2.5">
            <span className="font-mono text-sm text-[var(--ink)]">{isFile ? 'CLAUDE.md' : 'Project instructions'}</span>
            <span className="text-caption text-[var(--muted)]" data-testid="gen-size">
              {words} words{isFile ? `, about ${claudeMdTokens(words).toLocaleString('en-US')} tokens` : ''}
            </span>
            <span className="ml-auto flex gap-2">
              {isFile && (
                <button type="button" onClick={download} className={`btn-secondary inline-flex h-9 items-center gap-1.5 px-3 text-xs font-medium ${ring}`}>
                  <Download aria-hidden="true" className="h-3.5 w-3.5" /> Download
                </button>
              )}
              <button type="button" onClick={copy} className={`btn-primary inline-flex h-9 items-center gap-1.5 px-3 text-xs font-medium ${ring}`}>
                {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </span>
          </div>
          <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-[13.5px] leading-relaxed text-[var(--ink)]" data-testid="gen-output" tabIndex={0}>
            {text}
          </pre>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {isFile
            ? 'Save this as CLAUDE.md in the top folder of your project. Claude Code reads it at the start of every session.'
            : 'In the Claude app, open a Project, find its instructions, and paste this in. Every chat in that Project follows it.'}
        </p>
      </div>
    </div>
  );
}
