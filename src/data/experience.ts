export type ExperienceRole = {
  id: string
  title: string
  organization: string
  organizationUrl?: string
  location: string
  period: string
  summary: string
  responsibilities: string[]
  technologies: string[]
}

export type EducationItem = {
  id: string
  title: string
  organization: string
  location: string
  period: string
  detail: string
}

export const experience: ExperienceRole[] = [
  {
    id: 'aptlylabs',
    title: 'Full Stack Developer',
    organization: 'Aptlylabs',
    organizationUrl: 'https://aptlylabs.com/',
    location: 'Ernakulam, India',
    period: 'August 2023 – Present',
    summary:
      'Product work across React interfaces, Node.js services, commerce integrations, and AWS.',
    responsibilities: [
      'Develop responsive web interfaces with React, TypeScript, and Material UI.',
      'Build reusable UI components for product and admin tools.',
      'Integrate REST and GraphQL APIs, including AppSync subscriptions for live updates.',
      'Work with Node.js and Express services for commerce, loyalty, and payments flows.',
      'Integrate Shopify functionality on HumSum: catalog sync, orders, gift cards, webhooks, and fulfillment.',
      'Build React screens for the Revelers Club loyalty portal, including points, tiers, rewards, and admin editing for locations and events.',
      'Work with PostgreSQL and DynamoDB, including cross-database synchronization.',
      'Support AWS deployments and cloud integrations across Lambda, S3, CloudFront, Cognito, Elastic Beanstalk, and Amplify.',
      'Debug and improve slow or fragile application flows in production.',
      'Collaborate with developers and designers through Git and Jira across development, staging, and production.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Material UI',
      'Node.js',
      'Express',
      'GraphQL',
      'PostgreSQL',
      'DynamoDB',
      'Shopify',
      'AWS',
    ],
  },
]

export const education: EducationItem[] = [
  {
    id: 'mec',
    title: 'Bachelor of Technology in Computer Science',
    organization: 'Model Engineering College',
    location: 'Kochi, India',
    period: 'July 2019 – July 2023',
    detail: 'GPA 8.34',
  },
]
