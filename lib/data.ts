export const site = {
  brand: 'viswakbuilds',
  name: 'Viswak Sain Vuppala',
  title: 'Viswak Sain Vuppala — Full-Stack Developer & Generative AI Student',
  description:
    'Explore the web applications and AI tools I build as a computer science student in Hyderabad, from inventory planning to personal finance.',
  url: 'https://viswak-builds.vercel.app',
};

export const navLinks = [
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export const hero = {
  label: 'Generative AI • Full Stack',
  nameLines: ['VISWAK', 'SAIN', 'VUPPALA'],
  subtext: 'I build full-stack applications and AI-powered tools that solve everyday problems.',
  status: 'Open to internships',
  photoAlt: 'Viswak Sain Vuppala in a checked shirt with his arms crossed',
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
  label: 'Toolkit',
  heading: 'Technical skills.',
  groups: [
    { icon: 'code', title: 'Languages', tags: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
    {
      icon: 'browser',
      title: 'Frontend',
      tags: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'Three.js'],
    },
    {
      icon: 'database',
      title: 'Backend & data',
      tags: ['Node.js', 'Express', 'Database management', 'Local storage'],
    },
    {
      icon: 'ai',
      title: 'AI & developer tools',
      tags: ['Claude Code', 'GitHub Copilot', 'Prompt engineering', 'Higgsfield AI', 'VS Code'],
    },
    {
      icon: 'layers',
      title: 'CS fundamentals',
      tags: ['Data structures', 'Algorithms', 'OOP', 'Problem solving'],
    },
    {
      icon: 'git',
      title: 'Version control & deployment',
      tags: ['Git', 'GitHub', 'Netlify', 'Vercel'],
    },
  ] as const,
};

export const projectsSection = {
  label: 'Selected work',
  heading: 'Projects.',
};

export const projects = [
  {
    name: 'Munafa',
    subtitle: 'Inventory & procurement copilot',
    year: '2026',
    tags: ['JavaScript', 'Claude API', 'Vercel'] as const,
    description:
      'Small grocers need to know when to restock and when to cut prices. I built Munafa at TakeOver ’26 to turn sales patterns and expiry dates into daily ordering decisions.',
    detail:
      'A local demand model computes quantities and discounts. Claude explains the recommendations in four languages, with offline tips if the connection drops.',
    demoUrl: 'https://munafa-omega.vercel.app/',
    githubUrl: socials.github.url + '/munafa',
    image: '/projects/munafa.webp',
    alt: 'Munafa inventory dashboard showing expiry timelines, a milk discount and a butter reorder',
  },
  {
    name: 'Spice & Ember',
    subtitle: 'Restaurant ordering',
    year: '2025',
    tags: ['React', 'CSS', 'Netlify'] as const,
    description:
      'I built a mobile-friendly ordering flow for a simulated restaurant so diners can browse and order without waiting for a server.',
    detail:
      'The responsive menu organizes more than 30 items across five categories. I used Claude Code during the two-week build.',
    demoUrl: 'https://beamish-cocada-84459d.netlify.app/',
  },
  {
    name: 'Relay Relief',
    subtitle: 'Flood relief simulator',
    year: '2026',
    tags: ['JavaScript', 'Node.js', 'Vercel'] as const,
    description:
      'I built Relay Relief to explore how coordinators can get supplies across Hyderabad when flooding cuts off roads.',
    detail:
      'In the simulation, closing Musi Bridge adds six minutes to a medical delivery. Compare four dispatch strategies to see which requests still meet their deadlines.',
    demoUrl: 'https://relay-relief-ops.vercel.app/',
    githubUrl: socials.github.url + '/relay-relief',
    image: '/projects/relay-relief.webp',
    alt: 'Relay Relief simulation showing a Hyderabad delivery route and flood alerts',
  },
];

export const certificationsSection = {
  label: 'Certifications & workshops',
  heading: 'Courses & workshops.',
};

export const certifications = [
  {
    issuer: 'Anthropic',
    year: '2026',
    icon: 'anthropic',
    title: 'AI Fluency, Claude 101 & Claude Code in Action',
    meta: '3 courses completed',
    description: 'AI foundations, the Claude API, prompt engineering and agentic coding.',
  },
  {
    issuer: 'Microsoft',
    year: '2026',
    icon: 'microsoft',
    title: 'GitHub Copilot Dev Days',
    meta: 'Workshop · Hyderabad',
    description: 'AI-assisted development with GitHub Copilot and VS Code integrations.',
  },
  {
    issuer: 'BITS Pilani, Hyderabad',
    year: '2026',
    icon: 'university',
    title: 'AI & Machine Learning',
    meta: '2-day workshop',
    description:
      'Machine learning fundamentals and practical approaches to solving problems with AI.',
  },
] as const;

export const educationSection = {
  label: 'Academic timeline',
  heading: 'Education.',
};

export const education = [
  {
    title: 'Aurora Deemed To Be University',
    period: '2025–Present',
    detail: 'B.Tech Computer Science Engineering (Generative AI) · Hyderabad',
    coursework: 'Coursework: DBMS · OOP · Python · Applied Generative AI',
    current: true,
  },
  { title: 'Class XII Intermediate', period: '2025', detail: 'Score: 97.3%' },
  { title: 'Class X CBSE', period: '2023', detail: 'Score: 88.8%' },
];

export const contact = {
  heading: "Let's build something",
  subtext: 'Open to internships, collaborations and interesting problems.',
  bgWord: 'GET IN TOUCH',
  tiles: [
    {
      label: 'Email',
      value: socials.email.address,
      href: 'mailto:' + socials.email.address,
      icon: 'email',
    },
    {
      label: 'LinkedIn',
      value: 'Viswak Sain Vuppala',
      href: socials.linkedin.url,
      icon: 'linkedin',
    },
    { label: 'GitHub', value: '@viswaksain-vuppala', href: socials.github.url, icon: 'github' },
  ] as const,
};

export const footer = {
  left: 'viswakbuilds · Crafted in Hyderabad',
  center: 'Built with Next.js · Deployed on Vercel',
  right: 'Back to top',
};
