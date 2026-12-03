export type SkillLevel = 'Production use' | 'Working experience' | 'Exposure' | 'Practice'

export type Skill = {
  name: string
  level: SkillLevel
  description: string
}

export type SkillGroupId =
  | 'frontend'
  | 'state'
  | 'backend'
  | 'database'
  | 'cloud'
  | 'commerce'
  | 'tools'

export type SkillGroup = {
  id: SkillGroupId
  title: string
  summary: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Interfaces, component structure, and responsive layout.',
    skills: [
      {
        name: 'React.js',
        level: 'Production use',
        description: 'Primary library for product and admin interfaces.',
      },
      {
        name: 'TypeScript',
        level: 'Production use',
        description: 'Typed components, API clients, and shared models.',
      },
      {
        name: 'JavaScript',
        level: 'Production use',
        description: 'Core language across the frontend codebase.',
      },
      {
        name: 'HTML5',
        level: 'Production use',
        description: 'Semantic structure for pages and application views.',
      },
      {
        name: 'CSS3',
        level: 'Production use',
        description: 'Layout, responsive styling, and consistent UI.',
      },
      {
        name: 'Responsive Web Design',
        level: 'Production use',
        description: 'Mobile-first layouts for application screens.',
      },
      {
        name: 'Material UI',
        level: 'Production use',
        description: 'Component library used on production React apps.',
      },
      {
        name: 'Vite',
        level: 'Production use',
        description: 'Build tool for modern React applications.',
      },
      {
        name: 'Next.js',
        level: 'Practice',
        description: 'Study and practice projects, not my main production stack.',
      },
    ],
  },
  {
    id: 'state',
    title: 'State Management',
    summary: 'Shared client state without pretending every app needs a store.',
    skills: [
      {
        name: 'Redux / Redux Toolkit',
        level: 'Working experience',
        description: 'Shared client state on larger application screens.',
      },
      {
        name: 'React Context API',
        level: 'Working experience',
        description: 'Local shared state where a store would be unnecessary.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary: 'Services that support the interfaces, not a separate career track.',
    skills: [
      {
        name: 'Node.js',
        level: 'Production use',
        description: 'Services behind commerce, loyalty, and product workflows.',
      },
      {
        name: 'Express.js',
        level: 'Production use',
        description: 'REST services for application features.',
      },
      {
        name: 'REST APIs',
        level: 'Production use',
        description: 'Designing and integrating HTTP APIs.',
      },
      {
        name: 'GraphQL',
        level: 'Production use',
        description: 'AppSync and other GraphQL APIs, including subscriptions.',
      },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    summary: 'Relational and NoSQL models used by the products I work on.',
    skills: [
      {
        name: 'PostgreSQL',
        level: 'Production use',
        description: 'Relational models for product and admin data.',
      },
      {
        name: 'DynamoDB',
        level: 'Production use',
        description: 'NoSQL models and synchronization with other stores.',
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud and AWS',
    summary: 'Services I have used to ship and run product features.',
    skills: [
      {
        name: 'AWS Lambda',
        level: 'Production use',
        description: 'Sync jobs, Cognito triggers, and email handling.',
      },
      {
        name: 'AWS S3',
        level: 'Production use',
        description: 'Object storage in product delivery.',
      },
      {
        name: 'AWS CloudFront',
        level: 'Production use',
        description: 'Content delivery in front of deployed assets.',
      },
      {
        name: 'AWS Elastic Beanstalk',
        level: 'Production use',
        description: 'Hosting for backend services.',
      },
      {
        name: 'AWS AppSync',
        level: 'Production use',
        description: 'GraphQL APIs, authorization, and live subscriptions.',
      },
      {
        name: 'AWS Cognito',
        level: 'Production use',
        description: 'Authentication and user lifecycle triggers.',
      },
      {
        name: 'AWS Route 53',
        level: 'Exposure',
        description: 'Exposure alongside other AWS delivery work.',
      },
      {
        name: 'AWS EventBridge',
        level: 'Exposure',
        description: 'Exposure alongside other AWS integration work.',
      },
    ],
  },
  {
    id: 'commerce',
    title: 'E-commerce and Integrations',
    summary: 'Shopify and payment work from employment on HumSum.',
    skills: [
      {
        name: 'Shopify APIs',
        level: 'Production use',
        description: 'Admin REST and GraphQL for catalog and orders.',
      },
      {
        name: 'Shopify customization',
        level: 'Production use',
        description: 'Store behavior around products, gifts, and orders.',
      },
      {
        name: 'Product management',
        level: 'Production use',
        description: 'Creating and maintaining sellable catalog data.',
      },
      {
        name: 'Checkout and payment workflows',
        level: 'Production use',
        description: 'Checkout and payments, including Square on HumSum.',
      },
      {
        name: 'Order management',
        level: 'Production use',
        description: 'Order retrieval and lifecycle updates.',
      },
      {
        name: 'Shipping and fulfillment integrations',
        level: 'Production use',
        description: 'Fulfillment data kept in sync with internal records.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    summary: 'Day-to-day tools for shipping and coordinating work.',
    skills: [
      {
        name: 'Git',
        level: 'Production use',
        description: 'Branch-based workflow across environments.',
      },
      {
        name: 'GitHub',
        level: 'Production use',
        description: 'Code hosting and pull requests.',
      },
      {
        name: 'GitHub Actions',
        level: 'Production use',
        description: 'Automated build, test, and AWS deployment.',
      },
      {
        name: 'Jira',
        level: 'Production use',
        description: 'Ticket tracking with the rest of the team.',
      },
      {
        name: 'npm',
        level: 'Production use',
        description: 'Package management for JavaScript projects.',
      },
    ],
  },
]
