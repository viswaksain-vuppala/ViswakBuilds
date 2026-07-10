'use client';

import { footer } from '@/lib/data';

export default function Footer() {
  const backToTop = () => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-edge">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-8 text-center text-xs text-muted md:flex-row md:justify-between md:text-left">
        <p>{footer.left}</p>
        <p>{footer.center}</p>
        <button
          type="button"
          onClick={backToTop}
          className="transition-colors hover:text-accent"
        >
          {footer.right}
        </button>
      </div>
    </footer>
  );
}
