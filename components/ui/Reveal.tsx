'use client';

import { useEffect, useRef } from 'react';

export default function Reveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const node = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle('in-view', entry.isIntersecting);
      if (entry.isIntersecting) node.classList.add('revealed');
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`reveal ${className}`} ref={ref}>
      {children}
    </div>
  );
}
