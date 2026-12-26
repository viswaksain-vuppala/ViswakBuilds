'use client';

import { useEffect, useRef } from 'react';
import { fineMotion } from '@/lib/motion';

const interactive = 'a, button, [role="button"], summary';
const native = 'input, textarea, select, label, [contenteditable], iframe, dialog';
const selectable = 'p, h1, h2, h3, h4, li, blockquote, code, [data-text]';

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = matchMedia(fineMotion);
    const root = document.documentElement;
    const point = dot.current!;
    const outline = ring.current!;
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0;
    let frame = 0,
      last = 0,
      slowFrames = 0;
    let visible = false,
      disabled = false;
    let target: Element | null = null;
    const position = (a: number, b: number) => `translate3d(${a}px,${b}px,0)`;

    // Native text selection only hides these two layers. Toggling the
    // root cursor on every text boundary would restyle the entire page.
    function conceal() {
      if (!visible) return;
      visible = false;
      point.hidden = outline.hidden = true;
      outline.classList.remove('pressed');
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function hide() {
      conceal();
      root.classList.remove('custom-pointer');
    }

    function follow(now: number) {
      frame = 0;
      const elapsed = Math.max(0, now - last);
      last = now;
      slowFrames = elapsed > 55 ? slowFrames + 1 : 0;
      if (slowFrames >= 8) {
        disabled = true;
        hide();
        return;
      }
      const ease = 1 - Math.exp(-elapsed / 30);
      rx += (x - rx) * ease;
      ry += (y - ry) * ease;
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.15) {
        frame = requestAnimationFrame(follow);
      } else {
        rx = x;
        ry = y;
      }
      outline.style.transform = position(rx, ry);
    }

    let useNative = false;
    function move(event: PointerEvent) {
      if (
        disabled ||
        !media.matches ||
        event.pointerType !== 'mouse' ||
        !(event.target instanceof Element)
      ) {
        hide();
        return;
      }
      if (target !== event.target) {
        target = event.target;
        const action = target.closest(interactive);
        useNative = !!target.closest(native) || (!action && !!target.closest(selectable));
        outline.classList.toggle('interactive', !!action);
      }
      if (useNative) return target.closest(native) ? hide() : conceal();
      x = event.clientX;
      y = event.clientY;
      point.style.transform = position(x, y);
      if (!visible) {
        rx = x;
        ry = y;
        outline.style.transform = position(x, y);
        visible = true;
        point.hidden = outline.hidden = false;
        root.classList.add('custom-pointer');
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(follow);
      }
    }

    const down = () => {
      if (visible) outline.classList.add('pressed');
    };
    const up = () => outline.classList.remove('pressed');
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    media.addEventListener('change', hide, options);
    window.addEventListener('pointermove', move, options);
    window.addEventListener('pointerover', move, options);
    window.addEventListener('pointerdown', down, options);
    window.addEventListener('pointerup', up, options);
    window.addEventListener('pointercancel', hide, options);
    window.addEventListener('blur', hide, options);
    document.addEventListener('visibilitychange', hide, options);
    root.addEventListener('pointerleave', hide, options);
    return () => {
      hide();
      controller.abort();
    };
  }, []);

  return (
    <>
      <div ref={ring} hidden className="cursor-layer cursor-ring" aria-hidden="true" />
      <div ref={dot} hidden className="cursor-layer cursor-dot" aria-hidden="true" />
    </>
  );
}
