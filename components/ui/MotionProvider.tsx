'use client';

import { LazyMotion, domAnimation } from 'framer-motion';

/**
 * Loads Framer Motion's dom-animation feature bundle lazily.
 * Every animated component in the tree uses `m.*` (not `motion.*`)
 * so the initial JS payload stays small.
 */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
