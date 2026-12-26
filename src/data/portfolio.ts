export type NavLink = {
  id: string
  label: string
  href: string
}

export const profile = {
  name: 'Jordan Vale',
  shortName: 'JV',
  role: 'Full-Stack Developer',
  email: 'hello@jordanvale.dev',
  location: 'Austin, TX',
  availability: 'Available for freelance · Q1 2027',
  socials: [
    { label: 'GitHub', href: 'https://github.com', handle: 'your-handle', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com', handle: 'in/your-handle', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com', handle: '@your-handle', icon: 'x' },
  ],
} as const

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const techStack = ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'AWS'] as const

export const marqueeItems = [
  'Full-stack engineering',
  'React & TypeScript',
  'Node.js',
  'Product thinking',
  'Accessibility',
  'Open source',
  'Design systems',
  'Ship it',
] as const

export type ProjectCategory = 'SaaS' | 'Open Source' | 'Dev Tools'
export type ArtVariant = 'nimbus' | 'pulse' | 'gitfit' | 'tempo'

export type Project = {
  number: string
  title: string
  year: string
  role: string
  categories: ProjectCategory[]
  description: string
  metrics: { value: string; label: string }[]
  stack: string[]
  liveUrl: string
  repoUrl: string
  art: ArtVariant
  coverClass: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'Nimbus',
    year: '2025',
    role: 'Lead full-stack engineer',
    categories: ['SaaS'],
    description:
      'An AI meeting assistant that turns messy calls into crisp, shareable action items. I designed the real-time transcription pipeline and built the dashboard from zero to launch.',
    metrics: [
      { value: '20k+', label: 'meetings summarized' },
      { value: '−62%', label: 'time to recap' },
    ],
    stack: ['Next.js', 'TypeScript', 'Node', 'PostgreSQL', 'Whisper', 'Redis'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    art: 'nimbus',
    coverClass: 'bg-lemon',
    featured: true,
  },
  {
    number: '02',
    title: 'Pulseboard',
    year: '2024',
    role: 'Founder & developer',
    categories: ['SaaS', 'Dev Tools'],
    description:
      'Lightweight, real-time analytics for indie developers. Sub-second dashboards powered by WebSockets and a columnar store — no cookie banners, no bloat.',
    metrics: [
      { value: '<120ms', label: 'p95 query time' },
      { value: '99.9%', label: 'uptime' },
    ],
    stack: ['React', 'tRPC', 'ClickHouse', 'WebSockets', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    art: 'pulse',
    coverClass: 'bg-sky',
  },
  {
    number: '03',
    title: 'GitFit',
    year: '2024',
    role: 'Creator & maintainer',
    categories: ['Dev Tools', 'Open Source'],
    description:
      'A CLI and web report that turns your GitHub activity into a weekly fitness check-up. Built for teams who want honest, low-ego engineering retrospectives.',
    metrics: [
      { value: '1.4k', label: 'GitHub stars' },
      { value: '40+', label: 'contributors' },
    ],
    stack: ['Node.js', 'TypeScript', 'Ink', 'GitHub API', 'Vite'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    art: 'gitfit',
    coverClass: 'bg-lime',
  },
  {
    number: '04',
    title: 'Tempo',
    year: '2023',
    role: 'Creator',
    categories: ['Open Source'],
    description:
      'An offline-first focus timer and task list that respects your attention. Installable PWA, keyboard-first, and zero accounts required.',
    metrics: [
      { value: '8k+', label: 'weekly sessions' },
      { value: '100', label: 'Lighthouse score' },
    ],
    stack: ['React', 'IndexedDB', 'Vite', 'Workbox', 'Zustand'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    art: 'tempo',
    coverClass: 'bg-tangerine',
  },
]

export const currentFacts = [
  { icon: 'briefcase', text: 'Senior Full-stack Engineer @ Northstar Labs' },
  { icon: 'pin', text: 'Based in Austin, TX · Remote-friendly' },
  { icon: 'sparkle', text: 'Deep in: AI tooling, DX & design systems' },
] as const

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'code',
    colorClass: 'bg-brand',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Accessibility'],
  },
  {
    title: 'Backend',
    icon: 'db',
    colorClass: 'bg-lemon',
    items: ['Node.js', 'PostgreSQL', 'Prisma', 'tRPC', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    colorClass: 'bg-sky',
    items: ['AWS', 'Docker', 'GitHub Actions', 'Terraform', 'Vercel'],
  },
  {
    title: 'Craft & Testing',
    icon: 'craft',
    colorClass: 'bg-lime',
    items: ['Vitest', 'Playwright', 'Figma', 'Design systems', 'Web performance'],
  },
] as const

export type Role = {
  period: string
  role: string
  company: string
  location: string
  points: string[]
  stack: string[]
}

export const roles: Role[] = [
  {
    period: '2023 — Present',
    role: 'Senior Full-stack Engineer',
    company: 'Northstar Labs',
    location: 'Austin, TX (Remote)',
    points: [
      'Led the rebuild of our flagship analytics dashboard with React, Node, and PostgreSQL, cutting time-to-insight by 62%.',
      'Shipped an AI meeting-notes pipeline from prototype to production, now used by 20k+ people every month.',
      'Mentor four engineers, run our frontend guild, and own the design-system roadmap across three product teams.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    period: '2020 — 2023',
    role: 'Full-stack Developer',
    company: 'Fieldnote',
    location: 'Remote',
    points: [
      'Built billing, onboarding, and reporting flows for a field-service SaaS used by 400+ crews.',
      'Scaled the API to 3M+ requests a day and cut infrastructure spend by 30% through caching and query tuning.',
      'Introduced end-to-end testing and a component library that halved release regressions.',
    ],
    stack: ['React', 'GraphQL', 'Node.js', 'Redis', 'Docker'],
  },
  {
    period: '2018 — 2020',
    role: 'Frontend Developer',
    company: 'Pixel & Co. Studio',
    location: 'Austin, TX',
    points: [
      'Delivered 20+ marketing sites and web apps for startup clients, from Figma handoff to launch.',
      'Built the studio’s reusable design system, later adopted across five client products.',
      'Paired with designers daily to push interaction quality and accessibility standards.',
    ],
    stack: ['JavaScript', 'React', 'SCSS', 'Webpack', 'Figma'],
  },
]

export const education = {
  degree: 'B.S. Computer Science',
  school: 'University of Texas at Austin',
  years: '2014 — 2018',
}

export const recognition = [
  'Speaker — Austin JS Meetup, 2024',
  'Open-source maintainer — 1.4k+ stars across projects',
]

export const testimonial = {
  quote:
    'Jordan is the rare engineer who sweats the architecture and the pixels. They rebuilt our analytics stack two weeks early, cut load times by more than half, and documented every decision so the team could run with it.',
  name: 'Priya Nair',
  initials: 'PN',
  title: 'VP of Engineering · Northstar Labs',
}

export const nextSteps = [
  {
    title: 'You say hi',
    text: 'Tell me what you’re building, what’s stuck, and your timeline. No deck required.',
  },
  {
    title: 'We grab 20 minutes',
    text: 'A quick call to align on scope, goals, and whether I’m the right fit.',
  },
  {
    title: 'I ship, you celebrate',
    text: 'You get a clear plan, regular updates, and working software in your hands.',
  },
] as const
