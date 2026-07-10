'use client';

import { useEffect, useRef, useState } from 'react';
import { m, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const PROXIMITY = 100; // px around the element that starts the pull
const STRENGTH = 0.3; // fraction of pointer offset applied

/**
 * Wraps any element and pulls it toward the pointer when the pointer is
 * within 100px, springing back on exit. Disabled on touch devices and
 * under prefers-reduced-motion.
 */
export default function MagneticButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 14 });
  const y = useSpring(rawY, { stiffness: 180, damping: 14 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches && !reduced);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inZone =
        e.clientX > rect.left - PROXIMITY &&
        e.clientX < rect.right + PROXIMITY &&
        e.clientY > rect.top - PROXIMITY &&
        e.clientY < rect.bottom + PROXIMITY;

      if (inZone) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        rawX.set((e.clientX - cx) * STRENGTH);
        rawY.set((e.clientY - cy) * STRENGTH);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled, rawX, rawY]);

  return (
    <m.div ref={ref} style={{ x, y }} className={className}>
      {children}
    </m.div>
  );
}
