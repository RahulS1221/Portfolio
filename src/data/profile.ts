/**
 * Public portfolio details. Update this file, then keep the matching
 * title, description, and JSON-LD in index.html in sync.
 */
export const profile = {
  name: 'Rahul S Kumar',
  givenName: 'Rahul',
  role: 'Frontend Developer | React.js | TypeScript',
  jobTitle: 'Full Stack Developer',
  company: 'Aptlylabs',
  companyUrl: 'https://aptlylabs.com/',
  location: 'Ernakulam, India',
  email: 'rahulpallikavu@gmail.com',
  phone: '+91 82899 50852',
  phoneHref: 'tel:+918289950852',
  github: 'https://github.com/Rahulskumar12',
  linkedin: 'https://www.linkedin.com/in/rahul-s-kumar-96a4491b5/',
  resumePath: '/resume.pdf',
  resumeFileName: 'Rahul-S-Kumar-Resume.pdf',
  /** Replace this placeholder before publishing. It is not a live domain. */
  siteUrl: 'https://your-domain.example/',
  shortBio:
    'Frontend developer working with React, TypeScript, and the services behind real product workflows.',
} as const

export const socialLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Email', href: `mailto:${profile.email}` },
] as const

export const highlights = [
  { label: 'Role', value: 'Full Stack Developer at Aptlylabs' },
  { label: 'Experience', value: 'About 3 years, since August 2023' },
  { label: 'Frontend', value: 'React, TypeScript, and reusable UI' },
  { label: 'Also shipping', value: 'APIs, databases, Shopify, and AWS' },
  { label: 'Education', value: 'B.Tech Computer Science, Model Engineering College' },
] as const

export const aboutParagraphs = [
  'I am a Software Developer with approximately 3 years of experience building responsive, scalable and user-friendly web applications. I specialize in frontend development using React, TypeScript and modern JavaScript, with additional experience in backend services, API integrations, databases and cloud technologies.',
  'I enjoy building reusable UI components, integrating APIs, improving application performance and delivering reliable user experiences.',
  'At Aptlylabs I work on product interfaces and the services behind them. That includes React and TypeScript screens, Node.js APIs, PostgreSQL and DynamoDB, and AWS for authentication, storage, and deployment. E-commerce work includes Shopify catalog, order, gift card, and fulfillment flows on HumSum, along with payment integrations. I have also built loyalty-portal screens for points, tiers, and rewards.',
] as const
