'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { hero, socials } from '@/lib/data';
import MagneticButton from '@/components/ui/MagneticButton';

const ParticleField = dynamic(() => import('@/components/ParticleField'), {
  ssr: false,
});

const TYPE_DELAY = 900; // ms before typing starts
const TYPE_SPEED = 18; // ms per character

// Below xl (1280px): name and photo stack, so the name gets the full
// content column to itself — this clamp was verified against the real
// Syne-800 glyph widths for that case (see the Hero rewrite from
// earlier in this build).
//
// At xl+: photo sits beside the FULL 3-line name, height-locked to it
// via flex stretch. That couples name width AND photo width to the
// same font-size, so the safe ceiling is lower — measured at 94px flat
// (not vw-scaled) to keep ~127px of margin at the tightest point
// (1280px viewport, where the max-w-6xl container has just capped).
const NAME_SIZE = 'text-[clamp(34px,9vw,124px)] xl:text-[94px]';

export default function Hero() {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState('');
  const { scrollY } = useScroll();
  const cueOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  useEffect(() => {
    if (reduced) {
      setTyped(hero.subtext);
      return;
    }
    let i = 0;
    let interval: number | undefined;
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        i += 1;
        setTyped(hero.subtext.slice(0, i));
        if (i >= hero.subtext.length && interval) {
          window.clearInterval(interval);
        }
      }, TYPE_SPEED);
    }, TYPE_DELAY);
    return () => {
      window.clearTimeout(timeout);
      if (interval) window.clearInterval(interval);
    };
  }, [reduced]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Particle backdrop */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <ParticleField />
      </div>
      {/* Bottom fade into the page background */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-b from-transparent to-bg"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-28">
        <m.p
          className="text-xs font-medium uppercase tracking-label text-accent"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {hero.label}
        </m.p>

        {/* Text left, photo right from xl (1280px) up. Below that there's
            no safe way to fit a name this size beside a height-matched
            photo, so they stack — name first, photo below. */}
        <div className="mt-6 flex flex-col items-start gap-8 xl:flex-row xl:items-stretch xl:justify-between">
          <h1
            className={`font-syne font-extrabold leading-[0.95] tracking-[-0.03em] ${NAME_SIZE}`}
          >
            {hero.nameLines.map((line, i) => (
              <span key={line} className="block overflow-y-hidden">
                <m.span
                  className="block"
                  initial={reduced ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.25 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </h1>

          {/* Fixed, modest size while stacked; at xl+ the width unlocks
              and is driven purely by aspect-ratio against the stretched
              height, so it always matches the name block exactly —
              no hand-tuned breakpoint sizing to get wrong. */}
          <m.div
            className="w-40 shrink-0 sm:w-48 xl:h-auto xl:w-auto xl:aspect-[4/5] xl:self-stretch"
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block h-full [filter:drop-shadow(0_0_22px_rgb(181_255_77/0.2))]">
              <span className="clip-notch block h-full bg-gradient-to-br from-accent/80 via-accent/30 to-transparent p-[2px]">
                <span className="clip-notch block h-full overflow-hidden bg-surface">
                  <Image
                    src="/avatar.jpg"
                    alt={hero.photoAlt}
                    width={1000}
                    height={1250}
                    priority
                    sizes="(max-width: 639px) 160px, (max-width: 1279px) 192px, 220px"
                    className="h-full w-full object-cover"
                  />
                </span>
              </span>
            </span>
          </m.div>
        </div>

        <p className="mt-8 max-w-xl text-base text-muted md:text-lg">
          <span className="sr-only">{hero.subtext}</span>
          <span aria-hidden="true">
            {typed}
            <span className="caret-blink ml-0.5 text-accent">▌</span>
          </span>
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton>
            <a
              href={hero.primaryCta.href}
              className="inline-block rounded-full bg-accent px-7 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.03]"
            >
              {hero.primaryCta.label}
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href={hero.ghostCta.href}
              download
              className="inline-block rounded-full border border-edge px-7 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {hero.ghostCta.label}
            </a>
          </MagneticButton>
        </div>

        <div className="mt-12 flex items-center gap-5 text-muted">
          <a
            href={socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="transition-colors hover:text-accent"
          >
            <FaGithub size={20} aria-hidden="true" />
          </a>
          <a
            href={socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="transition-colors hover:text-accent"
          >
            <FaLinkedin size={20} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${socials.email.address}`}
            aria-label="Send an email"
            className="transition-colors hover:text-accent"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Scroll cue — fades out over the first 200px of scroll */}
      <m.a
        href="#skills"
        style={{ opacity: cueOpacity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted"
        aria-label="Scroll to Skills section"
      >
        <ArrowDown
          size={20}
          className="animate-bounce motion-reduce:animate-none"
          aria-hidden="true"
        />
      </m.a>
    </section>
  );
}
