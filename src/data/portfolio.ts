export interface Project {
  slug: string;
  brand: string;
  title: string;
  category: string;
  description: string;
  responsibilities: string[];
  cover: string;
  coverAlt: string;
  color: string;
  challenge: string;
  approach: string;
  outcome: string;
  gallery: { src: string; alt: string; caption: string }[];
}

// This is the single source of truth for editable portfolio content.
// Unknown contact details are deliberately empty; add your real details before launch.
export const portfolio = {
  name: 'Mehrab Hossain',
  title: 'Digital Commerce Partner',
  descriptor: 'E-commerce Designer & Growth Marketer',
  bio: 'I help e-commerce brands turn ideas into polished, conversion-focused online stores through Shopify design, brand identity, creative strategy, Meta advertising, conversion optimization, and end-to-end e-commerce execution.',
  location: 'Dhaka, Bangladesh',
  email: '',
  socialLinks: [
    { label: 'LinkedIn', url: '' },
    { label: 'Instagram', url: '' },
  ],
  // Set your full public origin, without a trailing slash, to generate canonical URLs and sitemap.
  // Netlify also supplies URL / DEPLOY_PRIME_URL automatically during builds.
  siteUrl: '',
  profileImage: '',
  profileImageAlt: 'Portrait of Mehrab Hossain',
  seo: {
    title: 'Mehrab Hossain — Digital Commerce Partner',
    description: 'Mehrab Hossain is a Digital Commerce Partner specializing in Shopify store design, brand identity, Meta advertising, creative strategy, and e-commerce growth.',
    socialImage: '/brand/social-preview.png',
  },
  navigation: [
    { label: 'Work', href: '/#work' },
    { label: 'Capabilities', href: '/#capabilities' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],
  hero: {
    eyebrow: 'Available for select e-commerce projects',
    headline: ['I build, design,', 'and grow e-commerce', 'brands that convert.'],
    introduction: "I'm Mehrab Hossain, a Digital Commerce Partner helping online brands turn products into polished storefronts, stronger creatives, and smarter growth systems.",
    expertise: ['Shopify', 'Brand Design', 'Meta Ads', 'CRO', 'E-commerce Strategy'],
    primaryCta: 'View Selected Work',
    secondaryCta: 'Start a Project',
    note: 'Independent expertise. Connected thinking.',
    explore: 'Explore the work',
    workspace: {
      label: 'The commerce workspace', reference: 'MH / 01', journey: 'Brand → Store → Customer',
      caption: 'Thoughtful storefronts. Clear customer journeys.',
      creativeTitle: 'Built to work together.', creativeNote: 'Brand, storefront & creative',
      strategyLabel: 'A connected approach', product: 'Product', experience: 'Experience',
      strategyNote: 'Commercial thinking at every step.', leftNote: 'Designed with intent.', rightNote: 'Built for commerce.',
    },
  },
  work: {
    eyebrow: 'Selected work',
    heading: 'Commerce projects built around clarity, trust, and conversion.',
    introduction: "A selection of stores, brands, creatives, and commerce systems I've worked on.",
    cta: 'View Case Study',
    imageNotice: 'Visuals shown are illustrative design concepts.',
  },
  projects: [
    {
      slug: 'flexora', brand: 'Flexora', title: 'Flexora E-commerce Store & Brand System',
      category: 'Shopify / E-commerce / Creative Direction',
      description: 'A conversion-focused wellness e-commerce brand developed around product presentation, Shopify storefront design, product pages, bundles, creative assets, and customer acquisition.',
      responsibilities: ['Shopify storefront', 'Product page design', 'Brand direction', 'Product creatives', 'Meta advertising strategy', 'CRO thinking'],
      cover: '/projects/flexora-cover.svg', coverAlt: 'Illustrative Flexora wellness storefront and product identity design concept', color: '#E2E8DE',
      challenge: 'Bring the product, storefront, creative direction, and acquisition thinking into a coherent wellness shopping experience, with a clear path from discovery to purchase.',
      approach: 'I approached the store as a connected customer journey: establish a consistent visual direction, give the product a clear hierarchy, structure offers and bundles, and align creative assets with the landing experience.',
      outcome: 'Created a clearer, more cohesive storefront and product presentation designed to strengthen customer confidence and support paid traffic.',
      gallery: [
        { src: '/projects/flexora-detail.svg', alt: 'Flexora illustrative product page and creative system', caption: 'Product storytelling & visual consistency' },
        { src: '/projects/flexora-mobile.svg', alt: 'Flexora illustrative mobile storefront composition', caption: 'A considered mobile shopping journey' },
      ],
    },
    {
      slug: 'lumeryn', brand: 'Lumeryn', title: 'Lumeryn Wellness Brand Launch',
      category: 'Branding / Shopify / Creative Direction',
      description: 'A premium wellness product brand developed from visual direction through product imagery, storefront experience, messaging, launch assets, and conversion-focused presentation.',
      responsibilities: ['Brand identity direction', 'Shopify design', 'Product imagery direction', 'Landing page design', 'Offer presentation', 'Creative strategy'],
      cover: '/projects/lumeryn-cover.svg', coverAlt: 'Illustrative Lumeryn wellness packaging and storefront design concept', color: '#E9E4EC',
      challenge: 'Give a wellness brand a recognizable visual foundation and translate that direction across product presentation, messaging, and a launch-ready storefront experience.',
      approach: 'I connected brand direction with the shopping experience, using consistent typography, intentional product imagery, a focused landing-page structure, and clear offer presentation to guide the launch assets.',
      outcome: 'Developed a cohesive visual and storefront direction that brings product messaging, launch assets, and the shopping experience into alignment.',
      gallery: [
        { src: '/projects/lumeryn-detail.svg', alt: 'Lumeryn illustrative brand typography and product presentation', caption: 'A cohesive brand & product language' },
        { src: '/projects/lumeryn-mobile.svg', alt: 'Lumeryn illustrative mobile landing page', caption: 'Brand direction carried into the storefront' },
      ],
    },
    {
      slug: 'surprise-bangladesh', brand: 'Surprise Bangladesh', title: 'Surprise Bangladesh Digital Commerce Experience',
      category: 'E-commerce / Web Design',
      description: 'An e-commerce experience for a Bangladesh-based gifting brand focused on product discovery, occasion-based shopping, mobile usability, and a streamlined ordering journey.',
      responsibilities: ['Website experience', 'E-commerce structure', 'Product presentation', 'Mobile UX'],
      cover: '/projects/surprise-bangladesh-cover.svg', coverAlt: 'Illustrative Surprise Bangladesh gifting shop and occasion-based browsing design concept', color: '#F0E8DC',
      challenge: 'Make gifting easier to browse by occasion while keeping product discovery and the ordering journey clear and usable on mobile.',
      approach: 'I focused on occasion-led architecture, approachable product presentation, clear navigation, and a mobile experience that keeps the next step visible throughout the shopping journey.',
      outcome: 'Shaped a more organized gifting experience, with clearer discovery paths and a mobile-focused structure designed to make choosing and ordering easier.',
      gallery: [
        { src: '/projects/surprise-bangladesh-detail.svg', alt: 'Surprise Bangladesh illustrative occasion shopping and gifting identity', caption: 'Product discovery organized around occasions' },
        { src: '/projects/surprise-bangladesh-mobile.svg', alt: 'Surprise Bangladesh illustrative mobile gifting store', caption: 'A simple, approachable mobile experience' },
      ],
    },
  ] satisfies Project[],
  capabilitiesSection: { eyebrow: 'What I do', heading: 'Strategy, design, storefronts, and growth — connected.', introduction: 'One partner. A clear view of the entire commerce experience.' },
  capabilities: [
    { title: 'Shopify Store Design', icon: 'store', description: 'Conversion-conscious Shopify experiences designed around clear product storytelling, mobile usability, trust, and smooth purchasing journeys.', items: ['Store setup', 'Theme customization', 'Product pages', 'Collection structure', 'Mobile optimization', 'App integration'] },
    { title: 'Brand Identity & Creative', icon: 'creative', description: 'Visual systems that help products feel recognizable, intentional, and commercially credible.', items: ['Brand direction', 'Product graphics', 'Campaign creatives', 'Ad creatives', 'Visual consistency', 'Creative concepts'] },
    { title: 'Meta Digital Marketing', icon: 'marketing', description: 'Performance-minded paid social strategy connecting creative, audience, offer, and landing experience.', items: ['Campaign structure', 'Creative testing', 'Audience strategy', 'Retargeting', 'Pixel / tracking setup', 'Performance analysis'] },
    { title: 'E-commerce Strategy', icon: 'strategy', description: 'Connecting product, offer, storefront, creative, and acquisition into one coherent commerce system.', items: ['Product positioning', 'Offer structure', 'Bundles', 'Funnel thinking', 'CRO', 'Launch planning'] },
  ],
  about: {
    eyebrow: 'A little about me',
    heading: 'I care about the whole customer journey — not just the website.',
    paragraphs: [
      "I'm Mehrab, an e-commerce-focused designer and Digital Commerce Partner based in Dhaka.",
      'My work sits between design, technology, marketing, and customer psychology.',
      'Instead of treating storefront design, creatives, advertising, and conversion as separate tasks, I like connecting them into one clear customer experience.',
      'I work hands-on across Shopify stores, product presentation, branding, creative development, Meta advertising, and e-commerce strategy.',
    ],
    tags: ['Design', 'Technology', 'Marketing', 'Customer psychology'],
    remote: 'Working with e-commerce brands remotely',
  },
  processSection: { eyebrow: 'How I work', heading: 'From idea to a sharper commerce system.' },
  process: [
    { title: 'Understand', description: 'Product, customer, market, problem, and existing funnel.' },
    { title: 'Structure', description: 'Positioning, offer, architecture, priorities, and customer journey.' },
    { title: 'Build', description: 'Storefront, pages, visual system, assets, and integrations.' },
    { title: 'Launch', description: 'QA, tracking, campaign readiness, and mobile testing.' },
    { title: 'Improve', description: 'Creative iteration, funnel observations, and CRO opportunities.' },
  ],
  valueSection: { eyebrow: 'The thinking behind the work', heading: 'Built with commercial thinking.' },
  values: [
    { title: 'Store Experience', description: 'Fast, clear, mobile-first shopping journeys.', icon: 'store' },
    { title: 'Creative System', description: 'Visuals designed to support both brand and acquisition.', icon: 'creative' },
    { title: 'Conversion Thinking', description: 'Every section has a reason to exist.', icon: 'conversion' },
    { title: 'Full-Journey View', description: 'Store, creative, offer, and traffic considered together.', icon: 'strategy' },
  ],
  toolsSection: { heading: 'Tools I work with', note: 'The right tools, working together.' },
  tools: ['Shopify', 'Meta Ads', 'Canva', 'Figma', 'Google Analytics', 'Meta Pixel', 'Vercel', 'Netlify', 'GitHub', 'AI-assisted creative workflows'],
  contact: {
    eyebrow: 'Have a project in mind?', heading: "Let's build something people want to buy from.",
    introduction: 'Tell me about your product, store, current challenge, and what you want to improve.',
    projectTypes: ['Shopify Store', 'Store Redesign', 'Brand & Creative', 'Meta Advertising', 'E-commerce Strategy', 'Other'],
    primaryCta: 'Start a Project', secondaryCta: 'Email Me',
    successHeading: 'Your project inquiry is on its way.',
    successMessage: "Thanks for sharing the details. I'll review your project and get back to you by email.",
    errorMessage: 'Your message could not be sent. Please try again in a moment.',
    localMessage: 'Form submissions become available when this site is deployed to Netlify. Your message has not been sent.',
    formHeading: 'A good project starts with a conversation.',
    submitLabel: 'Send Project Inquiry',
    inquiryNote: 'Project inquiries welcome',
    anotherInquiry: 'Send another inquiry',
  },
  footer: { text: 'Building sharper e-commerce experiences from Dhaka to the world.' },
  caseStudy: {
    back: 'All selected work', overview: 'Overview', challenge: 'The challenge', approach: 'My approach', responsibilities: 'What I worked on', gallery: 'A closer look', outcome: 'The outcome', next: 'Next project',
    visualNotice: 'The visuals below are design concepts, not screenshots of the live project.',
    galleryLabel: 'Design concept',
    projectCta: "Let's work together", outcomeCta: 'Discuss a similar project',
  },
};
