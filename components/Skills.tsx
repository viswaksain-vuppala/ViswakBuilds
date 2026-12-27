import type { CSSProperties } from 'react';
import Image from 'next/image';
import {
  CodeXml, PanelsTopLeft, Database, BrainCircuit, Layers, GitBranch, HardDrive,
  Table2, Terminal, Clapperboard, Network, Workflow, Boxes, Puzzle,
} from 'lucide-react';
import {
  SiNextdotjs, SiReact, SiTailwindcss, SiVercel, SiGit, SiGithub, SiNodedotjs,
  SiCss, SiThreedotjs, SiExpress, SiClaudecode, SiGithubcopilot, SiNetlify,
} from 'react-icons/si';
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
type Skill = (typeof skills.groups)[number]['tags'][number];

const logos = {
  Python: ['python', '#3776AB'],
  JavaScript: ['javascript', '#F0DB4F'],
  TypeScript: ['typescript', '#3178C6'],
  SQL: [Table2, '#60A5FA'],
  React: [SiReact, '#61DAFB'],
  'Next.js': [SiNextdotjs, '#FFFFFF'],
  HTML: ['html5', '#E34F26'],
  CSS: [SiCss, '#663399'],
  'Tailwind CSS': [SiTailwindcss, '#06B6D4'],
  'Three.js': [SiThreedotjs, '#FFFFFF'],
  'Node.js': [SiNodedotjs, '#5FA04E'],
  Express: [SiExpress, '#FFFFFF'],
  'Database management': [Database, '#38BDF8'],
  'Local storage': [HardDrive, '#2DD4BF'],
  'Claude Code': [SiClaudecode, '#D97757'],
  'GitHub Copilot': [SiGithubcopilot, '#FFFFFF'],
  'Prompt engineering': [Terminal, '#A78BFA'],
  'Higgsfield AI': [Clapperboard, '#CAFF00'],
  'VS Code': ['vscode', '#007ACC'],
  'Data structures': [Network, '#22D3EE'],
  Algorithms: [Workflow, '#A78BFA'],
  OOP: [Boxes, '#FBBF24'],
  'Problem solving': [Puzzle, '#34D399'],
  Git: [SiGit, '#F05032'],
  GitHub: [SiGithub, '#FFFFFF'],
  Netlify: [SiNetlify, '#00C7B7'],
  Vercel: [SiVercel, '#FFFFFF'],
} as const satisfies Record<Skill, readonly [unknown, string]>;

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
                {group.tags.map((tag) => {
                  const [Logo, color] = logos[tag];
                  return (
                    <li key={tag} className="skill" style={{ '--brand': color } as CSSProperties}>
                      {typeof Logo === 'string' ? (
                        <Image src={`/skills/${Logo}.svg`} alt="" width={16} height={16} />
                      ) : (
                        <Logo aria-hidden="true" />
                      )}
                      <span className="cursor-text">{tag}</span>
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
