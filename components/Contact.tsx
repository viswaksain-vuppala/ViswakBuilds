'use client';

import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { contact } from '@/lib/data';
import ScrambleText from '@/components/ui/ScrambleText';
import MagneticButton from '@/components/ui/MagneticButton';

const icons = {
  email: Mail,
  linkedin: FaLinkedin,
  github: FaGithub,
} as const;

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden py-32 md:py-44"
    >
      {/* Giant faded word behind everything */}
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-syne text-[18vw] font-extrabold leading-none text-ink/5"
        aria-hidden="true"
      >
        {contact.bgWord}
      </span>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-syne text-[clamp(48px,8vw,96px)] font-extrabold leading-[1.02] tracking-tight">
          <ScrambleText text={contact.heading} />
          <span className="text-accent">.</span>
        </h2>
        <p className="mt-6 text-base text-muted md:text-lg">{contact.subtext}</p>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {contact.tiles.map((tile) => {
            const Icon = icons[tile.icon];
            const external = tile.href.startsWith('http');
            return (
              <MagneticButton key={tile.label}>
                <a
                  href={tile.href}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group block rounded-xl border border-edge bg-surface p-6 text-left transition-colors duration-300 hover:border-accent/60"
                >
                  <Icon
                    size={20}
                    className="text-accent"
                    aria-hidden="true"
                  />
                  <p className="mt-4 font-syne text-base font-bold">
                    {tile.label}
                  </p>
                  {/* Value ↔ hover-text swap */}
                  <span className="relative mt-1 block h-5 overflow-hidden text-xs">
                    <span className="block truncate text-muted transition-transform duration-300 group-hover:-translate-y-5">
                      {tile.value}
                    </span>
                    <span className="absolute inset-x-0 top-5 block text-accent transition-transform duration-300 group-hover:-translate-y-5">
                      {tile.hoverText}
                    </span>
                  </span>
                </a>
              </MagneticButton>
            );
          })}
        </div>
      </div>
    </section>
  );
}
