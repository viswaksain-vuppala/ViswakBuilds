'use client';

import { useRef } from 'react';
import { useMotionTemplate, useMotionValueEvent, useSpring } from 'framer-motion';
import { fineMotion, magnetSpring } from '@/lib/motion';

export default function MagneticButton({
  children,
  className,
  ...link
}: React.ComponentPropsWithoutRef<'a'>) {
  const x = useSpring(0, magnetSpring);
  const y = useSpring(0, magnetSpring);
  const enabled = useRef(false);
  const visual = useRef<HTMLSpanElement>(null);
  const transform = useMotionTemplate`translate3d(${x}px, ${y}px, 0)`;
  useMotionValueEvent(transform, 'change', (value) => {
    if (visual.current) visual.current.style.transform = value;
  });

  function reset() {
    enabled.current = false;
    x.set(0);
    y.set(0);
  }

  function focus() {
    enabled.current = false;
    x.jump(0);
    y.jump(0);
    visual.current?.style.removeProperty('transform');
  }

  return (
    <a
      {...link}
      className="inline-flex rounded-full"
      onPointerEnter={(e) => {
        enabled.current = e.pointerType === 'mouse' && matchMedia(fineMotion).matches;
      }}
      onPointerMove={(e) => {
        if (!enabled.current || e.currentTarget.matches(':focus-visible')) return;
        // The event target is the stationary anchor, so offsets remain local
        // even after scrolling or resizing. Only its visual child moves.
        const { offsetX, offsetY } = e.nativeEvent;
        x.set((offsetX / e.currentTarget.clientWidth - 0.5) * 8);
        y.set((offsetY / e.currentTarget.clientHeight - 0.5) * 4);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onFocus={focus}
    >
      <span ref={visual} className={`pointer-events-none ${className}`}>
        {children}
      </span>
    </a>
  );
}
