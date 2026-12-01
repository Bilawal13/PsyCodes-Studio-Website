import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST_DIR = path.resolve('dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function loadEnvFile(filePath) {
  const vars = {};
  if (!fs.existsSync(filePath)) return vars;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match) {
      vars[match[1]] = match[2].replace(/^["']|["']$/g, '').trim();
    }
  }
  return vars;
}

const fileEnv = {
  ...loadEnvFile(path.resolve('.env')),
  ...loadEnvFile(path.resolve('.env.local')),
};

function getEnv(key, fallback = '') {
  return (process.env[key] || fileEnv[key] || fallback).trim();
}

const SITE_URL = getEnv('VITE_SITE_URL', 'https://www.psycodestudio.tech').replace(/\/+$/, '');
const SUPABASE_URL = getEnv('VITE_SUPABASE_URL');
const SUPABASE_ANON_KEY = getEnv('VITE_SUPABASE_ANON_KEY');
const DEFAULT_IMAGE = `${SITE_URL}/assets/banner/psycodes_banner_dark.png`;
const TODAY = new Date().toISOString().slice(0, 10);

export const STATIC_CORE_ROUTES = [
  {
    route: '/services',
    title: 'Services | PsyCodes Studio',
    description:
      'Software engineering, AI automation, commercial media production, brand design, and DevOps & Cloud solutions under one multidisciplinary studio.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    route: '/lab',
    title: 'PsyCodes Lab — Projects & Prototypes | PsyCodes Studio',
    description:
      'Explore selected builds, custom software, AI systems, and interactive prototypes crafted inside PsyCodes Studio Lab.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    route: '/arcade',
    title: 'PsyCodes Arcade — Interactive Browser Games | PsyCodes Studio',
    description:
      'Play browser-ready interactive games and explore in-development prototypes built by PsyCodes Studio.',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    route: '/about',
    title: 'About PsyCodes Studio | Karachi Digital Product Studio',
    description:
      'Meet the founders and engineers behind PsyCodes Studio — built in Karachi, collaborating remotely with ambitious teams worldwide.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    route: '/contact',
    title: 'Contact PsyCodes Studio | Start a Project',
    description:
      'Tell us about your project, product idea, or automation goal. Get a direct response from the PsyCodes Studio team.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | PsyCodes Studio',
    description: 'How PsyCodes Studio collects, stores, and protects inquiry and newsletter data.',
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    route: '/terms',
    title: 'Terms of Service | PsyCodes Studio',
    description: 'Terms governing use of the PsyCodes Studio website, services, and interactive experiences.',
    priority: '0.3',
    changefreq: 'yearly',
  },
];

export const CANONICAL_PILLAR_ROUTES = [
  {
    id: 'development',
    route: '/services/development',
    title: 'Development & Engineering | PsyCodes Studio',
    description:
      'Custom web applications, e-commerce, mobile apps, SaaS platforms, and game development engineered for reliability and growth.',
  },
  {
    id: 'ai-automation',
    route: '/services/ai-automation',
    title: 'AI & Automation | PsyCodes Studio',
    description:
      'Workflow automation, AI assistants, custom LLM integrations, and intelligent business operations tailored to your team.',
  },
  {
    id: 'content-media',
    route: '/services/content-media',
    title: 'Content & Media Production | PsyCodes Studio',
    description:
      'Commercial photography, brand campaigns, AI-assisted creative media, and high-impact digital video production.',
  },
  {
    id: 'design-branding',
    route: '/services/design-branding',
    title: 'Design & Branding | PsyCodes Studio',
    description:
      'Visual identity systems, UI/UX product design, interactive web interfaces, and bespoke 3D product visuals.',
  },
  {
    id: 'devops-cloud',
    route: '/services/devops-cloud',
    title: 'DevOps & Cloud Solutions | PsyCodes Studio',
    description:
      'Cloud architecture, CI/CD pipelines, containerization, infrastructure security, and reliable production deployments.',
  },
];

/**
 * Resolves service pillar SEO routes using the exact same explicit initialization rule
 * as the runtime application:
 * - `initialized === false` → all 5 canonical static pillar routes.
 * - `initialized === true` → ONLY published canonical pillars present in `services`
 *   (if `services` is empty, returns `[]` — never restores hidden static routes).
 */
export function resolvePrerenderServiceRoutes(catalog) {
  // Never restore static default routes when a configured Supabase RPC failed
  if (catalog?.status === 'error') {
    return [];
  }

  const initialized = Boolean(catalog?.initialized);
  const services = Array.isArray(catalog?.services) ? catalog.services : [];

  if (!initialized) {
    return CANONICAL_PILLAR_ROUTES.map((p) => ({
      route: p.route,
      title: p.title,
      description: p.description,
      priority: '0.8',
      changefreq: 'monthly',
    }));
  }

  const publishedBySlug = new Map(
    services.filter((s) => s && s.published !== false && s.slug).map((s) => [s.slug, s])
  );

  return CANONICAL_PILLAR_ROUTES.filter((p) => publishedBySlug.has(p.id)).map((p) => {
    const record = publishedBySlug.get(p.id);
    return {
      route: p.route,
      title: record?.title ? `${record.title} | PsyCodes Studio` : p.title,
      description: record?.description || p.description,
      priority: '0.8',
      changefreq: 'monthly',
    };
  });
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveAbsoluteImage(imagePath) {
  if (!imagePath) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return `${SITE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
}

function hasSupabaseCreds() {
  return (
    Boolean(SUPABASE_URL) &&
    Boolean(SUPABASE_ANON_KEY) &&
    !SUPABASE_URL.includes('your-project-id') &&
    !SUPABASE_ANON_KEY.includes('your-supabase-anon-key')
  );
}

async function fetchPublicServicesCatalog() {
  if (!hasSupabaseCreds()) {
    return { status: 'unconfigured', initialized: false, services: [] };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_public_services_catalog`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
      signal: controller.signal,
    });
    if (!res.ok) {
      return {
        status: 'error',
        initialized: false,
        services: [],
        error: `HTTP ${res.status} ${res.statusText}`,
      };
    }
    const data = await res.json();
    const row = Array.isArray(data) ? data[0] : data;
    if (!row || typeof row.initialized !== 'boolean') {
      return {
        status: 'error',
        initialized: false,
        services: [],
        error: 'Malformed RPC response from get_public_services_catalog.',
      };
    }
    return {
      status: 'ok',
      initialized: row.initialized,
      services: Array.isArray(row.services) ? row.services : [],
    };
  } catch (err) {
    return {
      status: 'error',
      initialized: false,
      services: [],
      error: err instanceof Error ? err.message : 'Network error or timeout',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchPublishedTable(table, selectCols) {
  if (!hasSupabaseCreds()) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${table}?published=eq.true&select=${encodeURIComponent(selectCols)}&order=display_order.asc`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        signal: controller.signal,
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function buildRouteHtml(baseHtml, entry) {
  const canonical = `${SITE_URL}${entry.route}`;
  const ogImage = resolveAbsoluteImage(entry.image);

  return baseHtml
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
      `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
    )
    .replace(
      /<meta name="twitter:title" content=".*?" \/>/,
      `<meta name="twitter:title" content="${escapeAttr(entry.title)}" />`
    )
    .replace(
      /<meta name="twitter:description" content=".*?" \/>/,
      `<meta name="twitter:description" content="${escapeAttr(entry.description)}" />`
    )
    .replace(
      /<meta name="twitter:image" content=".*?" \/>/,
      `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
    );
}

export function generateSitemapXml(routes, siteUrl = SITE_URL) {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, '');
  const urls = [
    { route: '/', changefreq: 'weekly', priority: '1.0' },
    ...routes.map((r) => ({
      route: r.route,
      changefreq: r.changefreq || 'monthly',
      priority: r.priority || '0.7',
    })),
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeAttr(`${cleanSiteUrl}${u.route}`)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function main() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    console.error('prerender-meta: dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  let baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
  baseHtml = baseHtml.replaceAll('https://www.psycodestudio.tech', SITE_URL);
  fs.writeFileSync(BASE_HTML_PATH, baseHtml, 'utf8');

  const [servicesCatalog, publishedProjects, publishedGames] = await Promise.all([
    fetchPublicServicesCatalog(),
    fetchPublishedTable('projects', 'slug,title,short_description,description,cover_image,published'),
    fetchPublishedTable('games', 'slug,title,description,cover_image,thumbnail,published'),
  ]);

  if (servicesCatalog.status === 'error') {
    const msg = `prerender-meta: Supabase credentials are configured, but get_public_services_catalog RPC failed (${servicesCatalog.error}). Refusing to silently restore default static service routes.`;
    if (process.env.PRERENDER_ALLOW_INCOMPLETE === 'true') {
      console.warn(`${msg} Proceeding with incomplete SEO service routes because PRERENDER_ALLOW_INCOMPLETE=true.`);
    } else {
      console.error(msg);
      process.exit(1);
    }
  }

  const pillarRoutes = resolvePrerenderServiceRoutes(servicesCatalog);

  const projectRoutes = (publishedProjects || [])
    .filter((p) => p.published === true && p.slug)
    .map((p) => ({
      route: `/lab/${p.slug}`,
      title: `${p.title} | PsyCodes Lab`,
      description: p.short_description || p.description || `${p.title} by PsyCodes Studio.`,
      image: p.cover_image,
      priority: '0.8',
      changefreq: 'monthly',
    }));

  const gameRoutes = (publishedGames || [])
    .filter((g) => g.published === true && g.slug)
    .map((g) => ({
      route: `/arcade/${g.slug}`,
      title: `${g.title} | PsyCodes Arcade`,
      description: g.description || `Play ${g.title} in PsyCodes Arcade.`,
      image: g.cover_image || g.thumbnail,
      priority: '0.7',
      changefreq: 'monthly',
    }));

  const allRoutes = [
    ...STATIC_CORE_ROUTES,
    ...pillarRoutes,
    ...projectRoutes,
    ...gameRoutes,
  ];

  for (const entry of allRoutes) {
    const html = buildRouteHtml(baseHtml, entry);
    const outDir = path.join(DIST_DIR, entry.route.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }

  const sitemapXml = generateSitemapXml(allRoutes, SITE_URL);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(
    `prerender-meta: site=${SITE_URL} | initialized=${servicesCatalog.initialized} | generated ${allRoutes.length} routes (${projectRoutes.length} projects, ${gameRoutes.length} games, ${pillarRoutes.length} service pillars) + dist/sitemap.xml`
  );
}

// Run only when executed directly via CLI (not when imported by Vitest)
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main();
}
