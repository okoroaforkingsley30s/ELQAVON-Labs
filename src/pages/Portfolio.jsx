import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import { SHOWROOM_PRODUCTS } from '@/config/showroomProducts';
import { SOLUTION_GROUPS } from '@/config/solutionGroups';

function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f1eee7]">
        <img src={product.artwork.src} alt={product.artwork.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" />
        <span className="absolute bottom-3 left-3 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[11px] font-medium text-secondary">Illustrative concept artwork</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-xl font-bold text-secondary">{product.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{product.summary}</p>
        <Link to={product.path} className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary decoration-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          Explore solution <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredGroups = useMemo(() => SOLUTION_GROUPS.map(group => ({
    ...group,
    products: group.products.map(slug => SHOWROOM_PRODUCTS.find(product => product.slug === slug)).filter(Boolean)
      .filter(product => !normalizedQuery || `${product.name} ${product.summary} ${group.title}`.toLocaleLowerCase().includes(normalizedQuery)),
  })).filter(group => group.products.length > 0), [normalizedQuery]);

  return (
    <div className="bg-[#f7f5ef] text-secondary">
      <SEO />
      <section className="border-b border-primary/10 bg-[#f1eee7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">ELQAVON solutions</p>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Technology for connected business and industry.</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">Explore ELQAVON product and solution areas across enterprise operations, financial technology, security and connected infrastructure. Discuss product fit, scope and current availability with our team.</p>
          <label className="mt-8 flex max-w-xl items-center gap-3 rounded-xl border border-primary/15 bg-white px-4 py-3 shadow-sm focus-within:border-primary">
            <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
            <span className="sr-only">Search solutions</span>
            <input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder="Search products and solution areas" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          </label>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 sm:py-16 lg:space-y-20 lg:px-8 lg:py-20">
        {filteredGroups.length ? filteredGroups.map((group, index) => (
          <section key={group.title} aria-labelledby={`group-${index}`}>
            <div className="mb-7 max-w-3xl">
              <h2 id={`group-${index}`} className="font-heading text-2xl font-bold sm:text-3xl">{group.title}</h2>
              <p className="mt-2 leading-7 text-muted-foreground">{group.description}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{group.products.map(product => <ProductCard key={product.slug} product={product} />)}</div>
          </section>
        )) : <p className="rounded-xl border border-primary/10 bg-white p-6 text-muted-foreground">No solutions match that search. Try another term or contact ELQAVON for guidance.</p>}
        <section className="rounded-2xl bg-secondary p-7 text-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-2xl"><h2 className="font-heading text-2xl font-bold sm:text-3xl">Have a requirement in mind?</h2><p className="mt-3 leading-7 text-white/75">Tell us about your operating context and desired outcome. We can discuss relevant solution areas, integration considerations and a suitable next step.</p></div>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0"><Link to="/start-a-project/" className="rounded-lg bg-accent px-5 py-3 text-sm font-bold text-secondary transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Start a Project</Link><Link to="/contact?enquiry=product_information" className="rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Contact Sales</Link></div>
        </section>
      </main>
    </div>
  );
}
