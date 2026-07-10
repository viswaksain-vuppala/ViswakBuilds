'use client';

import { m, useReducedMotion } from 'framer-motion';

/**
 * Mask-wipe reveal: content slides up from behind an overflow-hidden
 * clip when it enters the viewport. Skipped under reduced motion.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <span className={`block overflow-hidden ${className ?? ''}`}>
      <m.span
        className="block"
        initial={reduced ? false : { y: '110%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.span>
    </span>
  );
}
