import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ADMIN_PAGE_SEO, CAPABILITY_PAGE_SEO, INDUSTRY_PAGE_SEO, INSIGHT_PAGE_SEO, PRIVATE_PAGE_SEO, PRIVATE_PATHS, PRODUCT_PAGE_SEO, PUBLIC_PAGE_SEO, SITE_URL } from '@/config/seo';
import { SHOWROOM_PRODUCTS } from '@/config/showroomProducts';
import { INDUSTRY_BY_SLUG } from '@/config/industryContent';
import { INSIGHT_BY_SLUG } from '@/config/insightsContent';
import { CAPABILITY_BY_SLUG } from '@/config/capabilityContent';
import { COMPANY } from '@/config/company';
import { BRAND } from '@/config/brand';

const isVercelPreview = import.meta.env.VITE_VERCEL_ENV === 'preview';

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const page = PUBLIC_PAGE_SEO[normalizedPath] || PRODUCT_PAGE_SEO[normalizedPath] || INDUSTRY_PAGE_SEO[normalizedPath] || INSIGHT_PAGE_SEO[normalizedPath] || CAPABILITY_PAGE_SEO[normalizedPath];
    const privatePath = PRIVATE_PATHS.includes(normalizedPath) || normalizedPath.startsWith('/admin');

    if (!page) {
      const privatePage = PRIVATE_PAGE_SEO[normalizedPath] || (privatePath ? ADMIN_PAGE_SEO : null);
      const title = privatePage?.title || 'Page Not Found | ELQAVON';
      const description = privatePage?.description || 'The requested page could not be found on the ELQAVON website.';
      document.title = title;
      setMeta('name', 'description', description);
      setMeta('name', 'robots', 'noindex, nofollow');
      setMeta('property', 'og:title', title);
      setMeta('property', 'og:description', description);
      setMeta('property', 'og:image', `${SITE_URL}${BRAND.assets.socialCard}`);
      document.head.querySelector('link[rel="canonical"]')?.remove();
      document.getElementById('elqavon-page-schema')?.remove();
      return;
    }

    const canonical = `${SITE_URL}${normalizedPath === '/' ? '/' : `${normalizedPath}/`}`;
    document.title = page.title;
    setMeta('name', 'description', page.description);
    setMeta('name', 'robots', isVercelPreview || page.indexable === false ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', `${SITE_URL}${BRAND.assets.socialCard}`);
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);

    const product = SHOWROOM_PRODUCTS.find(item => item.path === normalizedPath);
    const industry = INDUSTRY_BY_SLUG[normalizedPath.split('/').at(-1)];
    const article = INSIGHT_BY_SLUG[normalizedPath.split('/').at(-1)];
    const capability = CAPABILITY_BY_SLUG[normalizedPath.split('/').at(-1)];
    const breadcrumbItems = normalizedPath === '/' ? [] : [
      { '@type': 'ListItem', position: 1, name: 'ELQAVON', item: `${SITE_URL}/` },
      ...(article ? [{ '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/blog/` }] : []),
      { '@type': 'ListItem', position: article ? 3 : 2, name: page.heading, item: canonical },
    ];
    const breadcrumb = breadcrumbItems.length ? {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    } : null;
    /** @type {Array<Record<string, unknown>>} */
    let schema = breadcrumb ? [breadcrumb] : [];
    if (normalizedPath === '/about') {
      schema.push({ '@type': 'AboutPage', name: page.heading, description: page.description, url: canonical, isPartOf: { '@type': 'WebSite', url: SITE_URL, name: BRAND.name } });
    }
    if (product) {
      schema.push({
        '@type': 'Product',
        name: product.name,
        description: page.description,
        brand: { '@type': 'Brand', name: BRAND.name },
        manufacturer: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL },
        url: canonical,
      });
    } else if (industry) {
      schema.push({ '@type': 'Service', name: industry.title.replace(/ \| ELQAVON$/, ''), description: industry.description, provider: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL }, url: canonical });
    } else if (article) {
      schema.push({ '@type': 'Article', headline: article.title, description: article.description, articleSection: article.category, mainEntityOfPage: canonical, publisher: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL } });
    } else if (capability) {
      schema.push({ '@type': 'Service', name: capability.name, serviceType: capability.name, description: capability.description, provider: { '@type': 'Organization', name: COMPANY.legalName, url: SITE_URL }, url: canonical });
    }
    let pageSchema = document.head.querySelector('script#elqavon-page-schema');
    if (schema.length) {
      if (!pageSchema) {
        pageSchema = document.createElement('script');
        pageSchema.id = 'elqavon-page-schema';
        pageSchema.setAttribute('type', 'application/ld+json');
        document.head.appendChild(pageSchema);
      }
      pageSchema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replaceAll('<', '\\u003c');
    } else {
      pageSchema?.remove();
    }

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);
  }, [pathname]);

  return null;
}
