'use client';

import { m, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects, projectsSection } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

const tintClasses = {
  lime: 'from-accent/15',
  violet: 'from-[#7c5cff]/20',
  blue: 'from-[#38bdf8]/20',
} as const;

export default function Projects() {
  const reduced = useReducedMotion();

  return (
    <section id="projects" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label={projectsSection.label}
          heading={projectsSection.heading}
        />

        <div className="mt-20 space-y-28 md:space-y-36">
          {projects.map((project, idx) => {
            const flip = idx % 2 === 1;
            return (
              <m.article
                key={project.name}
                className="group relative"
                initial={reduced ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Giant background number — fades in on hover */}
                <span
                  className="pointer-events-none absolute -top-16 z-0 select-none font-syne text-[9rem] font-extrabold leading-none text-ink/[0.03] transition-colors duration-500 group-hover:text-ink/[0.08] md:-top-28 md:text-[16rem]"
                  style={flip ? { right: '-0.05em' } : { left: '-0.05em' }}
                  aria-hidden="true"
                >
                  {project.number}
                </span>

                <div className="relative z-10 grid items-center gap-10 md:grid-cols-12">
                  {/* Visual — typographic browser-frame mock linking to the live demo */}
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} live demo`}
                    className={`relative block md:col-span-7 ${
                      flip ? 'md:order-2' : ''
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl border border-edge bg-surface">
                      {/* Browser chrome */}
                      <div className="flex items-center gap-2 border-b border-edge px-4 py-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                        <span className="ml-3 truncate rounded-md bg-bg px-3 py-1 text-[10px] text-muted">
                          {project.demoHost}
                        </span>
                      </div>
                      {/* Typographic preview */}
                      <div
                        className={`grid-lines relative flex aspect-[16/10] flex-col justify-between bg-gradient-to-br ${tintClasses[project.tint]} to-transparent p-6 md:p-8`}
                      >
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-edge bg-bg/70 px-2.5 py-1 text-[10px] tracking-wider text-muted backdrop-blur-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div>
                          <p className="font-syne text-3xl font-extrabold leading-tight text-ink md:text-5xl">
                            {project.name}
                          </p>
                          <p className="mt-2 text-xs text-muted md:text-sm">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>
                      {/* Hover shimmer + slide-up pill */}
                      <span className="shimmer-border" aria-hidden="true" />
                      <span
                        className="absolute bottom-4 right-4 inline-flex translate-y-14 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-medium text-bg transition-transform duration-300 group-hover:translate-y-0"
                        aria-hidden="true"
                      >
                        View Project
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </a>

                  {/* Text column */}
                  <div className={`md:col-span-5 ${flip ? 'md:order-1' : ''}`}>
                    <p className="flex flex-wrap items-baseline gap-x-3 text-xs tracking-wider text-muted">
                      <span className="text-accent">{project.number}</span>
                      <span>{project.year}</span>
                    </p>
                    <h3 className="mt-3 font-syne text-3xl font-extrabold md:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm text-accent">{project.subtitle}</p>
                    <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
                      {project.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {project.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <span className="mt-1 text-accent" aria-hidden="true">
                            →
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
                      >
                        Live Demo
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
                        >
                          <FaGithub size={14} aria-hidden="true" />
                          View Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
