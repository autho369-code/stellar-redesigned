// Prerenders every route to static HTML after `vite build` (runs as postbuild).
//
// Output: dist/<route>.html with the page's real markup, Helmet meta,
// and JSON-LD baked in — so Bing and AI crawlers (which don't run JS) see
// full pages instead of an empty <div id="root">.
//
// Vercel serves these static files before applying the SPA rewrite in
// vercel.json, so client-side navigation keeps working unchanged.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getChicagoPublicationDate } from './publication-date.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicationCutoff = getChicagoPublicationDate();

// 1. Build the SSR bundle
console.log('[prerender] building SSR bundle…');
execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-server --logLevel warn', {
  cwd: root,
  stdio: 'inherit',
});

const { render, llmsBusinessFacts, llmsFullText, llmsPublishedGuides } = await import(pathToFileURL(join(root, 'dist-server/entry-server.js')).href);

// 1b. /llms.txt: the "## Business facts" section comes from src/data/business.ts
// (the one facts file), so a name or portfolio change is a single edit.
for (const file of [join(root, 'public/llms.txt'), join(root, 'dist/llms.txt')]) {
  const src = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  // Function replacement: the facts contain a "$" price, which a replacement
  // string would read as a capture-group reference.
  const next = src.replace(/(## Business facts\n\n)[\s\S]*?(\n\n## )/, (_m, head, tail) => `${head}${llmsBusinessFacts()}${tail}`);
  if (next === src && !src.includes(llmsBusinessFacts())) {
    throw new Error(`[prerender] could not find the "## Business facts" section in ${file}`);
  }
  writeFileSync(file, next);
}

// 1b-2. Latest guides: the 30 newest published guides, regenerated on every build,
// so each scheduled guide appears in llms.txt and llms-full.txt on its publication day.
const guides = llmsPublishedGuides(30);
const guideLines = guides.map((g) => `- [${g.title}](https://www.stellarpropertygroup.com/blog/${g.slug}) (${g.date}): ${g.summary}`).join('\n');
const GUIDES_START = '<!-- latest-guides:start -->';
const GUIDES_END = '<!-- latest-guides:end -->';
for (const file of [join(root, 'public/llms.txt'), join(root, 'dist/llms.txt')]) {
  const src = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const block = `${GUIDES_START}\n${guideLines}\n${GUIDES_END}`;
  const next = src.includes(GUIDES_START)
    ? src.replace(new RegExp(`${GUIDES_START}[\\s\\S]*?${GUIDES_END}`), () => block)
    : src.replace('## Owner and resident guides', () => `## Latest board guides\n\nNewest first; each guide opens with a short answer and ends with its sources.\n\n${block}\n\n## Owner and resident guides`);
  if (next === src && !src.includes(block)) throw new Error(`[prerender] could not add latest guides to ${file}`);
  writeFileSync(file, next);
}

// 1c. /llms-full.txt is generated whole from src/data/business.ts, plus the latest guides.
for (const file of [join(root, 'public/llms-full.txt'), join(root, 'dist/llms-full.txt')]) {
  writeFileSync(file, `${llmsFullText().replace(/\n+$/, '')}\n\n## Latest board guides\n\n${guideLines}\n`);
}

// 2. Collect routes (same sources as generate-sitemap.mjs)
const staticRoutes = [
  '/',
  '/about',
  '/about/mirsad-cerimovic',
  '/services',
  '/services/condominium-management',
  '/services/hoa-management',
  '/services/townhome-management',
  '/services/financial-management',
  '/services/maintenance-coordination',
  '/services/board-support',
  '/services/violation-management',
  '/services/high-rise-condominium-management',
  '/services/small-condo-association-management',
  '/services/resale-disclosures',
  '/service-areas',
  '/property-management-chicago',
  '/property-management-north-shore',
  '/pricing',
  '/reviews',
  '/case-studies/6150-n-kenmore-roof',
  '/blog',
  '/blog/topic/board-governance-illinois-law',
  '/blog/topic/association-finance-reserves',
  '/blog/topic/choosing-association-management',
  '/blog/topic/building-operations-capital-planning',
  '/contact',
  '/resources',
  '/condo-living',
  '/ai-info',
  '/fact-sheet',
  '/site-map',
  '/tools/compare-management-proposals',
  '/board-toolkit',
  '/how-to-choose-condo-management-company-chicago',
  '/how-to-switch-condo-management-companies-illinois',
  '/privacy-policy',
  '/terms-of-service',
];

// The building-operations topic hub went live 2026-08-13 with the first
// published owner-education posts in that cluster (previously gated to
// 2026-08-22 while the cluster had no published content).

const neighborhoodsSrc = readFileSync(join(root, 'src/data/neighborhoods.ts'), 'utf8');
const neighborhoodSlugs = [...neighborhoodsSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const blogDir = join(root, 'src/data/blog-posts');
const blogSlugs = [];
for (const file of readdirSync(blogDir)) {
  if (!file.endsWith('.ts') || file === 'index.ts') continue;
  const src = readFileSync(join(blogDir, file), 'utf8');
  const slugMatches = [...src.matchAll(/\bslug:\s*'([^']+)'/g)];

  for (let index = 0; index < slugMatches.length; index++) {
    const match = slugMatches[index];
    const nextMatch = slugMatches[index + 1];
    const postSource = src.slice(match.index, nextMatch?.index ?? src.length);
    const slug = match[1];
    const date = postSource.match(/\bdate:\s*'([^']+)'/)?.[1];

    if (!date) {
      throw new Error(`Blog post '${slug}' in ${file} has no publication date.`);
    }

    if (date <= publicationCutoff) blogSlugs.push(slug);
  }
}

const routes = [
  ...staticRoutes,
  '/knowledge',
  // Form confirmation page: prerendered so a direct load carries its
  // noindex, nofollow tag. Deliberately NOT in the sitemap.
  '/contact/thanks',
  ...neighborhoodSlugs.map((s) => `/property-management-${s}`),
  ...blogSlugs.map((s) => `/blog/${s}`),
];

// 3. Render each route into the built template
const template = readFileSync(join(root, 'dist/index.html'), 'utf8');
let ok = 0;
const failed = [];

for (const route of routes) {
  try {
    const { appHtml, helmet } = render(route);

    let html = template;
    // Strip the template's static <title> and meta description — Helmet
    // provides the per-route versions.
    html = html.replace(/<title>[\s\S]*?<\/title>\s*/, '');
    html = html.replace(/<meta name="description"[^>]*>\s*/, '');

    const head = [
      helmet.title.toString(),
      helmet.meta.toString(),
      helmet.link.toString(),
      helmet.script.toString(),
    ]
      .filter(Boolean)
      .join('\n    ');

    html = html.replace('</head>', `    ${head}\n  </head>`);
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    if (route === '/') {
      writeFileSync(join(root, 'dist/index.html'), html);
    } else {
      const outputFile = join(root, 'dist', `${route.slice(1)}.html`);
      mkdirSync(dirname(outputFile), { recursive: true });
      writeFileSync(outputFile, html);
    }
    ok++;
  } catch (err) {
    failed.push({ route, err: String(err).slice(0, 200) });
  }
}

rmSync(join(root, 'dist-server'), { recursive: true, force: true });

console.log(`[prerender] ${ok}/${routes.length} routes prerendered`);
if (failed.length) {
  console.error('[prerender] FAILED routes:');
  for (const f of failed) console.error(`  ${f.route}: ${f.err}`);
  process.exit(1);
}
