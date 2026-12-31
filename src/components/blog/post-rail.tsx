'use client';

import { useEffect, useState } from 'react';

export interface RailItem {
  id: string;
  text: string;
}

/**
 * "On this page" for blog posts, in the right margin on wide screens. Same
 * line rail as the docs TOC: it fills violet from the top to the section
 * being read.
 */
export function PostRail({ items }: { items: ReadonlyArray<RailItem> }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      let current = 0;
      headings.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= 140) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <aside className="post-rail" aria-label="On this page">
      <div className="post-rail-inner">
        <p className="post-rail-title">On this page</p>
        <ol
          className="post-rail-list"
          style={{ '--rail-fill': `${((active + 1) / items.length) * 100}%` } as React.CSSProperties}
        >
          {items.map((item, i) => (
            <li key={item.id}>
              <a href={`#${item.id}`} data-active={i === active ? 'true' : undefined}>
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
