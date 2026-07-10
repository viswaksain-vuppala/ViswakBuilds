'use client';

import { m, useReducedMotion } from 'framer-motion';
import { certifications, certificationsSection } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

const badgeClasses = {
  lime: 'border-accent/40 bg-accent/10 text-accent',
  blue: 'border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]',
  purple: 'border-[#a78bfa]/40 bg-[#a78bfa]/10 text-[#a78bfa]',
} as const;

export default function Certifications() {
  const reduced = useReducedMotion();

  return (
    <section id="certifications" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label={certificationsSection.label}
          heading={certificationsSection.heading}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {certifications.map((cert, i) => (
            <m.article
              key={cert.title}
              className="group relative overflow-hidden rounded-xl border border-edge bg-surface p-6 transition-colors duration-300 hover:border-accent/40"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Holographic sheen on hover */}
              <span className="holo" aria-hidden="true" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${badgeClasses[cert.badge]}`}
                  >
                    {cert.issuer}
                  </span>
                  <span className="text-xs text-muted">{cert.year}</span>
                </div>

                <h3 className="mt-5 font-syne text-lg font-bold leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-xs uppercase tracking-wider text-accent">
                  {cert.meta}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {cert.description}
                </p>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
