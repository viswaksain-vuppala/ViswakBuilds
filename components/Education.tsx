'use client';

import { m, useReducedMotion } from 'framer-motion';
import { education, educationSection } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Education() {
  const reduced = useReducedMotion();

  return (
    <section id="education" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label={educationSection.label}
          heading={educationSection.heading}
        />

        <ol className="mt-14 max-w-3xl border-l border-edge">
          {education.map((entry, i) => (
            <m.li
              key={entry.title}
              className="relative rounded-r-xl py-6 pl-8 pr-4 transition-colors duration-300 hover:bg-surface/70"
              initial={reduced ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Timeline dot */}
              <span
                className="absolute left-0 top-8 flex h-3 w-3 -translate-x-1/2"
                aria-hidden="true"
              >
                {entry.current && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                )}
                <span
                  className={`relative inline-flex h-3 w-3 rounded-full ${
                    entry.current ? 'bg-accent' : 'bg-edge'
                  }`}
                />
              </span>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-syne text-xl font-bold">{entry.title}</h3>
                <span
                  className={`text-xs tracking-wider ${
                    entry.current ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {entry.period}
                </span>
              </div>
              {entry.detail && (
                <p className="mt-2 text-sm text-muted">{entry.detail}</p>
              )}
              {entry.coursework && (
                <p className="mt-1.5 text-xs text-muted/80">{entry.coursework}</p>
              )}
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
