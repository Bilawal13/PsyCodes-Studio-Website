export interface StudioPrinciple {
  number: string;
  title: string;
  description: string;
  accentHex: string;
  accentText: string;
}

export interface StudioWorkStage {
  number: string;
  title: string;
  description: string;
}

export interface StudioTeamMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  portrait: string;
  bio: string;
  extendedNote?: string;
  specialties: string[];
  links?: {
    github?: string;
    linkedin?: string;
  };
}

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    number: '01',
    title: 'Curiosity Over Convention',
    description:
      'We explore possibilities, question assumptions and remain open to better ways of solving problems.',
    accentHex: '#4263EB',
    accentText: 'text-[#6D8BFF]',
  },
  {
    number: '02',
    title: 'Engineering With Purpose',
    description:
      'We believe good technology should solve meaningful problems, not simply exist to look impressive.',
    accentHex: '#00DDEB',
    accentText: 'text-[#00DDEB]',
  },
  {
    number: '03',
    title: 'Creativity Meets Technology',
    description:
      'We bring design, imagination and engineering together to create experiences that are both functional and memorable.',
    accentHex: '#7957D5',
    accentText: 'text-[#A78BFA]',
  },
  {
    number: '04',
    title: 'Always Evolving',
    description:
      'We experiment, learn and continuously improve our craft as technology and possibilities evolve.',
    accentHex: '#EC4899',
    accentText: 'text-pink-400',
  },
];

export const STUDIO_WORK_STAGES: StudioWorkStage[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      "We begin by understanding the idea, the problem and the people we're building for.",
  },
  {
    number: '02',
    title: 'Explore',
    description:
      'We explore possibilities, identify the right approach and establish a clear direction.',
  },
  {
    number: '03',
    title: 'Create',
    description:
      'We combine engineering, design and creativity to bring the solution to life.',
  },
  {
    number: '04',
    title: 'Refine',
    description:
      'We test, refine and improve the experience with attention to detail.',
  },
  {
    number: '05',
    title: 'Deliver',
    description:
      'We prepare the solution for launch and support the next stage of its journey where required.',
  },
];

/**
 * Verified PsyCodes Studio team roster.
 * Add additional verified team members here as the studio grows;
 * the AboutPage team showcase adapts automatically to any team size.
 */
export const STUDIO_TEAM: StudioTeamMember[] = [
  {
    id: 'bilawal-feroze',
    name: 'Bilawal Feroze',
    role: 'Founder & Lead Systems Architect',
    badge: 'Founder',
    portrait: '/assets/founder/bilawal_feroze.jpg',
    bio: 'Founder of PsyCodes Studio. Focused on full-stack software engineering, intelligent AI automation, interactive experiences, and thoughtful digital architecture.',
    extendedNote:
      'Leading technical direction and hands-on execution across web platforms, mobile applications, AI pipelines, and experimental game builds.',
    specialties: [
      'Full-Stack Engineering',
      'AI & Automation',
      'Mobile & Cross-Platform',
      'Game Development',
    ],
    links: {
      github: 'https://github.com/Bilawal13',
      linkedin: 'https://linkedin.com/in/bilawalferoze',
    },
  },
  {
    id: 'adil-feroze',
    name: 'Adil Feroze',
    role: 'Co-Founder & Senior Software Engineer',
    badge: 'Co-Founder · Devsinc',
    portrait: '/assets/team/adil_feroze.jpg',
    bio: 'Co-Founder of PsyCodes Studio and Senior Software Engineer with 3+ years of experience, currently building production software at Devsinc. A standout web developer known for architectural clarity, sharp problem-solving, and crafting fast, resilient web applications from concept to scale.',
    extendedNote:
      'Brings deep full-stack web engineering mastery—combining modern frontend precision, clean backend API design, and performance-first execution to turn ambitious product ideas into seamless digital platforms.',
    specialties: [
      'Web Development',
      'Senior Software Engineering',
      'Full-Stack Architecture',
      '3+ Years Experience',
      'Devsinc',
    ],
  },
  {
    id: 'shuja-ahmed',
    name: 'Shuja Ahmed',
    role: 'DevOps & Cloud Engineer',
    badge: 'DevOps Engineer · 2+ Yrs',
    portrait: '/assets/team/shuja_ahmed.jpg',
    bio: 'Professional DevOps Engineer with 2+ years of hands-on experience owning end-to-end cloud infrastructure, automated CI/CD pipelines, containerization, security hardening, and production reliability.',
    extendedNote:
      'Handles everything modern DevOps demands—from cloud server provisioning, Docker orchestration, and automated zero-downtime deployments to SSL, backups, monitoring, and performance scaling.',
    specialties: [
      'Cloud Infrastructure',
      'CI/CD & Automation',
      'Docker & Containers',
      'Security & Monitoring',
      '2+ Years Experience',
    ],
  },
];
