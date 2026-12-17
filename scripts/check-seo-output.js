import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ADMIN_PAGE_SEO, PRIVATE_PAGE_SEO, PUBLIC_PAGE_SEO, SITE_URL } from '../src/config/seo.js';
import { PRODUCTS } from '../src/config/products.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const vercelConfig = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'));
assert.equal(vercelConfig.buildCommand, 'npm run build');
assert.equal(vercelConfig.outputDirectory, 'dist');
assert.equal(vercelConfig.trailingSlash, true);
assert.equal(vercelConfig.rewrites, undefined, 'Do not add a catch-all rewrite that masks real 404 responses');
const readRoute = pathname => readFile(
  pathname === '/'
    ? path.join(dist, 'index.html')
    : path.join(dist, pathname.slice(1), 'index.html'),
  'utf8',
);
const textTag = (html, pattern, label) => {
  const match = html.match(pattern);
  assert.ok(match?.[1], `${label} must be present`);
  return match[1];
};
const decodeHtml = value => value
  .replaceAll('&amp;', '&')
  .replaceAll('&quot;', '"')
  .replaceAll('&lt;', '<')
  .replaceAll('&gt;', '>');

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">[\s\S]*<\/urlset>\s*$/);
const sitemapUrls = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(sitemapUrls.length, Object.keys(PUBLIC_PAGE_SEO).length, 'Sitemap must contain every public page exactly once');
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap URLs must be unique');

const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
if (process.env.VERCEL_ENV === 'preview') {
  assert.match(robots, /^User-agent: \*\s+Allow: \//m);
  assert.doesNotMatch(robots, /^Sitemap:/m, 'Preview robots must not expose a crawlable sitemap');
} else {
assert.match(robots, new RegExp(`^Sitemap: ${SITE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/sitemap\\.xml$`, 'm'));

  assert.match(robots, /^User-agent: \*\s+Allow: \//m);
}

const pageTitles = new Set();
for (const [pathname, expected] of Object.entries(PUBLIC_PAGE_SEO)) {
  const html = await readRoute(pathname);
  const title = textTag(html, /<title>([^<]+)<\/title>/i, `${pathname} title`);
  const description = textTag(html, /<meta name="description" content="([^"]+)"\s*\/?\s*>/i, `${pathname} description`);
  const canonical = textTag(html, /<link rel="canonical" href="([^"]+)"\s*\/?\s*>/i, `${pathname} canonical`);
  assert.equal(title.replaceAll('&amp;', '&'), expected.title, `${pathname} title must match its SEO definition`);
  assert.equal(canonical, `${SITE_URL}${pathname === '/' ? '/' : `${pathname}/`}`, `${pathname} canonical must match the sitemap convention`);
  assert.ok(description.length >= 40, `${pathname} description must be substantive`);
  const heading = textTag(html, /<h1\b[^>]*>([^<]+)<\/h1>/i, `${pathname} heading`);
  const intro = textTag(html, /<p>([^<]+)<\/p>/i, `${pathname} introduction`);
  assert.equal(decodeHtml(heading), expected.heading, `${pathname} prerendered heading must match the visible page heading`);
  assert.equal(decodeHtml(intro), expected.intro, `${pathname} prerendered introduction must match visible page copy`);
  assert.ok(!pageTitles.has(title), `Page title must be unique: ${title}`);
  pageTitles.add(title);
  assert.ok(sitemapUrls.includes(canonical), `${pathname} canonical URL must appear in the sitemap`);
  if (process.env.VERCEL_ENV === 'preview') {
    assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, `${pathname} preview HTML must be noindex`);
  } else {
    assert.doesNotMatch(html, /<meta name="robots" content="noindex/i, `${pathname} production HTML must not inherit preview noindex`);
  }
}

const homepage = await readRoute('/');
const homeSchemas = [...homepage.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => JSON.parse(match[1]));
assert.ok(homeSchemas.some(schema => schema['@type'] === 'Organization' && schema.name === 'Elqavon Technologies Limited'));
assert.ok(homeSchemas.some(schema => schema['@type'] === 'WebSite' && schema.url === SITE_URL));

const about = await readRoute('/about');
const productMatch = about.match(/<script id="elqavon-product-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/i);
assert.ok(productMatch, 'About page must include its applicable software product schema');
const productSchema = JSON.parse(productMatch[1]);
const arkOne = PRODUCTS.find(product => product.id === 'arkone');
assert.equal(productSchema['@type'], 'SoftwareApplication');
assert.equal(productSchema.name, arkOne.name);
assert.equal(productSchema.description, arkOne.description);

const privatePaths = [
  '/login', '/register', '/forgot-password', '/reset-password',
  '/admin', '/admin/projects', '/admin/partners', '/admin/certificates',
  '/admin/services', '/admin/blog', '/admin/team', '/admin/contacts',
  '/admin/testimonials', '/admin/careers',
  '/admin/Dashboard', '/admin/AdminProjects', '/admin/AdminPartners',
  '/admin/AdminCertificates', '/admin/AdminBlog', '/admin/AdminServices',
  '/admin/AdminTeam', '/admin/AdminContacts', '/admin/AdminTestimonials',
  '/admin/AdminCareers',
];
for (const pathname of privatePaths) {
  const html = await readRoute(pathname);
  const expectedPrivatePage = PRIVATE_PAGE_SEO[pathname] || ADMIN_PAGE_SEO;
  assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, `${pathname} must be noindex`);
  assert.doesNotMatch(html, /<link rel="canonical"/i, `${pathname} must not claim a public canonical URL`);
  assert.match(html, new RegExp(`<h1>${expectedPrivatePage.heading}</h1>`), `${pathname} must render a safe, route-accurate access shell`);
  assert.doesNotMatch(html, /<form\b|<input\b|<table\b/i, `${pathname} must not prerender account forms or protected records`);
}

console.log(`SEO output checks passed: ${sitemapUrls.length} public pages, ${privatePaths.length} noindex app routes, ${homeSchemas.length + 1} structured data objects.`);
