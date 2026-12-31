import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ADMIN_PAGE_SEO, PRIVATE_PAGE_SEO, PRIVATE_PATHS, PRODUCT_PAGE_SEO, PUBLIC_PAGE_SEO, SITE_URL } from '@/config/seo';
import { PRODUCTS } from '@/config/products';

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
    const page = PUBLIC_PAGE_SEO[normalizedPath] || PRODUCT_PAGE_SEO[normalizedPath];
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
      document.head.querySelector('link[rel="canonical"]')?.remove();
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
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);

    const productSchemaId = 'elqavon-product-schema';
    let productSchema = document.getElementById(productSchemaId);
    const arkOne = PRODUCTS.find(product => product.id === 'arkone');
    if (normalizedPath === '/about' && arkOne) {
      if (!productSchema) {
        productSchema = document.createElement('script');
        productSchema.id = productSchemaId;
        productSchema.setAttribute('type', 'application/ld+json');
        document.head.appendChild(productSchema);
      }
      productSchema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: arkOne.name,
        description: arkOne.description,
        applicationCategory: 'BusinessApplication',
        author: { '@id': `${SITE_URL}/#organization` },
        url: `${SITE_URL}/about#${arkOne.id}`,
      });
    } else {
      productSchema?.remove();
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
