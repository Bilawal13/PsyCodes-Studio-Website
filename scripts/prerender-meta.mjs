import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://www.psycodestudio.tech';
const DEFAULT_IMAGE = `${SITE_URL}/assets/banner/psycodes_banner_dark.png`;
const DIST_DIR = path.resolve('dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

const ROUTES = [
  {
    route: '/services',
    title: 'Services | PsyCodes Studio',
    description:
      'Software engineering, AI automation, commercial media production, brand design, and DevOps & Cloud solutions under one multidisciplinary studio.',
  },
  {
    route: '/services/development',
    title: 'Development & Engineering | PsyCodes Studio',
    description:
      'Custom web applications, e-commerce, mobile apps, SaaS platforms, and game development engineered for reliability and growth.',
  },
  {
    route: '/services/ai-automation',
    title: 'AI & Automation | PsyCodes Studio',
    description:
      'Workflow automation, AI assistants, custom LLM integrations, and intelligent business operations tailored to your team.',
  },
  {
    route: '/services/content-media',
    title: 'Content & Media Production | PsyCodes Studio',
    description:
      'Commercial photography, brand campaigns, AI-assisted creative media, and high-impact digital video production.',
  },
  {
    route: '/services/design-branding',
    title: 'Design & Branding | PsyCodes Studio',
    description:
      'Visual identity systems, UI/UX product design, interactive web interfaces, and bespoke 3D product visuals.',
  },
  {
    route: '/services/devops-cloud',
    title: 'DevOps & Cloud Solutions | PsyCodes Studio',
    description:
      'Cloud architecture, CI/CD pipelines, containerization, infrastructure security, and reliable production deployments.',
  },
  {
    route: '/lab',
    title: 'PsyCodes Lab — Projects & Prototypes | PsyCodes Studio',
    description:
      'Explore selected builds, custom software, AI systems, and interactive prototypes crafted inside PsyCodes Studio Lab.',
  },
  {
    route: '/arcade',
    title: 'PsyCodes Arcade — Interactive Browser Games | PsyCodes Studio',
    description:
      'Play browser-ready interactive games and explore in-development prototypes built by PsyCodes Studio.',
  },
  {
    route: '/about',
    title: 'About PsyCodes Studio | Karachi Digital Product Studio',
    description:
      'Meet the founders and engineers behind PsyCodes Studio — built in Karachi, collaborating remotely with ambitious teams worldwide.',
  },
  {
    route: '/contact',
    title: 'Contact PsyCodes Studio | Start a Project',
    description:
      'Tell us about your project, product idea, or automation goal. Get a direct response from the PsyCodes Studio team.',
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | PsyCodes Studio',
    description: 'How PsyCodes Studio collects, stores, and protects inquiry and newsletter data.',
  },
  {
    route: '/terms',
    title: 'Terms of Service | PsyCodes Studio',
    description: 'Terms governing use of the PsyCodes Studio website, services, and interactive experiences.',
  },
];

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('prerender-meta: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

for (const entry of ROUTES) {
  const canonical = `${SITE_URL}${entry.route}`;
  let html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${escapeAttr(entry.title)}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${escapeAttr(entry.description)}" />`
    )
    .replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${escapeAttr(canonical)}" />`
    )
    .replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${escapeAttr(entry.title)}" />`
    )
    .replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${escapeAttr(entry.description)}" />`
    )
    .replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${escapeAttr(canonical)}" />`
    )
    .replace(
      /<meta property="og:image" content=".*?" \/>/,
      `<meta property="og:image" content="${escapeAttr(DEFAULT_IMAGE)}" />`
    )
    .replace(
      /<meta name="twitter:title" content=".*?" \/>/,
      `<meta name="twitter:title" content="${escapeAttr(entry.title)}" />`
    )
    .replace(
      /<meta name="twitter:description" content=".*?" \/>/,
      `<meta name="twitter:description" content="${escapeAttr(entry.description)}" />`
    );

  const outDir = path.join(DIST_DIR, entry.route.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`prerender-meta: generated route metadata HTML for ${ROUTES.length} public routes.`);
