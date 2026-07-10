'use client';

import { m, useReducedMotion } from 'framer-motion';
import { skills } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Skills() {
  const reduced = useReducedMotion();

  return (
    <section id="skills" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label={skills.label} heading={skills.heading} />

        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {skills.groups.map((group) => (
            <m.article
              key={group.title}
              className="break-inside-avoid rounded-xl border border-edge bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_8px_40px_rgb(181_255_77/0.08)]"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="flex items-center gap-3 font-syne text-lg font-bold">
                <span aria-hidden="true">{group.icon}</span>
                {group.title}
              </h3>

              {group.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.tags.map((tag, i) => (
                    <m.li
                      key={tag}
                      className="rounded-full border border-edge bg-bg px-3 py-1 text-xs text-muted"
                      initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                    >
                      {tag}
                    </m.li>
                  ))}
                </ul>
              )}
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
