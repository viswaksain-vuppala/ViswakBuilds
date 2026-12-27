import { Mail, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { contact } from '@/lib/data';
import ScrambleText from './ui/ScrambleText';
import CopyEmail from './ui/CopyEmail';

const icons = { email: Mail, linkedin: FaLinkedin, github: FaGithub };

export default function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden text-center">
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-syne text-[15vw] font-extrabold leading-none text-ink/[.035]"
        aria-hidden="true"
      >
        {contact.bgWord}
      </span>
      <div className="page-width relative">
        <h2
          aria-label={contact.heading + '.'}
          className="mx-auto max-w-4xl font-syne text-[clamp(1.5rem,7.8vw,5.5rem)] font-extrabold leading-[1.08] tracking-tight"
        >
          <ScrambleText text={contact.heading} />
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </h2>
        <p className="mt-6 text-base text-muted md:text-lg"><span className="cursor-text">{contact.subtext}</span></p>
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 text-left md:grid-cols-3">
          {contact.tiles.map((tile) => {
            const Icon = icons[tile.icon];
            return (
              <a
                key={tile.label}
                href={tile.href}
                className="card group"
                {...(tile.icon !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <div className="flex items-center gap-3 font-syne text-lg font-bold">
                  <Icon className="text-accent" size={21} aria-hidden="true" />
                  {tile.label}
                  <ArrowUpRight
                    size={18}
                    className="ml-auto text-muted group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <span
                  id={tile.icon}
                  className="mt-3 block text-sm text-muted [overflow-wrap:anywhere] group-hover:text-ink"
                >
                  {tile.value}
                </span>
              </a>
            );
          })}
        </div>
        <CopyEmail />
      </div>
    </section>
  );
}
