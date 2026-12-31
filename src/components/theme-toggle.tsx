'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const ref = useRef<HTMLButtonElement>(null);
  const isDark = mounted && resolvedTheme === 'dark';

  /**
   * Day turns to night from the button outward: the new theme is revealed
   * through a growing circle (View Transitions). Browsers without it, and
   * readers who ask for less motion, get the plain switch.
   */
  const flip = () => {
    const next = isDark ? 'light' : 'dark';
    const root = document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof document.startViewTransition !== 'function' || still || !ref.current) {
      setTheme(next);
      return;
    }
    const r = ref.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.style.setProperty('--sweep-x', `${x}px`);
    root.style.setProperty('--sweep-y', `${y}px`);
    root.style.setProperty('--sweep-r', `${reach}px`);
    root.classList.add('theme-sweep');
    const transition = document.startViewTransition(() => {
      root.classList.toggle('dark', next === 'dark');
      root.classList.toggle('light', next === 'light');
      root.style.colorScheme = next;
      setTheme(next);
    });
    transition.finished.finally(() => root.classList.remove('theme-sweep'));
  };
  const label = mounted ? (isDark ? 'dark' : 'light') : 'theme';

  return (
    <button
      ref={ref}
      type="button"
      onClick={flip}
      aria-label={mounted ? `Theme: ${label}. Switch to ${isDark ? 'light' : 'dark'}` : 'Switch light or dark'}
      className={`btn-secondary h-10 px-3.5 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] ${className}`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <circle cx="7" cy="7" r="5.5" />
        <path d="M7 1.5 A5.5 5.5 0 0 1 7 12.5 Z" fill="currentColor" />
      </svg>
      <span className="min-w-[4ch] text-left">{label}</span>
    </button>
  );
}
