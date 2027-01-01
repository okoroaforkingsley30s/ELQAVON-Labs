import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, ShieldCheck } from 'lucide-react';
import { INSIGHT_ARTICLES } from '@/config/insightsContent';
import { INDUSTRY_CONTENT } from '@/config/industryContent';
import { BRAND } from '@/config/brand';

export default function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const categories = ['All topics', ...new Set(INSIGHT_ARTICLES.map(article => article.category))];
  const visibleArticles = useMemo(() => INSIGHT_ARTICLES.filter(article => {
    const matchesCategory = category === 'All topics' || article.category === category;
    const searchable = `${article.title} ${article.description} ${article.category} ${article.sections.flatMap(section => [section.heading, ...section.paragraphs]).join(' ')}`.toLocaleLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLocaleLowerCase());
  }), [category, query]);

  return (
    <main className="pt-20">
      <section className="page-hero relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 grid-pattern opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs font-medium uppercase tracking-widest text-primary"><BookOpen aria-hidden="true" className="h-3.5 w-3.5" /> Knowledge centre</span>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-secondary md:text-5xl lg:text-6xl">Clear technology guidance from <span className="gradient-text">{BRAND.displayName}</span></h1>
            <p className="mx-auto max-w-3xl text-base leading-7 text-muted-foreground lg:text-lg">Educational articles and planning guides on evidence, POS workflows, industrial monitoring and enterprise integration. Explore practical questions that help teams evaluate technology for their own requirements.</p>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28" aria-labelledby="knowledge-articles">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div><h2 id="knowledge-articles" className="font-heading text-2xl font-bold text-secondary">Guides and explanations</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Search practical technology guidance or browse by topic.</p></div>
            <label className="flex w-full items-center gap-3 rounded-xl border border-primary/15 bg-white px-4 py-3 lg:max-w-sm focus-within:border-primary">
              <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" /><span className="sr-only">Search knowledge centre articles</span>
              <input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder="Search the knowledge centre" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
            </label>
          </div>
          <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter articles by topic">
            {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full border px-3 py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${category === item ? 'border-primary bg-primary text-white' : 'border-primary/15 bg-white text-secondary hover:border-accent'}`}>{item}</button>)}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {visibleArticles.map(article => (
              <article key={article.slug} className="group flex h-full flex-col rounded-2xl border border-primary/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent hover:shadow-lg sm:p-8">
                <span className="text-xs font-bold uppercase tracking-[.14em] text-accent">{article.category}</span>
                <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-secondary"><Link to={`/insights/${article.slug}`} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">{article.title}</Link></h3>
                <p className="mt-3 flex-1 leading-7 text-muted-foreground">{article.description}</p>
                <div className="mt-6 flex items-center justify-between gap-3"><span className="text-xs text-muted-foreground">{Math.max(1, Math.ceil(article.sections.flatMap(section => section.paragraphs).join(' ').split(/\s+/).length / 220))} min read</span><Link to={`/insights/${article.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-primary">Read the guide <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></div>
              </article>
            ))}
          </div>
          {visibleArticles.length === 0 && <p className="mt-5 rounded-xl border border-primary/10 bg-white p-5 text-sm text-muted-foreground">No articles match this search. Try a broader term or browse the industry planning guides below.</p>}
        </div>
      </section>

      <section className="pb-20 lg:pb-28" aria-labelledby="knowledge-industries">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex items-center gap-3"><ShieldCheck aria-hidden="true" className="h-6 w-6 text-accent" /><div><h2 id="knowledge-industries" className="font-heading text-2xl font-bold text-secondary">Industry planning guides</h2><p className="mt-1 text-sm text-muted-foreground">Operational questions to help teams scope a technology conversation.</p></div></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{INDUSTRY_CONTENT.map(industry => <Link key={industry.slug} to={`/industries/${industry.slug}`} className="group rounded-xl border border-primary/10 bg-white p-5 transition hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><h3 className="font-heading font-bold text-secondary">{industry.name}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{industry.overview}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore planning guide <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div>
        </div>
      </section>
    </main>
  );
}
