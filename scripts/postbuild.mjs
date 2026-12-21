// Runs after `vite build`.
// 1. Writes dist/<route>/index.html for every route with that page's own
//    <title>, description, canonical and Open Graph tags, so link previews
//    (LinkedIn, WhatsApp, Slack) and crawlers see the right values.
// 2. Writes dist/sitemap.xml from the same route list.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { site, routes } = JSON.parse(readFileSync(join(root, 'content/routes.json'), 'utf8'));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

// Every case study in content/work.ts must have a route, or it would 404 in production.
const workSrc = readFileSync(join(root, 'content/work.ts'), 'utf8');
const missing = [...workSrc.matchAll(/slug: '([^']+)',\s*kind: '(professional|concept)'/g)]
  .map(([, slug, kind]) => (kind === 'concept' ? `/concepts/${slug}` : `/work/${slug}`))
  .filter((p) => !routes.some((r) => r.path === p));
if (missing.length) throw new Error(`postbuild: add these to content/routes.json: ${missing.join(', ')}`);

const START = '<!--seo-start-->';
const END = '<!--seo-end-->';
if (!template.includes(START) || !template.includes(END)) {
  throw new Error('postbuild: SEO markers missing from dist/index.html');
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const head = (r, { noindex = false } = {}) => {
  const url = site + r.path;
  const image = site + r.image;
  return [
    START,
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex' : 'index, follow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${r.path === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:site_name" content="Abhijith AK — UI/UX Designer" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    END,
  ].join('\n    ');
};

const render = (r, opts) => template.replace(new RegExp(`${START}[\\s\\S]*?${END}`), head(r, opts));

for (const r of routes) {
  const file = r.path === '/' ? join(dist, 'index.html') : join(dist, r.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(r));
}

// Vercel serves this with a 404 status for any URL that has no file.
writeFileSync(
  join(dist, '404.html'),
  render({ ...routes[0], path: '/', title: `Page not found — ${routes[0].title}` }, { noindex: true }),
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${site}${r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`)
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

console.log(`postbuild: wrote ${routes.length} route pages, 404.html and sitemap.xml`);
