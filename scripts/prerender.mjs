import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { render, portfolio } from '../.ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const candidate = portfolio.siteUrl || process.env.URL || process.env.DEPLOY_PRIME_URL || '';
let origin = '';
if (candidate) {
  const parsed = new URL(candidate);
  if (!['https:', 'http:'].includes(parsed.protocol)) throw new Error('siteUrl must use HTTPS or HTTP.');
  origin = parsed.origin;
}
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const routes = ['/', ...portfolio.projects.map(project => `/work/${project.slug}`), '/404'];
for (const path of routes) {
  const project = portfolio.projects.find(item => path === `/work/${item.slug}`);
  const title = project ? `${project.brand} — ${portfolio.name}` : path === '/404' ? `Page not found — ${portfolio.name}` : portfolio.seo.title;
  const description = project?.description ?? portfolio.seo.description;
  const canonical = origin ? `${origin}${path}` : '';
  const metadata = [
    `<title>${escape(title)}</title>`,
    `<meta name="rendered-path" content="${escape(path)}" />`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta name="robots" content="${path === '/404' ? 'noindex, follow' : 'index, follow'}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(portfolio.name)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    ...(origin ? [
      `<meta name="site-origin" content="${escape(origin)}" />`,
      `<link rel="canonical" href="${escape(canonical)}" />`,
      `<meta property="og:url" content="${escape(canonical)}" />`,
      `<meta property="og:image" content="${escape(origin + portfolio.seo.socialImage)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escape(portfolio.seo.title)}" />`,
      `<meta name="twitter:image" content="${escape(origin + portfolio.seo.socialImage)}" />`,
    ] : []),
  ].join('\n    ');
  const html = template.replace(/<title>.*?<\/title>/s, '').replace('<!--portfolio-metadata-->', metadata).replace('<!--app-html-->', render(path));
  const destination = path === '/' ? 'dist/index.html' : path === '/404' ? 'dist/404.html' : `dist${path}/index.html`;
  await mkdir(destination.slice(0, destination.lastIndexOf('/')), { recursive: true });
  await writeFile(destination, html);
}
const urls = origin ? routes.filter(route => route !== '/404').map(route => `  <url><loc>${escape(origin + route)}</loc></url>`).join('\n') : '  <!-- Set portfolio.siteUrl or deploy on Netlify to generate absolute URLs. -->';
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
await rm('.ssr', { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages. ${origin ? `SEO origin: ${origin}` : 'Set portfolio.siteUrl or deploy on Netlify to populate canonical URLs and sitemap.'}`);
