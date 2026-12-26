'use client';

import { useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, site } from '@/lib/data';
import { useScrollSpy } from '@/lib/useScrollSpy';

export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const active = useScrollSpy();

  useEffect(() => {
    const menu = dialog.current!;
    const desktop = matchMedia('(min-width: 768px)');
    const close = () => menu.close();
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  function links(mobile: boolean) {
    return navLinks.map((link) => (
      <li key={link.id}>
        <a
          href={'#' + link.id}
          className="nav-link"
          aria-current={active === link.id ? 'location' : undefined}
          onClick={mobile ? () => dialog.current?.close() : undefined}
        >
          {link.label}
        </a>
      </li>
    ));
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/[.08] bg-bg/85 backdrop-blur-md">
      <nav className="page-width flex h-16 items-center justify-between" aria-label="Primary">
        <a
          href="#top"
          className="py-3 font-syne text-lg font-bold tracking-tight"
          aria-label={site.brand + ' — back to top'}
        >
          {site.brand}
          <span className="caret-blink text-accent" aria-hidden="true">
            _
          </span>
        </a>
        <ul className="hidden gap-6 text-sm md:flex lg:gap-9">{links(false)}</ul>
        <button
          type="button"
          className="icon-button md:hidden"
          aria-haspopup="dialog"
          aria-controls="menu"
          aria-label="Open menu"
          onClick={(e) => {
            e.currentTarget.focus({ preventScroll: true });
            dialog.current?.showModal();
          }}
        >
          <Menu aria-hidden="true" />
        </button>
        <noscript>
          <style>{'nav button { display:none }'}</style>
          <a href="#projects" className="text-accent md:hidden">
            Projects ↓
          </a>
        </noscript>
      </nav>
      <dialog id="menu" ref={dialog} aria-label="Mobile navigation">
        <div className="page-width flex h-16 items-center justify-end">
          <button
            type="button"
            className="icon-button"
            aria-label="Close menu"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Sections">
          <ul className="flex min-h-[calc(100dvh-8rem)] flex-col items-center justify-center gap-1 font-syne text-3xl font-bold">
            {links(true)}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
