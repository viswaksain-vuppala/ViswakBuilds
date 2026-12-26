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
                  {cert.issuer}
                  <span className="ml-auto text-xs text-muted">{cert.year}</span>
                </p>
                <h3 className="mt-6 font-syne text-xl font-bold leading-tight">{cert.title}</h3>
                <p className="mt-3 text-xs uppercase tracking-wider text-accent">{cert.meta}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{cert.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
