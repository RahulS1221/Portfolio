export type ProjectLink = {
  label: string
  href: string
}

export type ProjectVisual = 'platform' | 'commerce' | 'recorder' | 'loyalty'

export type Project = {
  id: string
  title: string
  subtitle: string
  summary: string
  kindLabel: string
  context: string
  contribution: string[]
  features: string[]
  technologies: string[]
  visual: ProjectVisual
  visualLabel: string
  actionLabel: string
  links: ProjectLink[]
  unavailable: string[]
  limitations: string
}

export const projects: Project[] = [
  {
    id: 'humsum',
    title: 'HumSum',
    subtitle: 'Matter of Trust',
    summary:
      'A social-impact community platform for gift exchange, wish posting, and eco-commitments. I work on it at Aptlylabs.',
    kindLabel: 'Employment work',
    context:
      'HumSum is employment work at Aptlylabs for Matter of Trust. I contribute to the product interfaces and the services behind them. I do not own the platform.',
    contribution: [
      'React and TypeScript screens, including Material UI admin tools.',
      'Affiliate hierarchy for umbrella, canopy, and partner onboarding and product sales.',
      'PostgreSQL and DynamoDB models, with synchronization across the two stores.',
      'Live updates through WebSockets and AppSync GraphQL subscriptions.',
      'Database-driven content for more than one language.',
    ],
    features: [
      'Gift exchange, wish posting, and eco-commitments.',
      'Affiliate onboarding across three partner levels.',
      'Admin tools for internal teams.',
      'Live messaging and affiliate updates.',
      'Multi-language content.',
    ],
    technologies: ['React', 'TypeScript', 'Material UI', 'GraphQL', 'PostgreSQL', 'DynamoDB', 'AWS'],
    visual: 'platform',
    visualLabel: 'Abstract preview of a community feed with posts and replies.',
    actionLabel: 'View case study',
    links: [{ label: 'HumSum website', href: 'https://humsum.org' }],
    unavailable: ['GitHub: employer repository, not published on my profile'],
    limitations: 'I do not own HumSum. Unpublished metrics and internal architecture are left out.',
  },
  {
    id: 'shopify',
    title: 'Shopify Integrations',
    subtitle: 'Catalog, orders, and fulfillment',
    summary:
      'Shopify work done at Aptlylabs on HumSum: catalog sync, orders, gift cards, checkout, and fulfillment.',
    kindLabel: 'Employment work',
    context:
      'This is the commerce side of my HumSum work, not a separate store I own. The storefront and admin flows sit inside the HumSum product.',
    contribution: [
      'Shopify Admin API integration for catalog, orders, gift cards, and fulfillment.',
      'Webhook listeners that keep product, order, and fulfillment data in sync.',
      'React admin screens so internal teams can manage storefront operations.',
      'Checkout and payment flows, including Square for donations and checkout.',
    ],
    features: [
      'Product management.',
      'Checkout and payment workflows.',
      'Order processing.',
      'Shipping and fulfillment.',
      'Gift cards and catalog sync.',
    ],
    technologies: ['React', 'TypeScript', 'Shopify Admin API', 'GraphQL', 'Webhooks', 'Node.js'],
    visual: 'commerce',
    visualLabel: 'Abstract preview of catalog, order, and fulfillment rows.',
    actionLabel: 'View case study',
    links: [{ label: 'HumSum website', href: 'https://humsum.org' }],
    unavailable: ['GitHub: employer repository, not published on my profile'],
    limitations: 'I do not own the Shopify store or HumSum. This card covers the integration work only.',
  },
  {
    id: 'shrec',
    title: 'Shrec',
    subtitle: 'Smart voice recording application',
    summary:
      'A voice recording product for capturing audio, converting speech to text, and generating concise summaries for quick reference.',
    kindLabel: 'Project contribution',
    context:
      'My confirmed work on Shrec is the React frontend: the responsive interface, the components, and the way recorded content is presented. This is not described as an independently owned platform.',
    contribution: [
      'React-based frontend development.',
      'Responsive interface implementation.',
      'User interface and component development.',
    ],
    features: [
      'Audio recording.',
      'Speech-to-text transcription.',
      'AI-powered summarization.',
      'Responsive user interface.',
      'Organized presentation of recorded content.',
    ],
    technologies: ['React', 'HTML', 'CSS', 'Responsive UI'],
    visual: 'recorder',
    visualLabel: 'Abstract preview of a recording screen with a waveform and a short summary.',
    actionLabel: 'View case study',
    links: [],
    unavailable: ['GitHub: to be added', 'Live demo: to be added'],
    limitations:
      'The transcription provider, summarization model, and backend architecture are omitted because they were not confirmed for this write-up.',
  },
  {
    id: 'revelers',
    title: 'Revelers Club',
    subtitle: 'Fire & Vine Hospitality · January 2026 – Present',
    summary: 'Consumer loyalty portal for points, tiers, rewards, and engagement.',
    kindLabel: 'Employment work',
    context:
      'This is employment work at Aptlylabs for Fire & Vine Hospitality. Revelers Club is their loyalty and rewards platform. I do not own it.',
    contribution: [
      'React and Material UI loyalty portal for points tracking, tier progression, and rewards redemption.',
      'Four engagement widgets: surveys, polls, quizzes, and receipt uploads.',
      'Node.js and Express API with CrowdTwist for registration, purchase tracking, the rewards catalog, and points expiration.',
      'PostgreSQL models with Sequelize for locations, events, private dining, and static content.',
      'React admin panel with rich-text editing for restaurant locations, events, and dining options.',
    ],
    features: [
      'Points, tiers, and rewards redemption.',
      'Surveys, polls, quizzes, and receipt uploads.',
      'CrowdTwist registration, purchases, and points expiration.',
      'Location, event, and private dining content.',
      'Admin editing for restaurant locations, events, and dining options.',
    ],
    technologies: ['React', 'TypeScript', 'Material UI', 'Node.js', 'Express', 'CrowdTwist', 'PostgreSQL', 'Sequelize'],
    visual: 'loyalty',
    visualLabel: 'Abstract preview of points, tier, and rewards rows.',
    actionLabel: 'View case study',
    links: [],
    unavailable: ['GitHub: employer repository, not published on my profile', 'Live site: not published here'],
    limitations: 'I do not own Revelers Club or Fire & Vine Hospitality. Unpublished metrics are left out.',
  },
]
