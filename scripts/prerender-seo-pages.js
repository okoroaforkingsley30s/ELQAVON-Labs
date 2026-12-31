import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ADMIN_PAGE_SEO, PRIVATE_PAGE_SEO, PRODUCT_PAGE_SEO, PUBLIC_PAGE_SEO, SITE_URL } from '../src/config/seo.js';
import { PRODUCTS } from '../src/config/products.js';
import { SHOWROOM_PRODUCTS } from '../src/config/showroomProducts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const isVercelPreview = process.env.VERCEL_ENV === 'preview';
const navLinks = [
  ['Home', '/'],
  ['About', '/about/'],
  ['Services', '/services/'],
  ['Portfolio', '/portfolio/'],
  ['Careers', '/careers/'],
  ['Blog', '/blog/'],
  ['Contact', '/contact/'],
];
const appRoutes = [
  '/login', '/register', '/forgot-password', '/reset-password',
  '/admin', '/admin/projects', '/admin/partners', '/admin/certificates',
  '/admin/services', '/admin/blog', '/admin/team', '/admin/contacts',
  '/admin/testimonials', '/admin/careers',
  '/admin/Dashboard', '/admin/AdminProjects', '/admin/AdminPartners',
  '/admin/AdminCertificates', '/admin/AdminBlog', '/admin/AdminServices',
  '/admin/AdminTeam', '/admin/AdminContacts', '/admin/AdminTestimonials',
  '/admin/AdminCareers',
];

const escapeHtml = value => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

function setMeta(html, attribute, key, content) {
  const escaped = escapeHtml(content);
  const expression = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/?\\s*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escaped}" />`;
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', `    ${tag}\\n  </head>`);
}

function makePage(html, pathname, page) {
  const canonical = `${SITE_URL}${pathname === '/' ? '/' : `${pathname}/`}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  let output = html.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  output = setMeta(output, 'name', 'description', page.description);
  output = setMeta(output, 'property', 'og:title', page.title);
  output = setMeta(output, 'property', 'og:description', page.description);
  output = setMeta(output, 'property', 'og:url', canonical);
  output = setMeta(output, 'name', 'twitter:title', page.title);
  output = setMeta(output, 'name', 'twitter:description', page.description);
  if (isVercelPreview || page.indexable === false) output = setMeta(output, 'name', 'robots', 'noindex, nofollow');
  output = output.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, `<link rel="canonical" href="${canonical}" />`);

  const links = navLinks.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('');
  const staticMarkup = pathname === '/'
    ? `<main class="showroom-static-content"><section><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p></section><section aria-labelledby="static-products"><h2 id="static-products">Our Solution Ecosystem</h2><ul>${SHOWROOM_PRODUCTS.map(product => `<li><a href="${product.path}/"><strong>${escapeHtml(product.name)}</strong></a><p>${escapeHtml(product.summary)}</p></li>`).join('')}</ul></section><nav aria-label="Site pages"><ul>${links}</ul></nav><p><a href="https://elqavon.space">elqavon.space</a> · <a href="mailto:hello@elqavon.space">hello@elqavon.space</a></p></main>`
    : `<main aria-label="Page introduction"><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p><nav aria-label="Site pages"><ul>${links}</ul></nav></main>`;
  output = output.replace('<div id="root"></div>', `<div id="root">${staticMarkup}</div>`);

  if (pathname === '/about') {
    const product = PRODUCTS.find(item => item.id === 'arkone');
    if (product) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: product.name,
        description: product.description,
        applicationCategory: 'BusinessApplication',
        author: { '@id': `${SITE_URL}/#organization` },
        url: `${SITE_URL}/about/#${product.id}`,
      };
      output = output.replace('</head>', `    <script id="elqavon-product-schema" type="application/ld+json">${JSON.stringify(schema)}</script>\\n  </head>`);
    }
  }

  return output.replaceAll('\\n', '\n');
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
for (const [pathname, page] of Object.entries(PUBLIC_PAGE_SEO)) {
  const document = makePage(template, pathname, page);
  if (pathname === '/') {
    await writeFile(path.join(dist, 'index.html'), document);
  } else {
    const routeDirectory = path.join(dist, pathname.slice(1));
    await mkdir(routeDirectory, { recursive: true });
    await writeFile(path.join(routeDirectory, 'index.html'), document);
  }
}

for (const [pathname, page] of Object.entries(PRODUCT_PAGE_SEO)) {
  const product = SHOWROOM_PRODUCTS.find(item => item.path === pathname);
  let document = makePage(template, pathname, page);
  const productMarkup = `<main><article><header><h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(page.intro)}</p><p>Availability: ${escapeHtml(product.availability)}</p><p><a href="mailto:hello@elqavon.space?subject=${encodeURIComponent(`Product enquiry: ${product.name}`)}">Contact sales</a></p></header><section><h2>Product imagery</h2><p>Approved product photographs or screenshots have not been supplied.</p></section><section><h2>Features and capabilities</h2><p>Approved features and capabilities have not been supplied for publication.</p></section><section><h2>Technical specifications</h2><p>Approved technical specifications have not been supplied for publication.</p></section><section><h2>Supported integrations</h2><p>Approved supported integrations have not been supplied for publication.</p></section><section><h2>Industries and use cases</h2><p>Approved industries and use cases have not been supplied for publication.</p></section><section><h2>Product catalogue</h2><p>No approved catalogue is available for this product yet.</p></section><section><h2>Technical datasheet</h2><p>No approved technical datasheet is available for this product yet.</p></section><p><a href="/">Return to homepage</a></p></article></main>`;
  document = document.replace(/<main aria-label="Page introduction">[\s\S]*?<\/main>/, productMarkup);
  const routeDirectory = path.join(dist, pathname.replace(/^\//, ''));
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, 'index.html'), document);
}

for (const pathname of appRoutes) {
  const isAdmin = pathname.startsWith('/admin');
  const page = PRIVATE_PAGE_SEO[pathname] || (isAdmin ? ADMIN_PAGE_SEO : null);
  const { title, description, heading } = page;
  let document = template.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  document = setMeta(document, 'name', 'description', description);
  document = setMeta(document, 'name', 'robots', 'noindex, nofollow');
  document = setMeta(document, 'property', 'og:title', title);
  document = setMeta(document, 'property', 'og:description', description);
  document = document.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, '');
  const shell = `<main aria-label="ELQAVON restricted area"><h1>${heading}</h1><p>${description}</p><p><a href="/">Return to ELQAVON</a></p></main>`;
  document = document.replace('<div id="root"></div>', `<div id="root">${shell}</div>`);
  const routeDirectory = path.join(dist, pathname.replace(/^\//, ''));
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, 'index.html'), document);
}

let notFoundDocument = template.replace(/<title>[^<]*<\/title>/i, '  <title>Page not found | ELQAVON</title>');
notFoundDocument = setMeta(notFoundDocument, 'name', 'robots', 'noindex, nofollow');
notFoundDocument = notFoundDocument.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, '');
const notFoundMarkup = '<main aria-label="Page not found" class="elqavon-not-found"><p>404</p><h1>This page could not be found.</h1><p>The address may be incorrect or the page may have moved.</p><a href="/">Return to ELQAVON</a></main>';
notFoundDocument = notFoundDocument.replace('<div id="root"></div>', `<div id="root">${notFoundMarkup}</div>`);
await writeFile(path.join(dist, '404.html'), notFoundDocument);

if (isVercelPreview) {
  await writeFile(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
}
