import { Landmark } from 'lucide-react';
import { SiAnthropic } from 'react-icons/si';
import { FaMicrosoft } from 'react-icons/fa';
import { certifications, certificationsSection } from '@/lib/data';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const issuers = { anthropic: SiAnthropic, microsoft: FaMicrosoft, university: Landmark };

export default function Certifications() {
  return (
    <section id="certifications" className="section page-width">
      <SectionHeading {...certificationsSection} />
      <div className="grid gap-4 md:grid-cols-3">
        {certifications.map((cert) => {
          const Logo = issuers[cert.icon];
          return (
            <Reveal key={cert.title}>
              <article className="card relative isolate h-full overflow-hidden">
                <span className="holo" aria-hidden="true" />
                <p className="flex items-center gap-2 text-sm text-ink/90">
                  <Logo size={20} aria-hidden="true" className="shrink-0 text-accent" />
                  <span className="cursor-text">{cert.issuer}</span>
                  <span className="ml-auto cursor-text text-xs text-muted">{cert.year}</span>
                </p>
                <h3 className="mt-6 font-syne text-xl font-bold leading-tight"><span className="cursor-text">{cert.title}</span></h3>
                <p className="mt-3 text-xs uppercase tracking-wider text-accent"><span className="cursor-text">{cert.meta}</span></p>
                <p className="mt-4 text-sm leading-relaxed text-muted"><span className="cursor-text">{cert.description}</span></p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
