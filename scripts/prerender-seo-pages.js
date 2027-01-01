import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ADMIN_PAGE_SEO, CAPABILITY_PAGE_SEO, INDUSTRY_PAGE_SEO, INSIGHT_PAGE_SEO, PRIVATE_PAGE_SEO, PRODUCT_PAGE_SEO, PUBLIC_PAGE_SEO, SITE_URL } from '../src/config/seo.js';
import { SHOWROOM_PRODUCTS, SHOWROOM_PRODUCT_BY_SLUG } from '../src/config/showroomProducts.js';
import { getProductContent } from '../src/config/productContent.js';
import { INDUSTRY_BY_SLUG } from '../src/config/industryContent.js';
import { INSIGHT_BY_SLUG } from '../src/config/insightsContent.js';
import { COMPANY } from '../src/config/company.js';
import { BRAND } from '../src/config/brand.js';
import { COMPANY_PAGE_CONTENT } from '../src/config/companyPageContent.js';
import { CAPABILITY_BY_SLUG } from '../src/config/capabilityContent.js';
import { SOLUTION_GROUPS } from '../src/config/solutionGroups.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const deploymentEnvironment = process.env.VERCEL_ENV ?? process.env.VERCEL_TARGET_ENV ?? process.env.VITE_VERCEL_ENV;
const isVercelPreview = deploymentEnvironment?.toLowerCase() === 'preview';
const navLinks = [
  ['Home', '/'], ['Company', '/about/'], ['Capabilities', '/services/'], ['Solutions', '/portfolio/'],
  ['Insights', '/blog/'], ['Contact', '/contact/'], ['Start a Project', '/start-a-project/'],
];
const appRoutes = [
  '/login', '/register', '/forgot-password', '/reset-password',
  '/admin', '/admin/projects', '/admin/partners', '/admin/certificates',
  '/admin/services', '/admin/blog', '/admin/team', '/admin/contacts',
  '/admin/testimonials', '/admin/careers',
  '/admin/Dashboard', '/admin/AdminProjects', '/admin/AdminPartners',
  '/admin/AdminCertificates', '/admin/AdminBlog', '/admin/AdminServices',
  '/admin/AdminTeam', '/admin/AdminContacts', '/admin/AdminTestimonials', '/admin/AdminCareers',
];

const escapeHtml = value => String(value ?? '')
  .replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escapeXml = value => escapeHtml(value).replaceAll("'", '&apos;');

function setMeta(html, attribute, key, content) {
  const escaped = escapeHtml(content);
  const expression = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/?\\s*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escaped}" />`;
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function list(items, className = '') {
  return `<ul${className ? ` class="${className}"` : ''}>${items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function productMarkup(product, page) {
  const content = getProductContent(product);
  const related = content.related.map(slug => SHOWROOM_PRODUCT_BY_SLUG[slug]).filter(Boolean);
  const productLink = `/contact?product=${encodeURIComponent(product.slug)}&enquiry=`;
  return `<main><article class="elqavon-product-page"><nav aria-label="Breadcrumb"><a href="/">ELQAVON home</a> / <span>${escapeHtml(product.name)}</span></nav><header><p>ELQAVON Solution</p><h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(content.overview)}</p><p>Availability: ${escapeHtml(content.availability)}</p><figure><img src="${escapeHtml(product.artwork.src)}" alt="${escapeHtml(product.artwork.alt)}"><figcaption>Illustrative concept image.</figcaption></figure><p><a href="${productLink}demo">Request a demo</a> · <a href="${productLink}quote">Request a quote</a> · <a href="${productLink}catalogue">Request a catalogue</a> · <a href="${productLink}product_information">Contact sales</a></p></header><section><h2>About the Solution</h2><p>${escapeHtml(content.purpose)}</p></section><section><h2>Features and Capabilities</h2>${list(content.features)}</section><section><h2>Business Benefits</h2>${list(content.benefits)}</section><section><h2>How It Works</h2><ol>${content.workflow.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ol></section><section><h2>Industries and Applications</h2>${list(content.industries)}</section><section><h2>Technical Information</h2>${list(content.technical)}<h3>Integration and Customization</h3><p>Discuss systems, devices, interfaces and operating requirements with ELQAVON to scope integration and customization options.</p><h3>Deployment and Support</h3><p>Deployment and support arrangements are discussed for the requirements and environment in scope.</p></section><section><h2>Product Resources</h2><p>${escapeHtml(content.resourcePrompt)}</p><a href="${productLink}catalogue">Request product information</a></section><section><h2>Frequently Asked Questions</h2>${content.faqs.map(item => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`).join('')}</section>${related.length ? `<section><h2>Related Solutions</h2><ul>${related.map(item => `<li><a href="${item.path}/">${escapeHtml(item.name)}</a></li>`).join('')}</ul></section>` : ''}<section><h2>Contact Sales</h2><p>Discuss ${escapeHtml(product.name)} with ELQAVON.</p><a href="${productLink}product_information">Start a product enquiry</a></section></article></main>`;
}

function industryMarkup(industry) {
  const products = industry.products.map(slug => SHOWROOM_PRODUCT_BY_SLUG[slug]).filter(Boolean);
  return `<main><article><nav aria-label="Breadcrumb"><a href="/">ELQAVON</a> / <span>Industries</span> / <span>${escapeHtml(industry.name)}</span></nav><header><h1>${escapeHtml(industry.name)}</h1><p>${escapeHtml(industry.overview)}</p><a href="/contact?industry=${encodeURIComponent(industry.slug)}&enquiry=custom_project">Discuss your requirements</a></header><section><h2>Operational questions to address</h2>${list(industry.challenges)}</section><section><h2>Questions for discovery and procurement</h2><ol>${industry.checklist.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ol></section><section><h2>Product areas to discuss</h2><p>${escapeHtml(industry.caveat)}</p><ul>${products.map(item => `<li><a href="${item.path}/">${escapeHtml(item.name)}</a><p>${escapeHtml(item.summary)}</p></li>`).join('')}</ul></section><section><h2>Talk through an industry requirement</h2><a href="/contact?industry=${encodeURIComponent(industry.slug)}&enquiry=custom_project">Start an enquiry</a></section></article></main>`;
}

function insightMarkup(article) {
  const relatedProducts = article.productSlugs.map(slug => SHOWROOM_PRODUCT_BY_SLUG[slug]).filter(Boolean);
  const faqs = article.faqs?.length ? `<section><h2>Frequently asked questions</h2>${article.faqs.map(item => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`).join('')}</section>` : '';
  const readingMinutes = Math.max(1, Math.ceil([article.introduction, ...article.sections.flatMap(section => section.paragraphs)].join(' ').split(/\s+/).length / 220));
  const sectionId = heading => `article-${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return `<main><article><nav aria-label="Breadcrumb"><a href="/blog/">Knowledge Centre</a> / <span>${escapeHtml(article.category)}</span></nav><header><p>ELQAVON Knowledge Centre · ${escapeHtml(article.category)}</p><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(article.description)}</p><p>${readingMinutes} min read</p></header><p>${escapeHtml(article.introduction)}</p><details><summary>In this guide</summary><nav aria-label="Article contents"><ol>${article.sections.map(section => `<li><a href="#${sectionId(section.heading)}">${escapeHtml(section.heading)}</a></li>`).join('')}</ol></nav></details>${article.sections.map(section => `<section aria-labelledby="${sectionId(section.heading)}"><h2 id="${sectionId(section.heading)}">${escapeHtml(section.heading)}</h2>${section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}</section>`).join('')}${faqs}<aside><h2>Key takeaway</h2><p>${escapeHtml(article.takeaway)}</p></aside>${relatedProducts.length ? `<section><h2>Related ELQAVON product information</h2><ul>${relatedProducts.map(item => `<li><a href="${item.path}/">${escapeHtml(item.name)}</a></li>`).join('')}</ul></section>` : ''}<p><a href="/blog/">More from the knowledge centre</a></p></article></main>`;
}

function aboutMarkup(page) {
  const process = COMPANY_PAGE_CONTENT.process.map(([name, description]) => `<li><h3>${escapeHtml(name)}</h3><p>${escapeHtml(description)}</p></li>`).join('');
  const values = COMPANY_PAGE_CONTENT.values.map(value => `<li><h3>${escapeHtml(value.title)}</h3><p>${escapeHtml(value.description)}</p></li>`).join('');
  const expertise = COMPANY_PAGE_CONTENT.technologyExpertise.map(area => `<li><h3>${escapeHtml(area.title)}</h3><p>${escapeHtml(area.description)}</p></li>`).join('');
  const reasons = COMPANY_PAGE_CONTENT.whyElqavon.map(item => `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></li>`).join('');
  const productGroups = COMPANY_PAGE_CONTENT.productGroups.map(group => {
    const products = group.slugs.map(slug => SHOWROOM_PRODUCTS.find(product => product.slug === slug)).filter(Boolean);
    return `<section><h3>${escapeHtml(group.title)}</h3><ul>${products.map(product => `<li><a href="${product.path}/">${escapeHtml(product.name)}</a><p>${escapeHtml(product.summary)}</p></li>`).join('')}</ul></section>`;
  }).join('');
  return `<main><article><header><p>Company</p><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(COMPANY_PAGE_CONTENT.heroIntro)}</p><p>${escapeHtml(COMPANY_PAGE_CONTENT.heroDetail)}</p><a href="/contact?enquiry=custom_project">Start a Project</a></header><section><h2>Our mission</h2><p>${escapeHtml(COMPANY.mission)}</p><h2>Our vision</h2><p>${escapeHtml(COMPANY.vision)}</p></section><section><h2>Who we are</h2>${COMPANY_PAGE_CONTENT.whoWeAre.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}</section><section><h2>About ELQAVON</h2>${COMPANY_PAGE_CONTENT.aboutElqavon.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}<h2>Technology expertise</h2><ul>${expertise}</ul></section><section><h2>How we work</h2><p>Discover, design, engineer, integrate, deploy and support.</p><ol>${process}</ol></section><section><h2>Our values</h2><ul>${values}</ul></section><section><h2>Innovation and responsibility</h2><p>${escapeHtml(COMPANY_PAGE_CONTENT.responsibleTechnology)}</p><h2>Why choose ELQAVON</h2><ul>${reasons}</ul></section><section><h2>Industries and applications</h2><p>We welcome conversations about technology needs across business, finance, industry and public services. Requirements and product fit are considered for each organisation.</p>${list(COMPANY_PAGE_CONTENT.industries)}<a href="/blog/">Explore industry planning guides</a></section><section><h2>Our solution ecosystem</h2><p>Product scope, availability and integration needs are discussed for the requirements in view.</p>${productGroups}<a href="/portfolio/">View solutions and portfolio</a></section><section><h2>Partnership opportunities</h2><p>ELQAVON welcomes conversations about product requirements, technology services, systems integration and potential partnerships. Share the context and we can discuss a suitable next step.</p><a href="/contact?enquiry=custom_project">Discuss an opportunity</a></section></article></main>`;
}

function capabilityMarkup(capability) {
  const listSection = (heading, items) => `<section><h2>${escapeHtml(heading)}</h2>${list(items)}</section>`;
  const related = capability.related.map(slug => SHOWROOM_PRODUCT_BY_SLUG[slug]).filter(Boolean);
  return `<main><article><nav aria-label="Breadcrumb"><a href="/services/">Capabilities</a> / <span>${escapeHtml(capability.name)}</span></nav><header><p>ELQAVON capability</p><h1>${escapeHtml(capability.name)}</h1><p>${escapeHtml(capability.overview)}</p><p>ELQAVON can discuss the appropriate service scope after learning about the organisation, current environment and intended outcome.</p><a href="/contact?enquiry=custom_project&amp;capability=${encodeURIComponent(capability.slug)}">Request Consultation</a> <a href="/contact?enquiry=custom_project&amp;capability=${encodeURIComponent(capability.slug)}">Start a Project</a></header>${listSection('Problems this work can address', capability.problems)}${listSection('ELQAVON service offering', capability.offering)}${listSection('Business benefits', capability.benefits)}<section><h2>Applications and industries</h2><h3>Potential applications</h3>${list(capability.applications)}<h3>Relevant industries</h3>${list(capability.industries)}</section><section><h2>Relevant technologies</h2><p>${escapeHtml(capability.technologies)}</p></section><section><h2>Integration considerations</h2><p>${escapeHtml(capability.integrations)}</p></section><section><h2>Frequently asked questions</h2>${capability.faqs.map(item => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`).join('')}</section>${related.length ? `<section><h2>Related ELQAVON solutions</h2><ul>${related.map(product => `<li><a href="${product.path}/">${escapeHtml(product.name)}</a></li>`).join('')}</ul></section>` : ''}</article></main>`;
}

function solutionsMarkup(page) {
  const groups = SOLUTION_GROUPS.map(group => {
    const products = group.products.map(slug => SHOWROOM_PRODUCT_BY_SLUG[slug]).filter(Boolean);
    return `<section><h2>${escapeHtml(group.title)}</h2><p>${escapeHtml(group.description)}</p><ul>${products.map(product => `<li><a href="${product.path}/">${escapeHtml(product.name)}</a><p>${escapeHtml(product.summary)}</p><img src="${escapeHtml(product.artwork.src)}" alt="${escapeHtml(product.artwork.alt)}"></li>`).join('')}</ul></section>`;
  }).join('');
  return `<main><header><p>ELQAVON solutions</p><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p></header>${groups}<section><h2>Discuss your requirements</h2><p>Tell us about your operating context and desired outcome. We can discuss relevant solution areas, integration considerations and a suitable next step.</p><a href="/contact?enquiry=product">Contact Sales</a></section></main>`;
}

function servicesMarkup(page) {
  return `<main><header><p>Capabilities</p><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p><a href="/contact?enquiry=custom_project">Request Consultation</a> <a href="/portfolio/">Explore solutions</a></header><section><h2>Explore capabilities</h2><p>The technologies, deliverables and implementation plan are confirmed after discovery. No service description is a claim of a certification, fixed outcome or pre-agreed compatibility.</p><ul>${CAPABILITY_PAGE_SEO && Object.entries(CAPABILITY_PAGE_SEO).map(([route, capability]) => `<li><a href="${route}/">${escapeHtml(capability.heading)}</a><p>${escapeHtml(capability.intro)}</p></li>`).join('')}</ul></section><section><h2>Start with the business need</h2><p>Tell ELQAVON what your organisation is trying to improve, connect or build. We can discuss a suitable consultation and next step.</p><a href="/contact?enquiry=custom_project">Start a Project</a></section></main>`;
}

function schemaFor(pathname, page) {
  const canonical = `${SITE_URL}${pathname === '/' ? '/' : `${pathname}/`}`;
  const product = SHOWROOM_PRODUCTS.find(item => item.path === pathname);
  const industry = INDUSTRY_BY_SLUG[pathname.split('/').at(-1)];
  const article = INSIGHT_BY_SLUG[pathname.split('/').at(-1)];
  const capability = CAPABILITY_BY_SLUG[pathname.split('/').at(-1)];
  const graph = [];
  if (pathname !== '/') {
    const items = [{ '@type': 'ListItem', position: 1, name: 'ELQAVON', item: `${SITE_URL}/` }];
    if (article) items.push({ '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/blog/` });
    items.push({ '@type': 'ListItem', position: items.length + 1, name: page.heading, item: canonical });
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
  }
  if (pathname === '/about') graph.push({ '@type': 'AboutPage', name: page.heading, description: page.description, url: canonical, isPartOf: { '@type': 'WebSite', url: SITE_URL, name: BRAND.name } });
  if (product) graph.push({ '@type': 'Product', name: product.name, description: page.intro, brand: { '@type': 'Brand', name: BRAND.name }, manufacturer: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL }, url: canonical });
  if (industry) graph.push({ '@type': 'Service', name: industry.title.replace(/ \\| ELQAVON$/, ''), description: industry.description, provider: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL }, url: canonical });
  if (article) graph.push({ '@type': 'Article', headline: article.title, description: article.description, articleSection: article.category, mainEntityOfPage: canonical, publisher: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL } });
  if (capability) graph.push({ '@type': 'Service', name: capability.name, serviceType: capability.name, description: capability.description, provider: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL }, url: canonical });
  return graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null;
}

function makePage(html, pathname, page) {
  const canonical = `${SITE_URL}${pathname === '/' ? '/' : `${pathname}/`}`;
  let output = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(page.title)}</title>`);
  output = setMeta(output, 'name', 'description', page.description);
  output = setMeta(output, 'property', 'og:title', page.title);
  output = setMeta(output, 'property', 'og:description', page.description);
  output = setMeta(output, 'property', 'og:url', canonical);
  output = setMeta(output, 'property', 'og:image', `${SITE_URL}${BRAND.assets.socialCard}`);
  output = setMeta(output, 'name', 'twitter:title', page.title);
  output = setMeta(output, 'name', 'twitter:description', page.description);
  if (isVercelPreview || page.indexable === false) output = setMeta(output, 'name', 'robots', 'noindex, nofollow');
  output = output.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, `<link rel="canonical" href="${canonical}" />`);

  const links = navLinks.map(([label, href]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`).join('');
  let staticMarkup;
  if (pathname === '/') {
    staticMarkup = `<main class="showroom-static-content"><section><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p></section><section aria-labelledby="static-products"><h2 id="static-products">Our Solution Ecosystem</h2><ul>${SHOWROOM_PRODUCTS.map(product => `<li><a href="${product.path}/"><strong>${escapeHtml(product.name)}</strong></a><p>${escapeHtml(product.summary)}</p></li>`).join('')}</ul></section><nav aria-label="Site pages"><ul>${links}</ul></nav><p><a href="https://elqavon.space">elqavon.space</a> · <a href="mailto:hello@elqavon.space">hello@elqavon.space</a></p></main>`;
  } else if (PRODUCT_PAGE_SEO[pathname]) {
    staticMarkup = productMarkup(SHOWROOM_PRODUCTS.find(product => product.path === pathname), page);
  } else if (INDUSTRY_PAGE_SEO[pathname]) {
    staticMarkup = industryMarkup(INDUSTRY_BY_SLUG[pathname.split('/').at(-1)]);
  } else if (INSIGHT_PAGE_SEO[pathname]) {
    staticMarkup = insightMarkup(INSIGHT_BY_SLUG[pathname.split('/').at(-1)]);
  } else if (CAPABILITY_PAGE_SEO[pathname]) {
    staticMarkup = capabilityMarkup(CAPABILITY_BY_SLUG[pathname.split('/').at(-1)]);
  } else if (pathname === '/blog') {
    staticMarkup = `<main><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p><section><h2>Guides and explanations</h2><ul>${Object.entries(INSIGHT_PAGE_SEO).map(([route, item]) => `<li><a href="${route}/">${escapeHtml(item.heading)}</a><p>${escapeHtml(item.description)}</p></li>`).join('')}</ul></section><section><h2>Industry planning guides</h2><ul>${Object.entries(INDUSTRY_PAGE_SEO).map(([route, item]) => `<li><a href="${route}/">${escapeHtml(item.heading)}</a></li>`).join('')}</ul></section></main>`;
  } else if (pathname === '/about') {
    staticMarkup = aboutMarkup(page);
  } else if (pathname === '/services') {
    staticMarkup = servicesMarkup(page);
  } else if (pathname === '/portfolio') {
    staticMarkup = solutionsMarkup(page);
  } else if (pathname === '/start-a-project') {
    staticMarkup = `<main><header><p>Start a Project</p><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p></header><ol><li>Organisation details</li><li>Project category</li><li>Business challenge and desired outcome</li><li>Budget, currency and preferred timeline</li><li>Review and submit</li></ol><p>Share only information needed to discuss the project. Do not include passwords, payment card information, credentials or sensitive personal records.</p><p>ELQAVON will review the request and confirm a suitable next step. Project fit, scope and commercial terms are discussed separately.</p><a href="mailto:${escapeHtml(COMPANY.email)}">Contact ELQAVON</a></main>`;
  } else if (pathname === '/trust') {
    staticMarkup = `<main><header><p>Trust Centre</p><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p></header><section><h2>Privacy and data protection</h2><p>Ask which details are needed for an enquiry and how the proposed engagement handles them.</p><h2>Information security</h2><p>Discuss controls, responsibilities and evidence required for the project in scope.</p><h2>Website terms and cookies</h2><p>Contact ELQAVON with questions about website use and data handling.</p><h2>Responsible technology and AI</h2><p>Discuss intended use, data sources, human review and limitations.</p><h2>Legal and commercial terms</h2><p>Applicable terms should be reviewed for the specific engagement.</p></section><a href="mailto:${escapeHtml(COMPANY.email)}?subject=Trust%20and%20policy%20information">Contact ELQAVON</a></main>`;
  } else if (pathname === '/contact') {
    staticMarkup = `<main><p>Contact ELQAVON</p><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p><p>For general, product, catalogue, quotation, partnership, support, privacy, security and consultation enquiries, use the contact form or email <a href="mailto:${escapeHtml(COMPANY.email)}">${escapeHtml(COMPANY.email)}</a>.</p></main>`;
  } else {
    staticMarkup = `<main aria-label="Page introduction"><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p><nav aria-label="Site pages"><ul>${links}</ul></nav></main>`;
  }
  output = output.replace('<div id="root"></div>', `<div id="root">${staticMarkup}</div>`);

  const schema = schemaFor(pathname, page);
  if (schema) output = output.replace('</head>', `    <script id="elqavon-page-schema" type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>\n  </head>`);
  return output;
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const contentPages = { ...PUBLIC_PAGE_SEO, ...PRODUCT_PAGE_SEO, ...INDUSTRY_PAGE_SEO, ...INSIGHT_PAGE_SEO, ...CAPABILITY_PAGE_SEO };
for (const [pathname, page] of Object.entries(contentPages)) {
  const document = makePage(template, pathname, page);
  const routeDirectory = pathname === '/' ? dist : path.join(dist, pathname.slice(1));
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, 'index.html'), document);
}

for (const pathname of appRoutes) {
  const isAdmin = pathname.startsWith('/admin');
  const page = PRIVATE_PAGE_SEO[pathname] || (isAdmin ? ADMIN_PAGE_SEO : null);
  const { title, description, heading } = page;
  let document = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  document = setMeta(document, 'name', 'description', description);
  document = setMeta(document, 'name', 'robots', 'noindex, nofollow');
  document = setMeta(document, 'property', 'og:title', title);
  document = setMeta(document, 'property', 'og:description', description);
  document = document.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, '');
  const shell = `<main aria-label="ELQAVON restricted area"><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(description)}</p><p><a href="/">Return to ELQAVON</a></p></main>`;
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

const indexableRoutes = Object.entries(contentPages).filter(([, page]) => page.indexable !== false).map(([pathname]) => pathname);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexableRoutes.map(pathname => `  <url><loc>${escapeXml(`${SITE_URL}${pathname === '/' ? '/' : `${pathname}/`}`)}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');

if (isVercelPreview) {
  await writeFile(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n\nUser-agent: __usage_ai-training\nDisallow: /\n\nUser-agent: Google-Extended\nDisallow: /\n\nUser-agent: GPTBot\nDisallow: /\n');
}
