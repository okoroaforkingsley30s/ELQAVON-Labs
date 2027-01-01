import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { INDUSTRY_BY_SLUG } from '@/config/industryContent';
import { SHOWROOM_PRODUCT_BY_SLUG } from '@/config/showroomProducts';
import PageNotFound from '@/lib/PageNotFound';

export default function IndustryLanding() {
  const { slug } = useParams();
  const industry = INDUSTRY_BY_SLUG[slug];
  if (!industry) return <PageNotFound />;
  const products = industry.products.map(productSlug => SHOWROOM_PRODUCT_BY_SLUG[productSlug]).filter(Boolean);

  return (
    <main className="elqavon-product-page min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground"><Link to="/" className="font-semibold text-primary hover:text-secondary">ELQAVON</Link><span className="mx-2" aria-hidden="true">/</span><span>Industries</span><span className="mx-2" aria-hidden="true">/</span><span aria-current="page">{industry.name}</span></nav>
        <header className="elqavon-product-hero mb-8">
          <div><p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">Industry technology planning</p><h1 className="font-heading text-4xl font-bold tracking-tight text-secondary sm:text-5xl">{industry.name}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{industry.overview}</p></div>
          <aside className="rounded-xl border border-primary/10 bg-white p-6"><h2 className="font-heading text-xl font-bold text-secondary">A practical starting point</h2><p className="mt-3 leading-6 text-muted-foreground">Begin with the workflow, data owner, users, operating constraints and acceptance evidence. Product fit follows from those details.</p><Link to={`/contact?industry=${encodeURIComponent(industry.slug)}&enquiry=custom_project`} className="mt-5 inline-flex items-center gap-2 font-bold text-primary underline-offset-4 hover:text-secondary hover:underline">Discuss your requirements <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link></aside>
        </header>

        <section className="elqavon-product-section" aria-labelledby="industry-challenges"><h2 id="industry-challenges" className="mb-5 font-heading text-2xl font-semibold text-secondary">Operational questions to address</h2><div className="grid gap-4 md:grid-cols-3">{industry.challenges.map(item => <article key={item} className="rounded-xl border border-primary/10 bg-white p-5"><p className="leading-7 text-muted-foreground">{item}</p></article>)}</div></section>

        <section className="elqavon-product-section" aria-labelledby="industry-checklist"><h2 id="industry-checklist" className="mb-5 font-heading text-2xl font-semibold text-secondary">Questions for discovery and procurement</h2><ol className="grid gap-3 sm:grid-cols-2">{industry.checklist.map((item, index) => <li key={item} className="flex gap-4 rounded-xl border border-primary/10 bg-white p-5"><span className="font-heading text-lg font-extrabold text-accent">{String(index + 1).padStart(2, '0')}</span><span className="leading-6 text-muted-foreground">{item}</span></li>)}</ol></section>

        <section className="elqavon-product-section" aria-labelledby="industry-products"><div className="mb-5 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.15em] text-accent">Relevant ELQAVON solutions</p><h2 id="industry-products" className="font-heading text-2xl font-semibold text-secondary">Solutions to explore</h2></div><p className="max-w-2xl text-sm leading-6 text-muted-foreground">{industry.caveat}</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{products.map(product => <Link key={product.slug} to={product.path} className="group rounded-xl border border-primary/10 bg-white p-5 transition hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><h3 className="font-heading font-bold text-secondary">{product.name}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{product.summary}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore solution <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div></section>

        <section className="elqavon-product-section rounded-2xl border-0 bg-primary p-7 text-white sm:p-10" aria-labelledby="industry-enquiry"><h2 id="industry-enquiry" className="font-heading text-2xl font-bold">Talk through an industry requirement</h2><p className="mt-3 max-w-3xl leading-7 text-white/75">Share your operating context and ELQAVON can discuss relevant solutions, integration options and next steps.</p><Link to={`/contact?industry=${encodeURIComponent(industry.slug)}&enquiry=custom_project`} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-primary hover:bg-orange-300">Start an enquiry <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link></section>
      </div>
    </main>
  );
}
