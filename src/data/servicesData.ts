export interface ServiceSubcategory {
  id: string;
  name: string;
  items: string[];
}

export type ServiceOfferingIcon =
  | 'globe'
  | 'shopping-bag'
  | 'smartphone'
  | 'layers'
  | 'gamepad'
  | 'code'
  | 'workflow'
  | 'message-square'
  | 'sparkles'
  | 'bot'
  | 'camera'
  | 'megaphone'
  | 'wand'
  | 'film'
  | 'palette'
  | 'pen-tool'
  | 'layout'
  | 'box'
  | 'server'
  | 'git-branch'
  | 'container'
  | 'shield'
  | 'trending-up';

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
  icon: ServiceOfferingIcon;
}

export interface ServicePillar {
  id: string;
  number: string;
  shortName: string;
  title: string;
  heroImage: string;
  heroImageAlt: string;
  heroHeadline: string;
  overview: string;
  serviceTags: string[];
  offerings: ServiceOffering[];
  benefits: string[];
  intro: string;
  positioning: string;
  outcomeStatement: string;
  ctaLabel: string;
  accent: {
    hex: string;
    softBg: string;
    border: string;
    hoverBorder: string;
    text: string;
    dot: string;
    gradientText: string;
    buttonBg: string;
    cardGradient: string;
    glow: string;
  };
  subcategories: ServiceSubcategory[];
}

export interface ApproachStage {
  number: string;
  title: string;
  description: string;
}

export interface ServiceCombination {
  id: string;
  left: string;
  right: string;
  leftPillar: string;
  rightPillar: string;
  summary: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'development',
    number: '01',
    shortName: 'Development',
    title: 'Development & Engineering',
    heroImage: '/assets/images/services/service_development.jpg',
    heroImageAlt: 'Floating laptop, smartphone, and SaaS web application interfaces representing Development & Engineering',
    heroHeadline: 'From ideas to fully functional digital products.',
    overview:
      'From business websites to custom applications, we design and develop digital solutions that help businesses operate, grow, and connect with their customers.',
    serviceTags: [
      'Business Websites',
      'E-commerce',
      'Mobile Apps',
      'Web Applications',
      'Game Development',
      'Custom Software',
    ],
    offerings: [
      {
        id: 'business-websites',
        title: 'Business Websites',
        description:
          'Professional websites for businesses, startups, portfolios, and personal brands. Built with WordPress or custom development.',
        icon: 'globe',
      },
      {
        id: 'ecommerce-stores',
        title: 'E-commerce Stores',
        description:
          'Online stores designed to sell. We build and customize Shopify, WooCommerce, and custom e-commerce platforms.',
        icon: 'shopping-bag',
      },
      {
        id: 'mobile-applications',
        title: 'Mobile Applications',
        description:
          'Cross-platform Android and iOS applications designed around your users and business requirements.',
        icon: 'smartphone',
      },
      {
        id: 'web-applications',
        title: 'Web Applications & Platforms',
        description:
          'Custom web applications, SaaS platforms, dashboards, customer portals, and management systems.',
        icon: 'layers',
      },
      {
        id: 'games-interactive',
        title: 'Games & Interactive Experiences',
        description:
          '2D and 3D game development, Unity projects, interactive experiences, and game prototypes.',
        icon: 'gamepad',
      },
      {
        id: 'custom-software-solutions',
        title: 'Custom Software Solutions',
        description:
          'Tailored business systems, internal tools, backend services, APIs, and software integrations.',
        icon: 'code',
      },
    ],
    benefits: [
      'Built around your requirements.',
      'Designed for usability and performance.',
      'Ready to grow with your business.',
    ],
    intro:
      'We build digital products, platforms and experiences engineered around your business.',
    positioning: 'We build digital products.',
    outcomeStatement: 'From an idea to a working digital product.',
    ctaLabel: 'Discuss an Engineering Project',
    accent: {
      hex: '#4263EB',
      softBg: 'bg-[#4263EB]/10',
      border: 'border-[#4263EB]/30',
      hoverBorder: 'hover:border-[#4263EB]/60',
      text: 'text-[#6D8BFF]',
      dot: 'bg-[#4263EB]',
      gradientText: 'from-[#6D8BFF] via-[#4263EB] to-[#00DDEB]',
      buttonBg:
        'bg-[#4263EB] hover:bg-[#5271F0] text-white shadow-[0_0_28px_rgba(66,99,235,0.32)]',
      cardGradient: 'from-[#101426] via-[#0E1530] to-[#080C18]',
      glow: 'rgba(66, 99, 235, 0.22)',
    },
    subcategories: [
      {
        id: 'web-development',
        name: 'Web Development',
        items: [
          'Business & corporate websites',
          'Landing pages & marketing websites',
          'Custom web applications',
          'Full-stack web platforms',
          'E-commerce websites',
          'Dashboard & admin systems',
        ],
      },
      {
        id: 'mobile-app-development',
        name: 'Mobile App Development',
        items: [
          'Android & iOS applications',
          'Cross-platform applications',
          'Flutter development',
          'Custom mobile solutions',
          'API & backend integration',
          'App maintenance & enhancements',
        ],
      },
      {
        id: 'game-development',
        name: 'Game Development',
        items: [
          '2D & 3D games',
          'Unity game development',
          'Gameplay systems & mechanics',
          'Game UI & integration',
          'Interactive experiences',
          'Game prototypes & MVPs',
        ],
      },
      {
        id: 'shopify-development',
        name: 'Shopify Development',
        items: [
          'Shopify store setup',
          'Custom Shopify storefronts',
          'Theme customization',
          'Custom sections & features',
          'E-commerce optimization',
          'Third-party integrations',
        ],
      },
      {
        id: 'wordpress-development',
        name: 'WordPress Development',
        items: [
          'Business websites',
          'Custom WordPress themes',
          'Elementor & page builder solutions',
          'WooCommerce stores',
          'Plugin integration',
          'Website redesigns',
        ],
      },
      {
        id: 'custom-software',
        name: 'Custom Software & Full-Stack Solutions',
        items: [
          'MERN & modern web stacks',
          '.NET-based applications',
          'Backend & API development',
          'Database architecture',
          'SaaS product development',
          'Custom business software',
        ],
      },
    ],
  },
  {
    id: 'ai-automation',
    number: '02',
    shortName: 'AI & Automation',
    title: 'AI Solutions & Automation',
    heroImage: '/assets/images/services/service_ai_automation.jpg',
    heroImageAlt: 'Sculptural obsidian and glass AI core connected to translucent workflow nodes representing AI Solutions & Automation',
    heroHeadline: 'Make your business work smarter.',
    overview:
      'We integrate AI and automation into everyday business operations, helping teams reduce repetitive work, improve efficiency, and build smarter digital experiences.',
    serviceTags: [
      'Process Automation',
      'AI Chatbots',
      'AI Integration',
      'AI Agents',
    ],
    offerings: [
      {
        id: 'business-process-automation',
        title: 'Business Process Automation',
        description:
          'Automate repetitive tasks, customer management, notifications, and everyday business workflows.',
        icon: 'workflow',
      },
      {
        id: 'ai-chatbots-assistants',
        title: 'AI Chatbots & Assistants',
        description:
          'Intelligent assistants for customer support, business information, and automated conversations.',
        icon: 'message-square',
      },
      {
        id: 'ai-powered-applications',
        title: 'AI-Powered Applications',
        description:
          'Add intelligent search, content processing, recommendations, and AI features to existing or new applications.',
        icon: 'sparkles',
      },
      {
        id: 'custom-ai-agents-tools',
        title: 'Custom AI Agents & Tools',
        description:
          'Build AI-powered tools that connect with business systems, handle multi-step tasks, and assist with everyday operations.',
        icon: 'bot',
      },
    ],
    benefits: [
      'Reduce repetitive manual work.',
      'Improve operational efficiency.',
      'Make better use of business data.',
    ],
    intro:
      'We make businesses smarter, faster and more efficient through AI and intelligent automation.',
    positioning: 'We make businesses smarter.',
    outcomeStatement: 'Less repetitive work. More intelligent workflows.',
    ctaLabel: 'Explore AI & Automation',
    accent: {
      hex: '#7957D5',
      softBg: 'bg-[#7957D5]/12',
      border: 'border-[#7957D5]/35',
      hoverBorder: 'hover:border-[#7957D5]/65',
      text: 'text-[#A78BFA]',
      dot: 'bg-[#7957D5]',
      gradientText: 'from-[#C4B5FD] via-[#7957D5] to-[#00DDEB]',
      buttonBg:
        'bg-[#7957D5] hover:bg-[#8A6BE0] text-white shadow-[0_0_28px_rgba(121,87,213,0.34)]',
      cardGradient: 'from-[#131029] via-[#151133] to-[#080C18]',
      glow: 'rgba(121, 87, 213, 0.24)',
    },
    subcategories: [
      {
        id: 'ai-integration',
        name: 'AI Integration & Implementation',
        items: [
          'AI integration into existing apps & websites',
          'AI-powered customer support',
          'AI chatbots & conversational assistants',
          'AI-powered search & knowledge systems',
          'AI features for SaaS products',
          'AI-powered business tools',
        ],
      },
      {
        id: 'workflow-automation',
        name: 'Workflow & Business Automation',
        items: [
          'n8n workflow development',
          'Business process automation',
          'Automated lead handling',
          'CRM & sales workflow automation',
          'Email & notification automation',
          'Data synchronization between tools',
        ],
      },
      {
        id: 'ai-agents',
        name: 'AI Agents & Intelligent Workflows',
        items: [
          'AI-powered agents',
          'Multi-step AI workflows',
          'AI agents connected to business tools',
          'Document processing & information extraction',
          'Automated decision-support workflows',
          'AI-assisted operations',
        ],
      },
      {
        id: 'custom-ai-tools',
        name: 'Custom AI & Productivity Tools',
        items: [
          'Internal AI tools',
          'AI-assisted reporting',
          'Business productivity tools',
          'Custom AI dashboards',
          'Data-driven workflow tools',
          'AI-enabled SaaS solutions',
        ],
      },
    ],
  },
  {
    id: 'content-media',
    number: '03',
    shortName: 'Content & Media',
    title: 'Content Creation & AI Media',
    heroImage: '/assets/images/services/service_content_media.jpg',
    heroImageAlt: 'Commercial product photography studio composition with dramatic lighting representing Content Creation & AI Media',
    heroHeadline: 'Give your products a visual presence.',
    overview:
      'We create professional product visuals, brand campaigns, and AI-powered media that help businesses present their products and communicate their brand.',
    serviceTags: [
      'Product Photography',
      'Brand Campaigns',
      'AI Advertisements',
      'AI Video',
    ],
    offerings: [
      {
        id: 'product-photography-visuals',
        title: 'Product Photography & Visuals',
        description:
          'Professional product images, e-commerce visuals, lifestyle compositions, and image editing.',
        icon: 'camera',
      },
      {
        id: 'brand-campaign-content',
        title: 'Brand & Campaign Content',
        description:
          'Creative campaign visuals, promotional photography, and branded content for digital platforms.',
        icon: 'megaphone',
      },
      {
        id: 'ai-product-advertisements',
        title: 'AI Product Advertisements',
        description:
          'Eye-catching AI-generated product advertisements, creative compositions, and enhanced product visuals.',
        icon: 'wand',
      },
      {
        id: 'ai-video-social-content',
        title: 'AI Video & Social Media Content',
        description:
          'Promotional videos, product advertisements, short-form videos, and AI-generated visual content.',
        icon: 'film',
      },
    ],
    benefits: [
      'Present products professionally.',
      'Create attention-grabbing campaigns.',
      'Produce content for multiple platforms.',
    ],
    intro:
      'We transform products and ideas into compelling digital content.',
    positioning: 'We create content that captures attention.',
    outcomeStatement: 'Visual content designed to make your brand stand out.',
    ctaLabel: 'Start a Content Campaign',
    accent: {
      hex: '#EC4899',
      softBg: 'bg-pink-500/10',
      border: 'border-pink-500/30',
      hoverBorder: 'hover:border-pink-400/60',
      text: 'text-pink-400',
      dot: 'bg-pink-500',
      gradientText: 'from-pink-300 via-pink-500 to-fuchsia-400',
      buttonBg:
        'bg-pink-500 hover:bg-pink-400 text-white shadow-[0_0_28px_rgba(236,72,153,0.32)]',
      cardGradient: 'from-[#1B1024] via-[#1C1129] to-[#080C18]',
      glow: 'rgba(236, 72, 153, 0.22)',
    },
    subcategories: [
      {
        id: 'product-photography',
        name: 'Product Photography',
        items: [
          'Studio-style product visuals',
          'E-commerce product imagery',
          'Lifestyle product photography',
          'Product image editing & retouching',
          'Background removal & replacement',
          'Product mockups & visual presentation',
        ],
      },
      {
        id: 'brand-campaign-visuals',
        name: 'Brand & Campaign Visuals',
        items: [
          'Brand campaign imagery',
          'Lifestyle visuals',
          'Promotional creative',
          'Social media campaign assets',
          'Advertising creatives',
          'Visual storytelling',
        ],
      },
      {
        id: 'ai-product-ads',
        name: 'AI Product Ads & Commercial Visuals',
        items: [
          'AI-generated product advertisements',
          'Premium product campaign visuals',
          'Creative product compositions',
          'Conceptual advertising imagery',
          'AI-enhanced product photography',
          'Promotional graphics for brands',
        ],
      },
      {
        id: 'ai-video-motion',
        name: 'AI Video & Motion Content',
        items: [
          'AI-generated promotional videos',
          'AI product video ads',
          'Social media video content',
          'Cinematic AI video production',
          'Animated product visuals',
          'Short-form video content',
        ],
      },
      {
        id: 'social-media-content',
        name: 'Social Media Content Production',
        items: [
          'Reels & short-form creatives',
          'Content graphics',
          'Social media ad creatives',
          'AI-assisted content production',
          'Visual content packages',
          'Platform-specific content',
        ],
      },
    ],
  },
  {
    id: 'design-branding',
    number: '04',
    shortName: 'Design & Brand',
    title: 'Design & Branding',
    heroImage: '/assets/images/services/service_design_branding.jpg',
    heroImageAlt: 'Editorial brand identity packaging, stationery, and color palette chips representing Design & Branding',
    heroHeadline: 'Make your brand impossible to overlook.',
    overview:
      'We create thoughtful visual identities and digital designs that help businesses establish a recognizable presence and communicate with confidence.',
    serviceTags: [
      'Brand Identity',
      'Graphic Design',
      'UI/UX Design',
      '3D Design',
    ],
    offerings: [
      {
        id: 'brand-identity-logo',
        title: 'Brand Identity & Logo Design',
        description:
          'Logos, brand guidelines, typography, and visual identity systems that give your business a consistent look.',
        icon: 'palette',
      },
      {
        id: 'graphic-marketing-design',
        title: 'Graphic & Marketing Design',
        description:
          'Social media graphics, promotional designs, banners, posters, and digital marketing materials.',
        icon: 'pen-tool',
      },
      {
        id: 'website-app-ui-ux',
        title: 'Website & App Design (UI/UX)',
        description:
          'User-focused website and app interfaces, wireframes, prototypes, and interface redesigns.',
        icon: 'layout',
      },
      {
        id: '3d-digital-design',
        title: '3D & Digital Design',
        description:
          '3D product renders, digital models, illustrations, and creative visual assets.',
        icon: 'box',
      },
    ],
    benefits: [
      'Build a recognizable brand.',
      'Maintain visual consistency.',
      'Create better digital experiences.',
    ],
    intro:
      'We give businesses a distinctive visual identity and design language.',
    positioning: 'We give ideas their visual identity.',
    outcomeStatement: 'A consistent identity and experience across every touchpoint.',
    ctaLabel: 'Shape Your Brand Identity',
    accent: {
      hex: '#F59E0B',
      softBg: 'bg-amber-500/10',
      border: 'border-amber-500/30',
      hoverBorder: 'hover:border-amber-400/60',
      text: 'text-amber-300',
      dot: 'bg-amber-400',
      gradientText: 'from-amber-200 via-amber-400 to-orange-400',
      buttonBg:
        'bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold shadow-[0_0_28px_rgba(245,158,11,0.3)]',
      cardGradient: 'from-[#1A1610] via-[#1B1712] to-[#080C18]',
      glow: 'rgba(245, 158, 11, 0.2)',
    },
    subcategories: [
      {
        id: 'brand-identity',
        name: 'Brand Identity',
        items: [
          'Logo design',
          'Brand color systems',
          'Typography systems',
          'Brand guidelines',
          'Visual identity development',
          'Brand identity refreshes',
        ],
      },
      {
        id: 'graphic-design',
        name: 'Graphic Design',
        items: [
          'Promotional graphics',
          'Posters & banners',
          'Marketing materials',
          'Social media designs',
          'Digital advertisements',
          'Presentation design',
        ],
      },
      {
        id: 'ui-ux-design',
        name: 'UI/UX Design',
        items: [
          'Website interface design',
          'Mobile app design',
          'UX research & wireframes',
          'Interactive prototypes',
          'Design systems',
          'Product interface redesigns',
        ],
      },
      {
        id: '3d-digital-visual-design',
        name: '3D & Digital Visual Design',
        items: [
          '3D product rendering',
          '3D assets & models',
          'Digital illustrations',
          'Visual concepts',
          'Creative compositions',
          '3D assets for digital products',
        ],
      },
    ],
  },
  {
    id: 'devops-cloud',
    number: '05',
    shortName: 'DevOps & Cloud',
    title: 'DevOps & Cloud Solutions',
    heroImage: '/assets/images/services/service_devops_cloud.jpg',
    heroImageAlt: 'Isometric cloud servers, container modules, and optical deployment pipelines representing DevOps & Cloud Solutions',
    heroHeadline: 'Reliable infrastructure for everything you build.',
    overview:
      'We help businesses deploy and manage their digital products through reliable hosting, automated deployment workflows, cloud infrastructure, and ongoing monitoring.',
    serviceTags: [
      'Cloud Hosting',
      'Deployment',
      'DevOps',
      'Infrastructure',
      'Monitoring',
    ],
    offerings: [
      {
        id: 'cloud-infrastructure-hosting',
        title: 'Cloud Infrastructure & Hosting',
        description:
          'Set up and configure cloud servers, application hosting, databases, and storage environments.',
        icon: 'server',
      },
      {
        id: 'devops-deployment',
        title: 'DevOps & Deployment',
        description:
          'Automate application builds, releases, and deployments with reliable CI/CD workflows.',
        icon: 'git-branch',
      },
      {
        id: 'containerization-infrastructure',
        title: 'Containerization & Infrastructure',
        description:
          'Configure Docker environments, containerized applications, and infrastructure management.',
        icon: 'container',
      },
      {
        id: 'security-monitoring-reliability',
        title: 'Security, Monitoring & Reliability',
        description:
          'Configure SSL, backups, monitoring, and essential infrastructure security.',
        icon: 'shield',
      },
      {
        id: 'cloud-optimization-scaling',
        title: 'Cloud Optimization & Scaling',
        description:
          'Improve infrastructure performance, optimize resource usage, and prepare applications to scale.',
        icon: 'trending-up',
      },
    ],
    benefits: [
      'Reliable application deployment.',
      'Better infrastructure visibility.',
      'Room to grow as your business expands.',
    ],
    intro:
      'We deploy, scale, and maintain digital products with reliable cloud infrastructure and automated workflows.',
    positioning: 'We deploy, scale, and maintain digital products.',
    outcomeStatement: 'Reliable infrastructure to launch and support your products.',
    ctaLabel: 'Discuss Cloud & DevOps',
    accent: {
      hex: '#00DDEB',
      softBg: 'bg-[#00DDEB]/10',
      border: 'border-[#00DDEB]/30',
      hoverBorder: 'hover:border-[#00DDEB]/60',
      text: 'text-[#00DDEB]',
      dot: 'bg-[#00DDEB]',
      gradientText: 'from-[#00DDEB] via-[#6D8BFF] to-[#7957D5]',
      buttonBg:
        'bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-semibold shadow-[0_0_28px_rgba(0,221,235,0.3)]',
      cardGradient: 'from-[#0D1A26] via-[#0E162B] to-[#080C18]',
      glow: 'rgba(0, 221, 235, 0.2)',
    },
    subcategories: [
      {
        id: 'cloud-hosting',
        name: 'Cloud Hosting',
        items: [
          'Cloud servers & compute setup',
          'Application hosting',
          'Managed databases & storage',
        ],
      },
      {
        id: 'devops-cicd',
        name: 'Deployment & CI/CD',
        items: [
          'Automated builds & releases',
          'CI/CD deployment pipelines',
          'Staging & production environments',
        ],
      },
      {
        id: 'containers-docker',
        name: 'Containerization',
        items: [
          'Docker environment setup',
          'Containerized applications',
          'Infrastructure management',
        ],
      },
      {
        id: 'security-monitoring',
        name: 'Security & Monitoring',
        items: [
          'SSL & essential security',
          'Automated backups',
          'Uptime & performance monitoring',
        ],
      },
    ],
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      "Understanding the client's goals, challenges and requirements.",
  },
  {
    number: '02',
    title: 'Design',
    description: 'Planning the experience, solution and direction.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Developing, integrating and bringing the solution to life.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Testing, deployment and delivery.',
  },
  {
    number: '05',
    title: 'Evolve',
    description:
      'Continuous improvements, enhancements and ongoing support when required.',
  },
];

export const SERVICE_COMBINATIONS: ServiceCombination[] = [
  {
    id: 'brand-website',
    left: 'Brand Identity',
    right: 'Website Development',
    leftPillar: '04',
    rightPillar: '01',
    summary:
      'Establish a cohesive visual language and launch a custom-engineered digital presence in one unified direction.',
  },
  {
    id: 'shopify-ai-photo',
    left: 'Shopify Store',
    right: 'AI Product Photography',
    leftPillar: '01',
    rightPillar: '03',
    summary:
      'Pair a tailored Shopify storefront with studio-grade product visuals and campaign imagery built for conversion.',
  },
  {
    id: 'saas-ai-integration',
    left: 'Custom SaaS',
    right: 'AI Integration',
    leftPillar: '01',
    rightPillar: '02',
    summary:
      'Architect scalable software enhanced with conversational assistants, intelligent search, and AI-driven product features.',
  },
  {
    id: 'workflow-custom-software',
    left: 'Workflow Automation',
    right: 'Custom Software',
    leftPillar: '02',
    rightPillar: '01',
    summary:
      'Connect internal business applications with n8n workflows, automated lead routing, and real-time tool synchronization.',
  },
  {
    id: 'mobile-backend',
    left: 'Mobile App',
    right: 'Backend Engineering',
    leftPillar: '01',
    rightPillar: '01',
    summary:
      'Deliver cross-platform iOS and Android applications backed by clean APIs, databases, and maintainable architecture.',
  },
  {
    id: 'campaign-ai-video',
    left: 'Product Campaign',
    right: 'AI Video Content',
    leftPillar: '03',
    rightPillar: '03',
    summary:
      'Combine high-impact commercial imagery with short-form AI video ads and motion creatives across social platforms.',
  },
];
