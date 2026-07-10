// ─────────────────────────────────────────────────────────────
// lib/data.ts — single source of truth for every word on the site.
// All copy, stats, dates and links are real facts about Viswak.
// Do not round numbers or invent achievements when editing.
// ─────────────────────────────────────────────────────────────

export type NavLink = { label: string; href: string; id: string };
export type SkillGroup = {
  icon: string;
  title: string;
  tags: string[];
};
export type Project = {
  number: string;
  name: string;
  subtitle: string;
  year: string;
  tags: string[];
  description: string;
  bullets: string[];
  demoUrl: string;
  demoHost: string;
  githubUrl?: string;
  tint: 'lime' | 'violet' | 'blue';
};
export type Certification = {
  issuer: string;
  year: string;
  badge: 'lime' | 'blue' | 'purple';
  title: string;
  meta: string;
  description: string;
};
export type TimelineEntry = {
  title: string;
  period: string;
  detail?: string;
  coursework?: string;
  current?: boolean;
};
export type ContactTile = {
  label: string;
  value: string;
  hoverText: string;
  href: string;
  icon: 'email' | 'linkedin' | 'github';
};

export const site = {
  brand: 'viswakbuilds',
  title: 'Viswak Sain Vuppala | viswakbuilds',
  description:
    'First-year CS(GenAI) student shipping full-stack AI products. Building at the intersection of generative AI and web development.',
  keywords: ['Viswak', 'viswakbuilds', 'Generative AI', 'Full Stack', 'React', 'Claude Code'],
  // Confirmed from the "Portfolio" link embedded in his resume PDF.
  url: 'https://viswakbuilds.niat.tech',
};

export const navLinks: NavLink[] = [
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const hero = {
  label: 'GENERATIVE AI • FULL STACK',
  nameLines: ['VISWAK', 'SAIN', 'VUPPALA'],
  subtext:
    'Building intelligent products at the intersection of AI engineering and full-stack development.',
  photoAlt:
    'Portrait of Viswak Sain Vuppala standing with arms crossed, wearing a checked shirt.',
  primaryCta: { label: 'View Projects', href: '#projects' },
  ghostCta: { label: 'Download Resume', href: '/resume.pdf' },
};

export const socials = {
  github: { label: 'GitHub', url: 'https://github.com/viswaksain-vuppala' },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/viswak-sain-vuppala-726a44365/',
  },
  email: { label: 'Email', address: 'Viswaksain18@gmail.com' },
};

export const skills = {
  label: 'TECHNICAL ARSENAL',
  heading: 'Built for the AI era.',
  groups: [
    {
      icon: '💻',
      title: 'Languages',
      tags: ['Python', 'JavaScript', 'SQL'],
    },
    {
      icon: '🧱',
      title: 'Frontend',
      tags: ['HTML', 'CSS', 'React JS', 'Responsive Web Apps', 'Authentication', 'State Management'],
    },
    {
      icon: '🤖',
      title: 'AI Tools',
      tags: ['Claude Code', 'GitHub Copilot', 'Higgsfield AI', 'Prompt Engineering'],
    },
    {
      icon: '📐',
      title: 'Core Concepts',
      tags: ['DSA', 'OOP', 'DBMS', 'Problem Solving'],
    },
    {
      icon: '🛠️',
      title: 'Dev Tools',
      tags: ['Git', 'GitHub', 'VS Code', 'Netlify'],
    },
  ] as SkillGroup[],
};

export const projectsSection = {
  label: 'SELECTED WORK',
  heading: "Products I've shipped.",
};

export const projects: Project[] = [
  {
    number: '01',
    name: 'Munafa',
    subtitle: 'AI-Powered Inventory & Procurement Copilot',
    year: '2026',
    tags: ['REACT', 'SUPABASE', 'CLAUDE AI', 'VERCEL'],
    description:
      'An inventory intelligence platform for small perishable-goods retailers — recommending what to reorder and when to mark stock down before it spoils, using demand forecasting and expiry-aware optimization. Claude AI turns the analytical output into plain-language procurement plans for non-technical shop owners. Built in 24 hours at the TakeOver\u201926 hackathon.',
    bullets: [
      'Reorder + expiry-aware markdown recommendations from real inventory logic',
      'Claude AI generates natural-language procurement explanations',
      'Multilingual, responsive dashboard — built in 24 hours at TakeOver\u201926',
    ],
    demoUrl: 'https://munafa-omega.vercel.app/?_vercel_share=7jkJXriHS38Q36kq4Qd7Ij3326pXfklp',
    demoHost: 'munafa-omega.vercel.app',
    githubUrl: 'https://github.com/ryoichiix/munafa',
    tint: 'lime',
  },
  {
    number: '02',
    name: 'Spice & Ember',
    subtitle: 'Smart Restaurant Ordering Platform',
    year: '2025',
    tags: ['REACT', 'CSS', 'NETLIFY', 'CLAUDE CODE'],
    description:
      'A digital ordering platform covering 30+ menu items across 5 categories, eliminating manual order-taking for a simulated hospitality business. Built in a 2-week sprint using Claude Code for accelerated development and AI-generated branding assets.',
    bullets: [
      '30+ menu items across 5 categories',
      'Built in 2-week cycle with Claude Code',
      'Live on Netlify, fully mobile-responsive',
    ],
    demoUrl: 'https://beamish-cocada-84459d.netlify.app/',
    demoHost: 'beamish-cocada-84459d.netlify.app',
    tint: 'blue',
  },
  {
    number: '03',
    name: 'Spendwise',
    subtitle: 'Personal Expense Intelligence Platform',
    year: '2025',
    tags: ['REACT', 'CHART.JS', 'STATE MANAGEMENT', 'NETLIFY'],
    description:
      'A personal finance tracker with 8+ expense categories, interactive Chart.js dashboards, and analytics-driven insights. Features secure authentication, persistent state, and real-time balance tracking.',
    bullets: [
      '8+ expense categories with visual breakdowns',
      'Secure auth + persistent data management',
      'Interactive spending trend charts',
    ],
    demoUrl: 'https://shimmering-halva-9a0b7f.netlify.app/',
    demoHost: 'shimmering-halva-9a0b7f.netlify.app',
    tint: 'violet',
  },
];

export const certificationsSection = {
  label: 'CREDENTIALS',
  heading: 'Trained by the best.',
};

export const certifications: Certification[] = [
  {
    issuer: 'Anthropic',
    year: '2026',
    badge: 'lime',
    title: 'AI Fluency + Claude 101 + Claude Code in Action',
    meta: '3 Courses Completed',
    description:
      'AI foundations, Claude API, prompt engineering, agentic coding with Claude Code.',
  },
  {
    issuer: 'Microsoft',
    year: '2026',
    badge: 'blue',
    title: 'GitHub Copilot Dev Days',
    meta: 'Hyderabad · Workshop',
    description: 'AI-assisted coding with GitHub Copilot and VS Code integrations.',
  },
  {
    issuer: 'BITS Pilani, Hyderabad',
    year: '2026',
    badge: 'purple',
    title: 'AI & Machine Learning Workshop',
    meta: '2-Day Intensive',
    description:
      'ML fundamentals, practical AI concepts, real-world problem-solving approaches.',
  },
];

export const educationSection = {
  label: 'EDUCATION',
  heading: 'Foundations, in progress.',
};

export const education: TimelineEntry[] = [
  {
    title: 'Aurora Deemed To Be University',
    period: '2025–Present',
    detail: 'B.Tech Computer Science Engineering (Generative AI) · Hyderabad',
    coursework: 'Coursework: DBMS · OOP · Python · Applied Generative AI',
    current: true,
  },
  {
    title: 'Class XII Intermediate',
    period: '2025',
    detail: 'Score: 97.3%',
  },
  {
    title: 'Class X CBSE',
    period: '2023',
    detail: 'Score: 88.8%',
  },
];

export const contact = {
  heading: "Let's build something", // trailing period rendered separately in lime
  subtext: 'Open to internships, collabs, and interesting problems.',
  bgWord: 'GET IN TOUCH',
  tiles: [
    {
      label: 'Email',
      value: 'Viswaksain18@gmail.com',
      hoverText: 'Send a message →',
      href: 'mailto:Viswaksain18@gmail.com',
      icon: 'email',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/viswak-sain-vuppala-726a44365',
      hoverText: 'Connect →',
      href: 'https://www.linkedin.com/in/viswak-sain-vuppala-726a44365/',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      value: 'github.com/viswaksain-vuppala',
      hoverText: 'See the code →',
      href: 'https://github.com/viswaksain-vuppala',
      icon: 'github',
    },
  ] as ContactTile[],
};

export const footer = {
  left: '© 2026 viswakbuilds · Crafted in Hyderabad',
  center: 'Built with Next.js · Deployed on Vercel',
  right: 'Back to top ↑',
};
