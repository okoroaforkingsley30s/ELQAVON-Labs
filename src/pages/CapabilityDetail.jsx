import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CAPABILITY_BY_SLUG } from '@/config/capabilityContent';
import { SHOWROOM_PRODUCT_BY_SLUG } from '@/config/showroomProducts';
import PageNotFound from '@/lib/PageNotFound';

function Section({ title, children }) {
  return <section className="border-t border-primary/15 py-8 sm:py-10"><h2 className="mb-4 font-heading text-2xl font-bold text-secondary">{title}</h2>{children}</section>;
}

function BulletList({ items }) {
  return <ul className="grid gap-3 sm:grid-cols-2">{items.map(item => <li key={item} className="flex gap-3 rounded-xl border border-primary/10 bg-white p-4 leading-6 text-muted-foreground"><span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />{item}</li>)}</ul>;
}

export default function CapabilityDetail() {
  const { slug } = useParams();
  const capability = CAPABILITY_BY_SLUG[slug];
  if (!capability) return <PageNotFound />;
  const relatedProducts = capability.related.map(productSlug => SHOWROOM_PRODUCT_BY_SLUG[productSlug]).filter(Boolean);

  return (
    <main className="pt-20">
      <section className="border-b border-primary/10 bg-[#f4f0e7] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Capabilities</Link><span className="mx-2" aria-hidden="true">/</span><span aria-current="page">{capability.name}</span></nav>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">ELQAVON capability</p>
          <h1 className="max-w-4xl font-heading text-4xl font-extrabold leading-tight tracking-tight text-secondary sm:text-5xl lg:text-6xl">{capability.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{capability.overview}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link to={`/contact?enquiry=custom_project&capability=${encodeURIComponent(capability.slug)}`} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-primary px-6 text-sm font-semibold text-white">Request Consultation <ArrowUpRight aria-hidden="true" className="ml-1 h-4 w-4" /></Link><Link to={`/contact?enquiry=custom_project&capability=${encodeURIComponent(capability.slug)}`} className="inline-flex min-h-11 items-center rounded-full border border-primary/20 bg-white/75 px-5 text-sm font-bold text-secondary hover:border-accent hover:text-primary">Start a Project</Link></div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 lg:px-8">
        <article>
          <Section title="About the capability"><p className="max-w-4xl text-base leading-8 text-muted-foreground">{capability.overview} ELQAVON can discuss the appropriate service scope after learning about the organisation, current environment and intended outcome.</p></Section>
          <Section title="Problems this work can address"><BulletList items={capability.problems} /></Section>
          <Section title="ELQAVON service offering"><BulletList items={capability.offering} /></Section>
          <Section title="Business benefits"><BulletList items={capability.benefits} /></Section>
          <Section title="Applications and industries"><div className="grid gap-7 sm:grid-cols-2"><div><h3 className="mb-3 font-heading font-bold text-secondary">Potential applications</h3><ul className="space-y-2 text-sm leading-6 text-muted-foreground">{capability.applications.map(item => <li key={item} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{item}</li>)}</ul></div><div><h3 className="mb-3 font-heading font-bold text-secondary">Relevant industries</h3><ul className="flex flex-wrap gap-2">{capability.industries.map(item => <li key={item} className="rounded-full border border-primary/15 bg-white px-3 py-1.5 text-sm text-secondary">{item}</li>)}</ul></div></div></Section>
          <Section title="Relevant technologies"><p className="max-w-4xl leading-7 text-muted-foreground">{capability.technologies}</p></Section>
          <Section title="Integration considerations"><p className="max-w-4xl leading-7 text-muted-foreground">{capability.integrations}</p></Section>
          <Section title="Frequently asked questions"><div className="space-y-3">{capability.faqs.map(item => <details key={item.question} className="rounded-xl border border-primary/10 bg-white px-5 py-4"><summary className="cursor-pointer font-semibold text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{item.question}</summary><p className="mt-3 leading-7 text-muted-foreground">{item.answer}</p></details>)}</div></Section>
          {relatedProducts.length > 0 && <Section title="Related ELQAVON solutions"><ul className="grid gap-3 sm:grid-cols-2">{relatedProducts.map(product => <li key={product.slug}><Link to={product.path} className="group flex h-full items-center justify-between gap-4 rounded-xl border border-primary/10 bg-white p-5 hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><span><span className="block font-heading font-bold text-secondary">{product.name}</span><span className="mt-2 block text-sm leading-6 text-muted-foreground">{product.summary}</span></span><ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" /></Link></li>)}</ul></Section>}
        </article>

        <aside className="self-start lg:sticky lg:top-28">
          <div className="rounded-2xl bg-secondary p-6 text-white sm:p-7"><p className="text-xs font-bold uppercase tracking-[0.15em] text-accent">Discuss your requirements</p><h2 className="mt-3 font-heading text-2xl font-bold">A useful first step.</h2><p className="mt-3 text-sm leading-6 text-white/75">Share the business challenge, relevant systems and the outcome you want to explore. ELQAVON can discuss the scope and next step.</p><Link to={`/contact?enquiry=custom_project&capability=${encodeURIComponent(capability.slug)}`} className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-secondary hover:bg-orange-400">Request Consultation <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link><Link to="/services" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white">All capabilities <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></div>
        </aside>
      </div>
    </main>
  );
}
