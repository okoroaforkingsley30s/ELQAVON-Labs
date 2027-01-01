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
  makeProduct({ name: 'ELQAVON VPN', slug: 'elqavon-vpn', summary: 'Explore secure remote access options for people and organizations.' }),
  makeProduct({ name: 'ELQAVON AI', slug: 'elqavon-ai', summary: 'Image provenance, metadata review and technical image analysis for evidence-led review.' }),
  makeProduct({ name: 'MB&I — ELQAVON POS', slug: 'mbi-elqavon-pos', summary: 'Point-of-sale workflows for product, sales and inventory operations.' }),
  makeProduct({ name: 'ELQAVON RMS', slug: 'elqavon-rms', summary: 'Remote monitoring workflows for equipment, sites and operational signals.' }),
  makeProduct({ name: 'ELQAVON ERP', slug: 'elqavon-erp', summary: 'Enterprise resource planning to streamline operations, finance, procurement and resources.' }),
  makeProduct({ name: 'ELQAVON CRM', slug: 'elqavon-crm', summary: 'Customer relationship management to build stronger customer engagement and loyalty.' }),
  makeProduct({ name: 'ELQAVON HSM', slug: 'elqavon-hsm', summary: 'Hardware security module planning for key-management and payment-cryptography needs.' }),
  makeProduct({ name: 'ELQAVON ATM Suite', slug: 'elqavon-atm-suite', summary: 'ATM operations and estate-management requirements for financial institutions.' }),
  makeProduct({ name: 'ELQAVON Card Issuance', slug: 'elqavon-card-issuance', summary: 'Card-issuance workflow planning for banks and financial institutions.' }),
  makeProduct({ name: 'Access & Security Solutions', slug: 'access-security-solutions', summary: 'Physical access and site-security solution areas for organizations.' }),
  makeProduct({ name: 'Active', slug: 'active', summary: 'A next-generation social media platform for people, businesses and communities.' }),
  makeProduct({ name: 'Custom Solutions — And More', slug: 'custom-solutions', summary: 'Custom software, hardware integration and industry-specific solutions tailored to your needs.' }),
];

export const SHOWROOM_PRODUCT_BY_SLUG = Object.fromEntries(
  SHOWROOM_PRODUCTS.map(product => [product.slug, product]),
);

export const SHOWROOM_PRODUCT_BY_PATH = Object.fromEntries(
  SHOWROOM_PRODUCTS.map(product => [product.path, product]),
);
