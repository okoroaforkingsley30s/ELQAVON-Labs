import { COMPANY } from './company.js';
import { SHOWROOM_PRODUCTS } from './showroomProducts.js';

export const SITE_URL = 'https://elqavon.space';

export const PUBLIC_PAGE_SEO = {
  '/': {
    title: 'ELQAVON | Enterprise Software, AI & Fintech Engineering',
    description: 'ELQAVON engineers enterprise software, ERP systems, AI solutions, fintech infrastructure and integrated digital platforms for organisations.',
    heading: 'Engineering What Comes Next.',
    intro: COMPANY.businessDescription,
  },
  '/about': {
    title: 'About ELQAVON | Technology Engineering Company',
    description: 'Learn about ELQAVON Technologies Limited, an African technology company building enterprise software, intelligent systems and fintech infrastructure.',
    heading: 'Engineering Intelligent Systems for the Future',
    intro: COMPANY.businessDescription,
  },
  '/services': {
    title: 'Enterprise Software & Technology Services | ELQAVON',
    description: 'Explore ELQAVON capabilities in enterprise software, ERP, AI, cloud engineering, cybersecurity, systems integration and digital transformation.',
    heading: 'Enterprise Technology Capabilities',
    intro: 'ELQAVON delivers enterprise software engineering, technology consulting, cloud infrastructure, artificial intelligence, cybersecurity, systems integration and digital transformation services that help organizations modernize, automate and scale with confidence.',
  },
  '/portfolio': {
    title: 'Technology Portfolio & Selected Work | ELQAVON',
    description: 'Explore ELQAVON product and project portfolio across enterprise software, banking technology, communication, logistics and self-service.',
    heading: 'More Than Products. A Growing Record of Delivery.',
    intro: 'Explore platforms and client engagements delivered across enterprise software, banking, communication, logistics and self-service technology.',
  },
  '/careers': {
    title: 'Careers & Engineering Opportunities | ELQAVON',
    description: 'Explore engineering, product, design and technology opportunities with ELQAVON.',
    heading: 'Build What Comes Next With Us',
    intro: 'At Elqavon, we are building secure software, enterprise platforms, fintech infrastructure and intelligent systems for organisations across Africa and beyond.',
  },
  '/blog': {
    title: 'Technology Insights on ERP, AI & Software | ELQAVON',
    description: 'Read ELQAVON perspectives on enterprise software, ERP systems, fintech, artificial intelligence, cloud and digital operations.',
    heading: 'Insights From Elqavon',
    intro: 'Perspectives on enterprise software, fintech infrastructure, artificial intelligence, digital operations and the technologies shaping what comes next.',
  },
  '/contact': {
    title: 'Contact ELQAVON | Start a Technology Project',
    description: 'Contact ELQAVON to discuss enterprise software, ERP, fintech infrastructure, AI, cloud integration or a custom technology project.',
    heading: 'Start a Project With Elqavon',
    intro: 'Tell us about the system, platform or digital challenge your organisation is working on. Our team will review your requirements and determine the most suitable next step.',
  },
};

export const PRODUCT_PAGE_SEO = Object.fromEntries(SHOWROOM_PRODUCTS.map(product => [product.path, {
  title: `${product.name} Product Information | ELQAVON`,
  description: `${product.summary} Contact ELQAVON for current details and availability.`,
  heading: product.name,
  intro: product.summary,
  indexable: product.indexable,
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
