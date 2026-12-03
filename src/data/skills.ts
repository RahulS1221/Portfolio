export type Skill = {
  name: string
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
    title: 'Frontend',
    summary: 'Interfaces, component structure, and responsive layout.',
    skills: [
      { name: 'React.js', description: 'Primary library for product and admin interfaces.' },
      { name: 'TypeScript', description: 'Typed components, API clients, and shared models.' },
      { name: 'JavaScript', description: 'Core language across the frontend codebase.' },
      { name: 'HTML5', description: 'Semantic structure for pages and application views.' },
      { name: 'CSS3', description: 'Layout, responsive styling, and consistent UI.' },
      { name: 'Responsive Web Design', description: 'Mobile-first layouts for application screens.' },
      { name: 'Material UI', description: 'Component library used on production React apps.' },
      { name: 'Vite', description: 'Build tool for modern React applications.' },
      { name: 'Next.js', description: 'Study and practice projects, not my main production stack.' },
    ],
  },
  {
    id: 'state',
    title: 'State',
    summary: 'Shared client state where a screen actually needs it.',
    skills: [
      { name: 'Redux / Redux Toolkit', description: 'Shared client state on larger application screens.' },
      { name: 'React Context API', description: 'Local shared state where a store would be unnecessary.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Services that support the interfaces.',
    skills: [
      { name: 'Node.js', description: 'Services behind commerce, loyalty, and product workflows.' },
      { name: 'Express.js', description: 'REST services for application features.' },
      { name: 'REST APIs', description: 'Designing and integrating HTTP APIs.' },
      { name: 'GraphQL', description: 'AppSync and other GraphQL APIs, including subscriptions.' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    summary: 'Relational and NoSQL models used by the products I work on.',
    skills: [
      { name: 'PostgreSQL', description: 'Relational models for product and admin data.' },
      { name: 'DynamoDB', description: 'NoSQL models and synchronization with other stores.' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud and AWS',
    summary: 'Services I have used to ship and run product features.',
    skills: [
      { name: 'AWS Lambda', description: 'Sync jobs, Cognito triggers, and email handling.' },
      { name: 'AWS S3', description: 'Object storage in product delivery.' },
      { name: 'AWS CloudFront', description: 'Content delivery in front of deployed assets.' },
      { name: 'AWS Elastic Beanstalk', description: 'Hosting for backend services.' },
      { name: 'AWS AppSync', description: 'GraphQL APIs, authorization, and live subscriptions.' },
      { name: 'AWS Cognito', description: 'Authentication and user lifecycle triggers.' },
      { name: 'AWS Route 53', description: 'Used alongside other AWS delivery work.' },
      { name: 'AWS EventBridge', description: 'Used alongside other AWS integration work.' },
    ],
  },
  {
    id: 'commerce',
    title: 'Commerce',
    summary: 'Shopify and payment work from employment on HumSum.',
    skills: [
      { name: 'Shopify APIs', description: 'Admin REST and GraphQL for catalog and orders.' },
      { name: 'Shopify customization', description: 'Store behavior around products, gifts, and orders.' },
      { name: 'Product management', description: 'Creating and maintaining sellable catalog data.' },
      { name: 'Checkout and payment workflows', description: 'Checkout and payments, including Square on HumSum.' },
      { name: 'Order management', description: 'Order retrieval and lifecycle updates.' },
      { name: 'Shipping and fulfillment integrations', description: 'Fulfillment data kept in sync with internal records.' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Day-to-day tools for shipping and coordinating work.',
    skills: [
      { name: 'Git', description: 'Branch-based workflow across environments.' },
      { name: 'GitHub', description: 'Code hosting and pull requests.' },
      { name: 'GitHub Actions', description: 'Automated build, test, and AWS deployment.' },
      { name: 'Jira', description: 'Ticket tracking with the rest of the team.' },
      { name: 'npm', description: 'Package management for JavaScript projects.' },
    ],
  },
]
