const makeProduct = ({ name, slug, summary }) => ({
  name,
  slug,
  path: `/products/${slug}`,
  summary,
  artwork: {
    src: `/assets/media/product-${slug}.jpg`,
    alt: `Illustrative concept artwork for ${name}; not a verified product photograph or screenshot.`,
  },
  overview: summary,
  images: [],
  features: [],
  specifications: [],
  integrations: [],
  industries: [],
  availability: 'Contact ELQAVON to confirm current availability.',
  catalogue: null,
  datasheet: null,
  indexable: false,
});

export const SHOWROOM_PRODUCTS = [
  makeProduct({ name: 'ELQAVON VPN', slug: 'elqavon-vpn', summary: 'Secure, private and reliable access for individuals and businesses.' }),
  makeProduct({ name: 'ELQAVON AI', slug: 'elqavon-ai', summary: 'AI detection and verification tools to identify AI-generated content and more.' }),
  makeProduct({ name: 'MB&I — ELQAVON POS', slug: 'mbi-elqavon-pos', summary: 'Complete business management covering sales, inventory, customers and more.' }),
  makeProduct({ name: 'ELQAVON RMS', slug: 'elqavon-rms', summary: 'Remote monitoring and control for generators, server rooms and critical infrastructure.' }),
  makeProduct({ name: 'ELQAVON ERP', slug: 'elqavon-erp', summary: 'Enterprise resource planning to streamline operations, finance, procurement and resources.' }),
  makeProduct({ name: 'ELQAVON CRM', slug: 'elqavon-crm', summary: 'Customer relationship management to build stronger customer engagement and loyalty.' }),
  makeProduct({ name: 'ELQAVON HSM', slug: 'elqavon-hsm', summary: 'Hardware security module for secure key management and payment cryptography.' }),
  makeProduct({ name: 'ELQAVON ATM Suite', slug: 'elqavon-atm-suite', summary: 'ATM software supporting multiple ATM brands with remote management, monitoring and operations.' }),
  makeProduct({ name: 'ELQAVON Card Issuance', slug: 'elqavon-card-issuance', summary: 'Instant card issuance solution for banks and financial institutions.' }),
  makeProduct({ name: 'Access & Security Solutions', slug: 'access-security-solutions', summary: 'Turnstiles, facial recognition, barrier gates, LPR, CCTV and anti-theft (EAS) systems.' }),
  makeProduct({ name: 'Active', slug: 'active', summary: 'A next-generation social media platform for people, businesses and communities.' }),
  makeProduct({ name: 'Custom Solutions — And More', slug: 'custom-solutions', summary: 'Custom software, hardware integration and industry-specific solutions tailored to your needs.' }),
];

export const SHOWROOM_PRODUCT_BY_SLUG = Object.fromEntries(
  SHOWROOM_PRODUCTS.map(product => [product.slug, product]),
);

export const SHOWROOM_PRODUCT_BY_PATH = Object.fromEntries(
  SHOWROOM_PRODUCTS.map(product => [product.path, product]),
);
