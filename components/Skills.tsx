import { CodeXml, PanelsTopLeft, Database, BrainCircuit, Layers, GitBranch } from 'lucide-react';
import {
  SiTypescript,
  SiPython,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiGit,
  SiGithub,
  SiNodedotjs,
  SiJavascript,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { skills } from '@/lib/data';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const icons = {
  code: CodeXml,
  browser: PanelsTopLeft,
  database: Database,
  ai: BrainCircuit,
  layers: Layers,
  git: GitBranch,
};
const logos: Record<string, IconType> = {
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  'Next.js': SiNextdotjs,
  React: SiReact,
  'Tailwind CSS': SiTailwindcss,
  Vercel: SiVercel,
  Git: SiGit,
  GitHub: SiGithub,
  'Node.js': SiNodedotjs,
};

export default function Skills() {
  return (
    <section id="skills" className="section page-width">
      <SectionHeading {...skills} />
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map((group) => {
          const Icon = icons[group.icon];
          return (
            <article key={group.title} className="card">
              <h3 className="flex items-center gap-3 font-syne text-lg font-bold leading-tight">
                <Icon size={22} className="shrink-0 text-accent" aria-hidden="true" />
                {group.title}
              </h3>
              <ul className="tags">
                {group.tags.map((tag) => {
                  const Logo = logos[tag];
                  return (
                    <li key={tag}>
                      {Logo && <Logo aria-hidden="true" />}
                      {tag}
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
