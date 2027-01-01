import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import { ADMIN_PAGE_SEO, CAPABILITY_PAGE_SEO, INDUSTRY_PAGE_SEO, INSIGHT_PAGE_SEO, PRIVATE_PAGE_SEO, PRODUCT_PAGE_SEO, PUBLIC_PAGE_SEO, SITE_URL } from '../src/config/seo.js';
import { SHOWROOM_PRODUCTS } from '../src/config/showroomProducts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const deploymentEnvironment = process.env.VERCEL_ENV ?? process.env.VERCEL_TARGET_ENV ?? process.env.VITE_VERCEL_ENV;
const isVercelPreview = deploymentEnvironment?.toLowerCase() === 'preview';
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
const footerHeadings = ['Company', 'Capabilities', 'Solutions', 'Resources', 'Get in Touch'];
const projectFormSource = await readFile(path.join(root, 'src/pages/StartProject.jsx'), 'utf8');
assert.match(projectFormSource, /function ProjectField\s*\(/, 'Project form field component must have a stable module-level identity');
assert.ok(projectFormSource.indexOf('function ProjectField') < projectFormSource.indexOf('export default function StartProject'), 'ProjectField must be declared outside StartProject render');
assert.doesNotMatch(projectFormSource, /const Field\s*=\s*\(/, 'Project form must not recreate field component identities during typing');
function checkFooter(html, pathname) {
  const footer = html.match(/<footer\b[^>]*class="[^"]*elqavon-site-footer[^"]*"[\s\S]*?<\/footer>/i)?.[0];
  assert.ok(footer, `${pathname} must prerender the shared footer`);
  assert.doesNotMatch(footer, /link\.path\.startsWith\(['"]mailto:/, `${pathname} footer must not expose raw route conditions`);
  assert.doesNotMatch(footer, /\?\s*\([^)]*\)\s*:\s*\(/, `${pathname} footer must not expose a raw JSX conditional`);
  for (const heading of footerHeadings) {
    assert.equal(footer.split(`>${heading}<`).length - 1, 1, `${pathname} footer must render ${heading} exactly once`);
  }
  assert.match(footer, /href="mailto:hello@elqavon\.space"/, `${pathname} footer must provide the approved accessible email destination`);
  assert.match(footer, /href="\/about"/, `${pathname} footer must provide its internal About route`);
  assert.doesNotMatch(footer, /href="(?:undefined|null|#)"/, `${pathname} footer links must have real destinations`);
}

const vite = await createServer({
  configFile: false,
  root,
  plugins: [react()],
  resolve: { alias: { '@': path.join(root, 'src') } },
  server: { middlewareMode: true },
  appType: 'custom',
});
try {
  const { default: Footer } = await vite.ssrLoadModule('/src/components/layout/Footer.jsx');
  const renderedFooter = renderToStaticMarkup(React.createElement(StaticRouter, { location: '/' }, React.createElement(Footer)));
  checkFooter(`<footer class="elqavon-site-footer">${renderedFooter}</footer>`, 'React-rendered footer');
  for (const [label, destination] of [
    ['About ELQAVON', '/about'], ['Mission and Vision', '/about'], ['Careers', '/careers'],
    ['Partnership enquiries', '/contact?enquiry=partnership'], ['Software Engineering', '/capabilities/software-engineering'],
    ['Banking Technology', '/capabilities/banking-financial-technology'], ['Cybersecurity', '/capabilities/cybersecurity-privacy-and-identity'],
    ['AI and Automation', '/capabilities/artificial-intelligence-and-automation'], ['Cloud and Infrastructure', '/capabilities/cloud-data-and-infrastructure'],
    ['Business Systems', '/portfolio'], ['Banking Solutions', '/portfolio'], ['Security Solutions', '/portfolio'],
    ['Connected Infrastructure', '/portfolio'], ['All Products', '/portfolio'], ['Knowledge Centre', '/blog'],
    ['Industry Guides', '/blog#knowledge-industries'], ['Product Information', '/portfolio'], ['Trust Centre', '/trust'],
    ['Start a Project', '/start-a-project/'], ['Request a Quotation', '/contact?enquiry=quote'],
    ['Request Consultation', '/contact?enquiry=custom_project'], ['Contact ELQAVON', '/contact'],
  ]) {
    assert.equal(renderedFooter.split(`>${label}<`).length - 1, 1, `Footer must render ${label} exactly once`);
    assert.ok(renderedFooter.includes(`href="${destination}"`), `Footer ${label} must point to ${destination}`);
  }
} finally {
  await vite.close();
}

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">[\s\S]*<\/urlset>\s*$/);
const sitemapUrls = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map(match => match[1]);
const indexableCount = Object.values(PUBLIC_PAGE_SEO).filter(page => page.indexable !== false).length
  + Object.values(CAPABILITY_PAGE_SEO).filter(page => page.indexable !== false).length;
assert.equal(sitemapUrls.length, indexableCount, 'Sitemap must contain every approved indexable page exactly once');
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap URLs must be unique');

const brandedBuilding = await readFile(path.join(dist, 'assets/media/showroom-building-illustration-branded.jpg'));
assert.ok(brandedBuilding.length > 100_000, 'Branded illustrative building artwork must be in the build output');
const texture = await readFile(path.join(dist, 'assets/brand/paper-grain.svg'), 'utf8');
assert.match(texture, /<feFuncA[^>]*tableValues="0 0\.03"/, 'Shared paper grain alpha must remain subtle at 3%');
const cssFiles = (await readdir(path.join(dist, 'assets'))).filter(file => file.endsWith('.css'));
assert.ok(cssFiles.length > 0, 'Production CSS bundle must be emitted');
const css = (await Promise.all(cssFiles.map(file => readFile(path.join(dist, 'assets', file), 'utf8')))).join('\n');
for (const animation of ['showroom-architecture-glint', 'showroom-architecture-drift', 'showroom-hero-atmosphere', 'showroom-button-sheen', 'showroom-industry-sequence', 'showroom-atmosphere', 'showroom-carousel-track', 'showroom-carousel-controls']) {
  assert.ok(css.includes(animation), `Desktop showroom animation must be present in the production CSS: ${animation}`);
}
assert.match(css, /@media\s*\(min-width:\s*1025px\)/, 'Product carousel styles must stay desktop-only');
assert.match(css, /prefers-reduced-motion:\s*reduce/, 'Production CSS must retain reduced-motion support');
assert.doesNotMatch(css, /\.showroom-home::after\s*\{[^}]*paper-grain/, 'Do not apply a compounded full-screen grain overlay to the showroom');
for (const product of SHOWROOM_PRODUCTS) {
  const artwork = await readFile(path.join(dist, 'assets/media', `product-${product.slug}.jpg`));
  assert.ok(artwork.length > 20_000, `A separate product illustration must be in the build output for ${product.name}`);
}

const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
const notFound = await readFile(path.join(dist, '404.html'), 'utf8');
assert.match(notFound, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, '404 document must be noindex');
assert.doesNotMatch(notFound, /<link rel="canonical"/i, '404 document must not claim a public canonical URL');
assert.match(notFound, /<h1>This page could not be found\.<\/h1>/i, 'Vercel 404 document must contain useful branded not-found content');
if (isVercelPreview) {
  assert.match(robots, /^User-agent: \*\s+Allow: \//m);
  assert.doesNotMatch(robots, /^Sitemap:/m, 'Preview robots must not expose a crawlable sitemap');
} else {
assert.match(robots, new RegExp(`^Sitemap: ${SITE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/sitemap\\.xml$`, 'm'));

  assert.match(robots, /^User-agent: \*\s+Allow: \//m);
}

const pageTitles = new Set();
const pageDescriptions = new Set();
for (const [pathname, expected] of Object.entries(PUBLIC_PAGE_SEO)) {
  const html = await readRoute(pathname);
  const title = textTag(html, /<title>([^<]+)<\/title>/i, `${pathname} title`);
  const description = textTag(html, /<meta name="description" content="([^"]+)"\s*\/?\s*>/i, `${pathname} description`);
  const canonical = textTag(html, /<link rel="canonical" href="([^"]+)"\s*\/?\s*>/i, `${pathname} canonical`);
  assert.equal(title.replaceAll('&amp;', '&'), expected.title, `${pathname} title must match its SEO definition`);
  assert.equal(canonical, `${SITE_URL}${pathname === '/' ? '/' : `${pathname}/`}`, `${pathname} canonical must match the sitemap convention`);
  assert.ok(description.length >= 40, `${pathname} description must be substantive`);
  assert.ok(!pageDescriptions.has(description), `Page description must be unique: ${pathname}`);
  pageDescriptions.add(description);
  const heading = textTag(html, /<h1\b[^>]*>([^<]+)<\/h1>/i, `${pathname} heading`);
  assert.equal(decodeHtml(heading), expected.heading, `${pathname} prerendered heading must match the visible page heading`);
  const escapedPublicIntro = expected.intro.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  assert.ok(html.includes(escapedPublicIntro), `${pathname} prerender must include the exact public introduction`);
  assert.ok(!pageTitles.has(title), `Page title must be unique: ${title}`);
  pageTitles.add(title);
  if (expected.indexable === false) {
    assert.match(html, /<meta name="robots" content="noindex/i, `${pathname} must remain noindex`);
    assert.ok(!sitemapUrls.includes(canonical), `${pathname} must remain outside the sitemap`);
  } else {
    assert.ok(sitemapUrls.includes(canonical), `${pathname} canonical URL must appear in the sitemap`);
  }
  if (isVercelPreview) {
    assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, `${pathname} preview HTML must be noindex`);
  } else if (expected.indexable !== false) {
    assert.doesNotMatch(html, /<meta name="robots" content="noindex/i, `${pathname} production HTML must not inherit preview noindex`);
  }
}

const projectEnquiry = await readRoute('/start-a-project');
for (const content of ['Organisation details', 'Project category', 'Business challenge and desired outcome', 'Budget, currency and preferred timeline', 'Review and submit', 'Do not include passwords']) {
  assert.ok(projectEnquiry.includes(content), `Project enquiry prerender must explain ${content}`);
}
const trustCentre = await readRoute('/trust');
assert.match(trustCentre, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, 'Trust hub must remain noindex until its policies are reviewed');
assert.ok(!sitemapUrls.includes(`${SITE_URL}/trust/`), 'Unapproved Trust Centre content must stay out of the sitemap');

const solutionsPage = await readRoute('/portfolio');
for (const heading of ['Business and Enterprise Solutions', 'Banking and Financial Technology', 'Security and Intelligent Technology', 'Connected Infrastructure and Innovation', 'Discuss your requirements']) {
  assert.ok(solutionsPage.includes(heading), `Solutions catalogue prerender must include ${heading}`);
}
for (const product of SHOWROOM_PRODUCTS) {
  assert.ok(solutionsPage.includes(`href="${product.path}/"`), `Solutions catalogue must link to ${product.name}`);
  assert.ok(solutionsPage.includes(product.summary), `Solutions catalogue must describe ${product.name}`);
}
assert.doesNotMatch(solutionsPage, /Selected Work|A Growing Record of Delivery|Delivered Project/, 'Solutions catalogue must not imply unverified project delivery');

for (const [pathname, expected] of Object.entries(PRODUCT_PAGE_SEO)) {
  const html = await readRoute(pathname);
  const title = textTag(html, /<title>([^<]+)<\/title>/i, `${pathname} title`);
  const description = textTag(html, /<meta name="description" content="([^"]+)"\s*\/?\s*>/i, `${pathname} description`);
  const canonical = textTag(html, /<link rel="canonical" href="([^"]+)"\s*\/?\s*>/i, `${pathname} canonical`);
  assert.equal(title.replaceAll('&amp;', '&'), expected.title);
  assert.ok(description.length >= 40);
  assert.ok(!pageDescriptions.has(description), `Page description must be unique: ${pathname}`);
  pageDescriptions.add(description);
  assert.equal(canonical, `${SITE_URL}${pathname}/`);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, `${pathname} must remain noindex until approved product information is published`);
  assert.doesNotMatch(html, /<form\b|<input\b|<table\b/i, `${pathname} must not contain authentication or protected data`);
  assert.ok(!sitemapUrls.includes(canonical), `${pathname} must not enter the sitemap before its content is approved`);
  assert.equal(decodeHtml(textTag(html, /<h1\b[^>]*>([^<]+)<\/h1>/i, `${pathname} heading`)), expected.heading);
  const escapedProductIntro = expected.intro.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  assert.ok(html.includes(escapedProductIntro), `${pathname} prerender must include the exact customer-facing product overview`);
  assert.ok(!pageTitles.has(title), `Page title must be unique: ${title}`);
  pageTitles.add(title);
  for (const section of ['About the Solution', 'Features and Capabilities', 'Business Benefits', 'How It Works', 'Industries and Applications', 'Technical Information', 'Product Resources', 'Frequently Asked Questions', 'Contact Sales']) {
    assert.ok(html.includes(section), `${pathname} must contain the customer-facing ${section} section`);
  }
}

for (const [pathname, expected] of [...Object.entries(INDUSTRY_PAGE_SEO), ...Object.entries(INSIGHT_PAGE_SEO)]) {
  const html = await readRoute(pathname);
  const title = textTag(html, /<title>([^<]+)<\/title>/i, `${pathname} title`);
  const description = textTag(html, /<meta name="description" content="([^"]+)"\s*\/?\s*>/i, `${pathname} description`);
  const canonical = textTag(html, /<link rel="canonical" href="([^"]+)"\s*\/?\s*>/i, `${pathname} canonical`);
  assert.equal(title.replaceAll('&amp;', '&'), expected.title, `${pathname} title must match its SEO definition`);
  assert.equal(canonical, `${SITE_URL}${pathname}/`);
  assert.ok(description.length >= 40);
  assert.ok(!pageDescriptions.has(description), `Page description must be unique: ${pathname}`);
  pageDescriptions.add(description);
  assert.equal(decodeHtml(textTag(html, /<h1\b[^>]*>([^<]+)<\/h1>/i, `${pathname} heading`)), expected.heading);
  const escapedPublicIntro = expected.intro.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  assert.ok(html.includes(escapedPublicIntro), `${pathname} prerender must include the exact customer-facing introduction`);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, `${pathname} must remain noindex pending content approval`);
  assert.ok(!sitemapUrls.includes(canonical), `${pathname} must not enter the sitemap before approval`);
  assert.ok(!pageTitles.has(title), `Page title must be unique: ${title}`);
  pageTitles.add(title);
}

for (const [pathname, expected] of Object.entries(CAPABILITY_PAGE_SEO)) {
  const html = await readRoute(pathname);
  const title = textTag(html, /<title>([^<]+)<\/title>/i, `${pathname} title`);
  const description = textTag(html, /<meta name="description" content="([^"]+)"\s*\/?\s*>/i, `${pathname} description`);
  const canonical = textTag(html, /<link rel="canonical" href="([^"]+)"\s*\/?\s*>/i, `${pathname} canonical`);
  assert.equal(title.replaceAll('&amp;', '&'), expected.title);
  assert.equal(canonical, `${SITE_URL}${pathname}/`);
  assert.ok(description.length >= 40);
  assert.ok(!pageDescriptions.has(description), `Page description must be unique: ${pathname}`);
  pageDescriptions.add(description);
  assert.equal(decodeHtml(textTag(html, /<h1\b[^>]*>([^<]+)<\/h1>/i, `${pathname} heading`)), expected.heading);
  const escapedIntro = expected.intro.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  assert.ok(html.includes(escapedIntro), `${pathname} must prerender its exact capability overview`);
  assert.ok(sitemapUrls.includes(canonical), `${pathname} canonical must appear in the sitemap`);
  if (isVercelPreview) {
    assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i, `${pathname} preview HTML must be noindex`);
  } else {
    assert.doesNotMatch(html, /<meta name="robots" content="noindex/i, `${pathname} approved capability page must be indexable in production`);
  }
  for (const heading of ['Problems this work can address', 'ELQAVON service offering', 'Business benefits', 'Applications and industries', 'Relevant technologies', 'Integration considerations', 'Frequently asked questions', 'Related ELQAVON solutions']) {
    assert.ok(html.includes(heading), `${pathname} must include ${heading}`);
  }
}

const privateContentLeak = /\b(?:internal milestone|development status|technical debt|production readiness report|repository information|developer notes|unimplemented feature register|missing asset register|simulator status|roadmap tracking|commercial release|current evidence and limitations|a monitoring prototype|not supplied for this project)\b/i;
for (const file of await readdir(path.join(dist, 'assets'))) {
  if (!file.endsWith('.js')) continue;
  const bundle = await readFile(path.join(dist, 'assets', file), 'utf8');
  assert.doesNotMatch(bundle, privateContentLeak, `${file} must not bundle private engineering records or status text`);
}
for (const pathname of [...Object.keys(PUBLIC_PAGE_SEO), ...Object.keys(PRODUCT_PAGE_SEO), ...Object.keys(INDUSTRY_PAGE_SEO), ...Object.keys(INSIGHT_PAGE_SEO), ...Object.keys(CAPABILITY_PAGE_SEO)]) {
  const html = await readRoute(pathname);
  assert.doesNotMatch(html, privateContentLeak, `${pathname} must not expose private engineering records in prerendered HTML, metadata or JSON-LD`);
}

const homepage = await readRoute('/');
const decodedHomepage = decodeHtml(homepage);
for (const product of SHOWROOM_PRODUCTS) {
  assert.match(decodedHomepage, new RegExp(`<a href="${product.path}/"><strong>${product.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</strong></a>`), `Homepage prerender must link to ${product.name}`);
  assert.ok(decodedHomepage.includes(product.summary), `Homepage prerender must include approved flyer copy for ${product.name}`);
}
const homeSchemas = [...homepage.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => JSON.parse(match[1]));
assert.ok(homeSchemas.some(schema => schema['@type'] === 'Organization' && schema.name === 'Elqavon Technologies Limited'));
assert.ok(homeSchemas.some(schema => schema['@type'] === 'WebSite' && schema.url === SITE_URL));

const about = await readRoute('/about');
const aboutSchemas = [...about.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(match => JSON.parse(match[1]));
assert.ok(aboutSchemas.some(schema => schema['@graph']?.some(item => item['@type'] === 'AboutPage')), 'Company page must describe its actual purpose in structured data');
for (const heading of ['Who we are', 'About ELQAVON', 'Our mission', 'Our vision', 'Technology expertise', 'How we work', 'Our values', 'Innovation and responsibility', 'Why choose ELQAVON', 'Industries and applications', 'Our solution ecosystem', 'Partnership opportunities']) {
  assert.ok(about.includes(heading), `Company prerender must include ${heading}`);
}
assert.doesNotMatch(about, /ArkOne|ArkPay|OraChat|OraConnect/i, 'Company page must not expose unrelated legacy product claims');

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

console.log(`SEO output checks passed: ${sitemapUrls.length} sitemap pages, ${Object.keys(CAPABILITY_PAGE_SEO).length} capability routes, ${Object.keys(PRODUCT_PAGE_SEO).length} noindex product routes, ${Object.keys(INDUSTRY_PAGE_SEO).length} noindex industry routes, ${Object.keys(INSIGHT_PAGE_SEO).length} noindex knowledge articles, ${privatePaths.length} noindex app routes, ${homeSchemas.length + 1} structured data objects.`);
