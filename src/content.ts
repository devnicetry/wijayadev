export type ArtVariant = 'knot' | 'sphere' | 'field' | 'globe'

export type FocusItem = {
  index: string
  title: string
  subtitle: string
  eyebrow: string
  meta: string
  category: string
  tags: string[]
  variant: ArtVariant
  color: string
  accent: string
  background: string
}

export type Capability = {
  title: string
  description: string
  tags: string[]
}

export const site = {
  name: 'wijayadev',
  mark: 'wijayadev',
  descriptor: 'Multidisciplinary digital studio',
  email: 'abdulkodirwijayakusumah@gmail.com',
  phone: '+6281316149820',
  phoneLabel: '0813-1614-9820',
  whatsapp: 'https://wa.me/6281316149820',
  domain: 'wijayadev.com',
  website: 'https://wijayadev.com',
  github: 'https://github.com/devnicetry',
  githubLabel: 'github.com/devnicetry',
  location: 'Purwakarta, Indonesia',
  locationShort: 'Purwakarta, ID',
  timezone: 'Asia/Jakarta',
  timezoneLabel: 'WIB',
  availability: 'Open for select projects',
  nav: [
    { id: 'focus', label: 'Focus', note: 'Three disciplines' },
    { id: 'studio', label: 'Studio', note: 'Background & capabilities' },
    { id: 'contact', label: 'Contact', note: 'Start a conversation' },
  ],
}

export const focusItems: FocusItem[] = [
  {
    index: '01',
    title: 'Engineering',
    subtitle: 'A systems mindset, from physical structures to digital operations.',
    eyebrow: 'Naval architecture',
    meta: 'Systems / process / operations',
    category: 'Foundation',
    tags: ['Naval architecture', 'Process design', 'Operations'],
    variant: 'field',
    color: '#e9e5dc',
    accent: '#b9ae9a',
    background:
      'radial-gradient(120% 120% at 50% 42%, #1c1c1d 0%, #121213 52%, #0a0a0b 100%)',
  },
  {
    index: '02',
    title: 'Accounting',
    subtitle: 'Financial logic that a system can actually follow.',
    eyebrow: 'Finance foundation',
    meta: 'Finance / controls / reporting',
    category: 'Foundation',
    tags: ['Finance foundation', 'VAT automation', 'Compliance'],
    variant: 'knot',
    color: '#ffe2c9',
    accent: '#ff7a45',
    background:
      'radial-gradient(120% 120% at 50% 45%, #2c170e 0%, #180e09 52%, #0d0907 100%)',
  },
  {
    index: '03',
    title: 'Technology',
    subtitle: 'Modern web, automation and data — built to hold up.',
    eyebrow: 'Full-stack & automation',
    meta: 'Web / automation / data',
    category: 'Foundation',
    tags: ['Full-stack', 'Power Platform', 'Data & reporting', 'SQL'],
    variant: 'globe',
    color: '#ede9df',
    accent: '#d7ff4f',
    background:
      'radial-gradient(120% 120% at 50% 42%, #1a271b 0%, #101711 48%, #090b09 100%)',
  },
]

export const capabilities: Capability[] = [
  {
    title: 'Web & Systems',
    description:
      'Full-stack applications built around real workflows, with the data model and operational logic to back them up.',
    tags: [
      'Node.js',
      'TypeScript',
      'Next.js',
      'Python',
      'SQL',
      'Docker',
    ],
  },
  {
    title: 'Automation & Data',
    description:
      'Removing repetitive work and turning it into something measurable — connected tools, automated flows, clearer reporting.',
    tags: [
      'Power Automate',
      'Power Apps',
      'Power BI',
      'SharePoint',
      'Selenium',
    ],
  },
  {
    title: 'Process & Delivery',
    description:
      'Business analysis, process mapping and project delivery with a finance-literate eye.',
    tags: [
      'Process mapping',
      'IT compliance',
      'Project management',
      'Documentation',
    ],
  },
]

export const facts = [
  { label: 'Lead', value: 'Abdul Kodir Wijaya' },
  { label: 'Background', value: 'Naval architecture + accounting' },
  { label: 'Based', value: 'Purwakarta, Indonesia' },
  { label: 'Focus', value: 'Web, automation, data' },
]

export const marqueeItems = [
  { text: 'Systems engineering', serif: false },
  { text: 'Process automation', serif: true },
  { text: 'Web applications', serif: false },
  { text: 'Data & reporting', serif: true },
  { text: 'Power Platform', serif: false },
]
