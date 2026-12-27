import Image from 'next/image';
import { ArrowDown, ArrowDownRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { hero, site, socials } from '@/lib/data';
import Backdrop from './Backdrop';
import MagneticButton from './ui/MagneticButton';
import Tilt from './ui/Tilt';
import Typewriter from './ui/Typewriter';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Backdrop />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg"
      />
      <div className="hero-wrap page-width relative">
        <div className="hero-grid">
          <p className="eyebrow"><span className="cursor-text">{hero.label}</span></p>
          <h1 aria-label={site.name} className="hero-name font-syne font-extrabold">
            {hero.nameLines.map((line) => (
              <span key={line}>
                <span>{line} </span>
              </span>
            ))}
          </h1>
          <div className="portrait">
            <Tilt degrees={4}>
              <div className="clip-notch bg-gradient-to-br from-accent via-accent/50 to-accent/10 p-[2px]">
                <div className="photo clip-notch relative overflow-hidden bg-surface">
                  <Image
                    src="/avatar.jpg"
                    alt={hero.photoAlt}
                    width={1000}
                    height={1250}
                    priority
                    sizes="(max-width: 699px) 160px, (max-width: 1152px) 22vw, (max-width: 1499px) 244px, 290px"
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </Tilt>
          </div>
          <div className="hero-intro">
            <Typewriter />
            <p className="mt-3 flex items-center gap-2 text-xs text-accent sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="cursor-text">{hero.status}</span>
            </p>
          </div>
        </div>
        <div className="hero-actions flex flex-wrap items-center gap-3">
          <MagneticButton href={hero.primaryCta.href} className="action bg-accent text-bg">
            {hero.primaryCta.label}
            <ArrowDownRight size={16} aria-hidden="true" />
          </MagneticButton>
          <MagneticButton
            href={hero.ghostCta.href}
            download
            className="action border border-ink/30 text-ink"
          >
            {hero.ghostCta.label}
            <Download size={15} aria-hidden="true" />
          </MagneticButton>
        </div>
        <div className="hero-social flex items-center gap-2 text-ink/80">
          <a
            href={socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub size={23} aria-hidden="true" />
          </a>
          <a
            href={socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin size={23} aria-hidden="true" />
          </a>
          <a href={`mailto:${socials.email.address}`} aria-label="Send an email">
            <Mail size={23} aria-hidden="true" />
          </a>
        </div>
      </div>
      <a href="#projects" className="scroll-cue" aria-label="Scroll to projects">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
