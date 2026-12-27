import { CodeXml, PanelsTopLeft, Database, BrainCircuit, Layers, GitBranch } from 'lucide-react';
import { skills } from '@/lib/data';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import TechnologyBadge from './ui/TechnologyBadge';

const icons = {
  code: CodeXml,
  browser: PanelsTopLeft,
  database: Database,
  ai: BrainCircuit,
  layers: Layers,
  git: GitBranch,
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
                <span className="cursor-text">{group.title}</span>
              </h3>
              <ul className="tags">
                {group.tags.map((tag) => (
                  <TechnologyBadge key={tag} name={tag} />
                ))}
              </ul>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
