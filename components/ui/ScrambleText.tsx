'use client';

import { useEffect, useRef } from 'react';
import { decodeDuration } from '@/lib/motion';

const glyphs = '!<>-_[]{}=+^?#';

export default function ScrambleText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    const node = ref.current!;
    const letters = node.querySelectorAll('i');
    let timer: number;
    function finish() {
      clearTimeout(timer);
      letters.forEach((el) => el.removeAttribute('data-glyph'));
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (reduced.matches) return;
      const start = performance.now();
      // Decode a narrow moving band. The actual letters determine the layout.
      function tick() {
        const progress = (performance.now() - start) / decodeDuration;
        if (progress >= 1) return finish();
        const pos = Math.floor(progress * letters.length);
        letters.forEach((el, i) => {
          if (i >= pos && i < pos + 3) {
            el.dataset.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
          } else if (el.hasAttribute('data-glyph')) el.removeAttribute('data-glyph');
        });
        timer = window.setTimeout(tick, 48);
      }
      tick();
    });
    observer.observe(node);
    reduced.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', finish);
      finish();
    };
  }, []);
  return (
    <span ref={ref} aria-hidden="true" className="decode">
      {text.split('').map((ch, i) => (ch === ' ' ? ch : <i key={i}>{ch}</i>))}
    </span>
  );
}
