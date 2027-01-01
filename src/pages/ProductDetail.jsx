import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, FileText, Mail } from 'lucide-react';
import { SHOWROOM_PRODUCT_BY_SLUG, SHOWROOM_PRODUCTS } from '@/config/showroomProducts';
import { getProductContent } from '@/config/productContent';
import { EMAIL_DESTINATIONS, makeMailto } from '@/lib/emailDrafts';
import PageNotFound from '@/lib/PageNotFound';

function Section({ title, children }) {
  return (
    <section className="elqavon-product-section" aria-label={title}>
      <h2 className="mb-4 font-heading text-2xl font-semibold text-secondary">{title}</h2>
      {children}
    </section>
  );
}

function EnquiryLink({ product, type, children, primary = false }) {
  return (
    <Link
      to={`/contact?product=${encodeURIComponent(product.slug)}&enquiry=${encodeURIComponent(type)}`}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${primary ? 'bg-primary text-white hover:bg-primary/90' : 'border border-primary/25 bg-white text-primary hover:border-accent hover:text-secondary'}`}
    >
      {children}
    </Link>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = SHOWROOM_PRODUCT_BY_SLUG[slug];
  if (!product) return <PageNotFound />;

  const content = getProductContent(product);
  const related = content.related.map(relatedSlug => SHOWROOM_PRODUCTS.find(item => item.slug === relatedSlug)).filter(Boolean);

  return (
    <article className="elqavon-product-page min-h-[70vh] px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <Link to="/" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> ELQAVON home</Link>
          <span className="mx-2" aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
        </nav>

        <header className="elqavon-product-hero mb-8">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">ELQAVON Solution</p>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-secondary sm:text-5xl">{product.name}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{content.overview}</p>
            <p className="mt-3 text-sm font-medium text-secondary">{content.availability}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <EnquiryLink product={product} type="demo" primary>Request a demo</EnquiryLink>
              <EnquiryLink product={product} type="quote">Request a quote</EnquiryLink>
              <EnquiryLink product={product} type="catalogue">Request a catalogue</EnquiryLink>
              <EnquiryLink product={product} type="product_information"><Mail aria-hidden="true" className="h-4 w-4" /> Contact sales</EnquiryLink>
            </div>
          </div>
          <figure>
            <img src={product.artwork.src} alt={product.artwork.alt} className="elqavon-product-art" />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">Illustrative concept image.</figcaption>
          </figure>
        </header>

        <Section title="About the solution">
          <p className="max-w-4xl leading-7 text-muted-foreground">{content.purpose}</p>
        </Section>

        <div className="grid gap-6 lg:grid-cols-2">
          <Section title="Features and Capabilities">
            {content.features.length ? (
              <ul className="space-y-3">{content.features.map(item => <li key={item} className="flex gap-3 leading-6 text-muted-foreground"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />{item}</li>)}</ul>
            ) : (
              <p className="leading-6 text-muted-foreground">Discuss the capabilities and operating requirements most relevant to your organization with ELQAVON.</p>
            )}
          </Section>
          <Section title="Business Benefits">
            <p className="mb-3 text-sm text-muted-foreground">Potential outcomes depend on your workflows, project scope and operating environment.</p>
            <ul className="space-y-3">{content.benefits.map(item => <li key={item} className="flex gap-3 leading-6 text-muted-foreground"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />{item}</li>)}</ul>
          </Section>
        </div>

        <Section title="How the solution works">
          <ol className="grid gap-4 md:grid-cols-3">{content.workflow.map((item, index) => <li key={item} className="rounded-xl border border-primary/10 bg-white p-5"><span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span><p className="leading-6 text-muted-foreground">{item}</p></li>)}</ol>
        </Section>

        <Section title="Industries and Applications">
          {content.industries.length ? (
            <div className="flex flex-wrap gap-2">{content.industries.map(item => <span key={item} className="rounded-full border border-primary/15 bg-white px-3 py-1.5 text-sm text-secondary">{item}</span>)}</div>
          ) : <p className="text-muted-foreground">Contact ELQAVON to discuss your industry and application requirements.</p>}
        </Section>

        <div className="grid gap-6 lg:grid-cols-2">
          <Section title="Technical Information, Integration and Customization">
            <ul className="space-y-3">{content.technical.map(item => <li key={item} className="leading-6 text-muted-foreground">{item}</li>)}</ul>
            <h3 className="mb-2 mt-6 font-heading text-lg font-bold text-secondary">Integrations and supported hardware</h3>
            <p className="leading-6 text-muted-foreground">Share the systems, devices, interfaces and operating requirements you need. ELQAVON can discuss integration and customization options for your proposed scope.</p>
          </Section>
          <Section title="Product resources">
            {content.resources.length ? <ul className="space-y-3">{content.resources.map(item => <li key={item.href}><a className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:text-secondary hover:underline" href={item.href}><FileText aria-hidden="true" className="h-4 w-4" />{item.label}</a></li>)}</ul> : <p className="mb-5 leading-6 text-muted-foreground">{content.resourcePrompt}</p>}
            <EnquiryLink product={product} type="catalogue">Request product information</EnquiryLink>
          </Section>
        </div>

        <Section title="Frequently asked questions">
          <div className="space-y-3">{content.faqs.map(item => <details key={item.question} className="rounded-xl border border-primary/10 bg-white px-5 py-4"><summary className="cursor-pointer font-semibold text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{item.question}</summary><p className="mt-3 leading-6 text-muted-foreground">{item.answer}</p></details>)}</div>
        </Section>

        {related.length > 0 && (
          <Section title="Related Solutions">
            <p className="mb-4 text-sm text-muted-foreground">Explore related product information and discuss your requirements with ELQAVON.</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map(item => <Link key={item.slug} to={item.path} className="group rounded-xl border border-primary/10 bg-white p-5 transition hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><span className="font-heading font-bold text-secondary">{item.name}</span><span className="mt-2 block text-sm leading-6 text-muted-foreground">{item.summary}</span><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">View solution <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div>
          </Section>
        )}

        <section className="elqavon-product-section rounded-2xl border-0 bg-primary p-7 text-white sm:p-10" aria-labelledby="product-enquiry-title">
          <h2 id="product-enquiry-title" className="font-heading text-2xl font-bold">Discuss {product.name} with ELQAVON</h2>
          <p className="mt-3 max-w-3xl leading-7 text-white/75">Share your requirements and the ELQAVON sales team can discuss the solution, deployment options and next steps.</p>
          <div className="mt-6 flex flex-wrap gap-3"><EnquiryLink product={product} type="product_information" primary>Start a product enquiry</EnquiryLink><a href={makeMailto(EMAIL_DESTINATIONS.information, `Product enquiry: ${product.name}`, `Hello ELQAVON,\n\nI would like information about ${product.name}.\n\nMy requirements:\n`)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white hover:border-accent hover:text-accent"><Mail aria-hidden="true" className="h-4 w-4" /> Email {EMAIL_DESTINATIONS.information}</a></div>
        </section>
      </div>
    </article>
  );
}
