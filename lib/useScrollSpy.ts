'use client';

import { useEffect, useState } from 'react';
import { navLinks } from './data';

export function useScrollSpy() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)!);
    let offsets: number[] = [];
    let end = Infinity;
    let frame = 0;
    function update() {
      frame = 0;
      const y = window.scrollY;
      const line = y + Math.max(72, window.innerHeight * 0.32);
      let index = offsets.length - 1;
      if (y < end - 2) {
        while (index >= 0 && offsets[index] > line) index--;
      }
      setActive(sections[index]?.id ?? '');
    }
    function measure() {
      offsets = sections.map((section) => section.getBoundingClientRect().top + window.scrollY);
      end = document.documentElement.scrollHeight - window.innerHeight;
      schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    sections.forEach((section) => observer.observe(section));
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
    };
  }, []);
  return active;
}
