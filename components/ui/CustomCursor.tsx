'use client';

import { useEffect, useRef, useState } from 'react';

const INTERACTIVE =
  'a, button, [role="button"], input, select, textarea, label, summary';
const TEXTUAL = 'h1, h2, h3, h4, h5, h6, p, li, blockquote';

/**
 * Two-layer custom cursor:
 *  - 8px lime dot that tracks the pointer instantly
 *  - 32px ring that follows with a 0.08 lerp lag
 * Ring morphs: 48px filled circle over interactive elements,
 * 2×40px text bar over copy. Mounted only on hover-capable,
 * fine-pointer devices; touch users never see it.
 *
 * Transforms are applied to the outer .cursor-layer wrappers (no CSS
 * transition there, so tracking is instant); visual state classes are
 * toggled on the inner .cursor-dot / .cursor-ring elements, whose
 * transitions handle the morphs.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotLayerRef = useRef<HTMLDivElement>(null);
  const ringLayerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add('has-custom-cursor');

    const dotLayer = dotLayerRef.current;
    const ringLayer = ringLayerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dotLayer || !ringLayer || !dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;
    let visible = false;

    const setVisibility = (on: boolean) => {
      if (visible === on) return;
      visible = on;
      dot.classList.toggle('cursor-off', !on);
      ring.classList.toggle('cursor-off', !on);
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisibility(true);
      dotLayer.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      if (target.closest(INTERACTIVE)) {
        ring.classList.add('mode-button');
        ring.classList.remove('mode-text');
      } else if (target.closest(TEXTUAL)) {
        ring.classList.add('mode-text');
        ring.classList.remove('mode-button');
      } else {
        ring.classList.remove('mode-button', 'mode-text');
      }
    };

    const onLeave = () => setVisibility(false);
    const onEnter = () => setVisibility(true);

    const loop = () => {
      // 0.08 lerp — the ring drifts behind the dot.
      ringX += (mouseX - ringX) * 0.08;
      ringY += (mouseY - ringY) * 0.08;
      ringLayer.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringLayerRef} className="cursor-layer" aria-hidden="true">
        <div ref={ringRef} className="cursor-ring cursor-off" />
      </div>
      <div ref={dotLayerRef} className="cursor-layer" aria-hidden="true">
        <div ref={dotRef} className="cursor-dot cursor-off" />
      </div>
    </>
  );
}
