'use client';

import { useRef } from 'react';
import { fineMotion } from '@/lib/motion';

export default function Tilt({
  children,
  className,
  degrees = 2,
}: {
  children: React.ReactNode;
  className?: string;
  degrees?: number;
}) {
  const enabled = useRef(false);
  function reset(element: HTMLDivElement) {
    enabled.current = false;
    element.style.removeProperty('--rx');
    element.style.removeProperty('--ry');
    element.style.removeProperty('--light');
  }
  return (
    <div
      className={`tilt ${className ?? ''}`}
      onPointerEnter={(e) => {
        enabled.current = e.pointerType === 'mouse' && matchMedia(fineMotion).matches;
      }}
      onPointerMove={(e) => {
        if (!enabled.current) return;
        const el = e.currentTarget;
        const { offsetX, offsetY } = e.nativeEvent;
        const x = (2 * offsetX) / el.clientWidth - 1;
        const y = (2 * offsetY) / el.clientHeight - 1;
        el.style.setProperty('--rx', -y * degrees + 'deg');
        el.style.setProperty('--ry', x * degrees + 'deg');
        el.style.setProperty('--light', x * 45 + '%');
      }}
      onPointerLeave={(e) => reset(e.currentTarget)}
      onPointerCancel={(e) => reset(e.currentTarget)}
    >
      <div className="tilt-surface">{children}</div>
    </div>
  );
}
