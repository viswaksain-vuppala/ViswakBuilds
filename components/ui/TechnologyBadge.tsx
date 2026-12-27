import type { CSSProperties } from 'react';
import Image from 'next/image';
import {
  Database, HardDrive,
  Table2, Terminal, Clapperboard, Network, Workflow, Boxes, Puzzle,
} from 'lucide-react';
import {
  SiNextdotjs, SiReact, SiTailwindcss, SiVercel, SiGit, SiGithub, SiNodedotjs,
  SiCss, SiThreedotjs, SiExpress, SiClaude, SiClaudecode, SiGithubcopilot, SiNetlify,
} from 'react-icons/si';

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
  'Claude API': [SiClaude, '#D97757'],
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
} as const;

export type Technology = keyof typeof logos;

export default function TechnologyBadge({ name }: { name: Technology }) {
  const [Logo, color] = logos[name];
  return (
    <li className="skill" style={{ '--brand': color } as CSSProperties}>
      {typeof Logo === 'string' ? (
        <Image src={`/skills/${Logo}.svg`} alt="" width={16} height={16} />
      ) : (
        <Logo aria-hidden="true" />
      )}
      <span>{name}</span>
    </li>
  );
}
