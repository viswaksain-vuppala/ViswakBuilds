'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#';
const DURATION = 600; // ms
const STEP = 20; // ms per frame

/**
 * Terminal-style decode: when the element scrolls into view, characters
 * flicker through random glyphs and resolve left-to-right over 600ms.
 * Screen readers get the plain string; reduced-motion users get it
 * rendered instantly with no scramble.
 */
export default function ScrambleText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduced = useReducedMotion();
  // SSR-safe: render the real text until the effect kicks in.
  const [display, setDisplay] = useState(text);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || reduced || started.current) return;
    started.current = true;

    const totalSteps = Math.ceil(DURATION / STEP);
    let step = 0;

    const id = window.setInterval(() => {
      step += 1;
      const progress = step / totalSteps;
      const resolved = Math.floor(progress * text.length);

      let out = '';
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i];
        if (ch === ' ' || i < resolved) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(out);

      if (step >= totalSteps) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, STEP);

    return () => window.clearInterval(id);
  }, [inView, reduced, text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
