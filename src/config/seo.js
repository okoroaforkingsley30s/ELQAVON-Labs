import { COMPANY } from './company.js';
import { SHOWROOM_PRODUCTS } from './showroomProducts.js';
import { getProductContent } from './productContent.js';
import { INDUSTRY_CONTENT } from './industryContent.js';
import { INSIGHT_ARTICLES } from './insightsContent.js';
import { CAPABILITY_DETAILS } from './capabilityContent.js';

export const SITE_URL = 'https://elqavon.space';

export const PUBLIC_PAGE_SEO = {
  '/': {
    title: 'ELQAVON | Enterprise Software, AI & Fintech Engineering',
    description: 'ELQAVON engineers enterprise software, ERP systems, AI solutions, fintech infrastructure and integrated digital platforms for organisations.',
    heading: 'Engineering What Comes Next.',
    intro: COMPANY.businessDescription,
  },
  '/about': {
    title: 'Company | ELQAVON Technology and Engineering',
    description: 'Learn about ELQAVON, our engineering philosophy, mission, values, technology ecosystem and approach to business partnerships.',
    heading: 'Engineering What Comes Next.',
    intro: 'ELQAVON is a technology and engineering company focused on enterprise software, financial technology, intelligent systems and integration.',
  },
  '/services': {
    title: 'Technology Capabilities and Engineering Services | ELQAVON',
    description: 'Explore ELQAVON service areas across software, financial technology, security, data, infrastructure and integration, shaped around your requirements.',
    heading: 'Technology services shaped around your requirements.',
    intro: 'Explore ELQAVON service areas across software, financial technology, security, data, infrastructure and integration. Each engagement begins with the business need, operating context and responsibilities in scope.',
  },
  '/portfolio': {
    title: 'Enterprise, Banking and Security Solutions | ELQAVON',
    description: 'Explore ELQAVON enterprise software, banking technology, security and connected infrastructure solutions, and discuss product fit with our team.',
    heading: 'Technology for connected business and industry.',
    intro: 'Explore ELQAVON product and solution areas across enterprise operations, financial technology, security and connected infrastructure. Discuss product fit, scope and current availability with our team.',
  },
  '/careers': {
    title: 'Careers & Engineering Opportunities | ELQAVON',
    description: 'Explore engineering, product, design and technology opportunities with ELQAVON.',
    heading: 'Build What Comes Next With Us',
    intro: 'At Elqavon, we are building secure software, enterprise platforms, fintech infrastructure and intelligent systems for organisations across Africa and beyond.',
  },
  '/blog': {
    title: 'Technology Knowledge Centre | ELQAVON Insights',
    description: 'Explore ELQAVON educational articles and industry planning guides on image evidence, retail technology, monitoring and enterprise integration.',
    heading: 'Clear technology guidance from ELQAVON',
    intro: 'Educational articles and planning guides on evidence, POS workflows, industrial monitoring and enterprise integration. Explore practical questions that help teams evaluate technology for their own requirements.',
  },
  '/contact': {
    title: 'Contact ELQAVON | Product and Business Enquiries',
    description: 'Contact ELQAVON for general, product, catalogue, quotation, partnership, support or project enquiries.',
    heading: 'Start a technology conversation',
    intro: 'Share the organization, workflow and outcome you want to discuss. ELQAVON will review the request; availability and project acceptance are confirmed separately.',
  },
  '/start-a-project': {
    title: 'Start a Technology Project | ELQAVON',
    description: 'Share your organisation, technology challenge and project goals with ELQAVON to discuss a suitable consultation and next step.',
    heading: 'Tell us what you need to build.',
    intro: 'Share enough context for ELQAVON to understand the organisation, business challenge and outcome you want to discuss. A project scope and next step are confirmed after review.',
    indexable: false,
  },
  '/trust': {
    title: 'Trust, Security and Privacy | ELQAVON',
    description: 'Discuss privacy, information security, data protection, responsible technology and engagement terms with ELQAVON.',
    heading: 'Discuss trust requirements before work begins.',
    intro: 'Security, privacy, data protection and commercial responsibilities depend on the product and engagement. Ask ELQAVON for the applicable information and terms before sharing sensitive information or proceeding with a project.',
    indexable: false,
  },
};

export const PRODUCT_PAGE_SEO = Object.fromEntries(SHOWROOM_PRODUCTS.map(product => [product.path, {
  title: `${product.name} Solutions | ELQAVON`,
  description: `${getProductContent(product).overview.slice(0, 145).trim()} Contact ELQAVON to discuss requirements.`,
  heading: product.name,
  intro: getProductContent(product).overview,
  indexable: false,
}]));

export const INDUSTRY_PAGE_SEO = Object.fromEntries(INDUSTRY_CONTENT.map(industry => [`/industries/${industry.slug}`, {
  title: industry.title,
  description: industry.description,
  heading: industry.name,
  intro: industry.overview,
  indexable: false,
}]));

export const INSIGHT_PAGE_SEO = Object.fromEntries(INSIGHT_ARTICLES.map(article => [`/insights/${article.slug}`, {
  title: `${article.title} | ELQAVON Knowledge Centre`,
  description: article.description,
  heading: article.title,
  intro: article.introduction,
  indexable: false,
}]));

export const CAPABILITY_PAGE_SEO = Object.fromEntries(CAPABILITY_DETAILS.map(capability => [`/capabilities/${capability.slug}`, {
  title: capability.title,
  description: capability.description,
  heading: capability.name,
  intro: capability.overview,
  indexable: true,
}]));

export const PRIVATE_PATHS = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
];

export const PRIVATE_PAGE_SEO = {
  '/login': {
    title: 'Private access | ELQAVON',
    description: 'Authorised ELQAVON administrators only.',
    heading: 'Private access',
  },
  '/register': {
    title: 'Create your account | ELQAVON',
    description: 'Create an ELQAVON account.',
    heading: 'Create your account',
  },
  '/forgot-password': {
    title: 'Reset password | ELQAVON',
    description: 'Request a password reset for your ELQAVON account.',
    heading: 'Reset password',
  },
  '/reset-password': {
    title: 'New password | ELQAVON',
    description: 'Enter a new password for your ELQAVON account.',
    heading: 'New password',
  },
};

export const ADMIN_PAGE_SEO = {
  title: 'ELQAVON | Admin Access',
  description: 'Administrative access for authorised ELQAVON users.',
  heading: 'Authorised administrators only',
};
