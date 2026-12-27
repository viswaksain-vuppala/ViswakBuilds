import Image from 'next/image';
import { ArrowUpRight, Flame } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects, projectsSection } from '@/lib/data';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Tilt from './ui/Tilt';
import TechnologyBadge from './ui/TechnologyBadge';

type Project = (typeof projects)[number];
const external = { target: '_blank', rel: 'noopener noreferrer' };

function Preview({ project }: { project: Project }) {
  return (
    <a href={project.demoUrl} {...external} className="preview block min-w-0 rounded-xl">
      <Tilt>
        <div className="browser">
          <div className="flex items-center gap-1.5 border-b border-edge px-3 py-2.5 sm:px-4">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
            <span className="mx-auto truncate rounded-md bg-bg px-3 py-1 text-[10px] text-muted sm:text-xs">
              {new URL(project.demoUrl).hostname}
            </span>
            <ArrowUpRight size={15} aria-hidden="true" className="text-muted" />
          </div>
          <div className="relative aspect-[3/2] overflow-hidden">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.alt}
                width={1500}
                height={1000}
                sizes="(max-width: 899px) 94vw, (max-width: 1152px) 54vw, 630px"
                className="preview-art h-auto w-full"
              />
            ) : (
              <div className="preview-art ember">
                <Flame aria-hidden="true" strokeWidth={1.3} size={42} />
                <span className="font-syne font-extrabold">{project.name}</span>
                <span className="text-xs uppercase tracking-label">{project.subtitle}</span>
              </div>
            )}
            <span className="preview-badge">
              Live Demo <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
          <span className="shimmer-border" aria-hidden="true" />
        </div>
      </Tilt>
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section page-width">
      <SectionHeading {...projectsSection} />
      <div className="space-y-20 lg:space-y-28">
        {projects.map((project, index) => (
          <Reveal key={project.name}>
            <article className="project">
              <Preview project={project} />
              <div>
                <p className="flex items-center gap-3 text-xs tracking-wider text-muted">
                  <span className="cursor-text text-accent">0{index + 1}</span>
                  <span className="h-px w-8 bg-edge" />
                  <span className="cursor-text">{project.year}</span>
                </p>
                <h3 className="mt-3 font-syne text-3xl font-extrabold tracking-tight lg:text-4xl">
                  <span className="cursor-text">{project.name}</span>
                </h3>
                <p className="mt-2 text-sm text-accent"><span className="cursor-text">{project.subtitle}</span></p>
                <p className="mt-5 text-[15px] leading-relaxed text-ink/90">
                  <span className="cursor-text">{project.description}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted"><span className="cursor-text">{project.detail}</span></p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <TechnologyBadge key={tag} name={tag} />
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-x-6 text-sm font-medium">
                  <a href={project.demoUrl} {...external} className="project-link text-accent">
                    Live Demo <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  {project.githubUrl && (
                    <a href={project.githubUrl} {...external} className="project-link">
                      <FaGithub size={16} aria-hidden="true" /> View Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
