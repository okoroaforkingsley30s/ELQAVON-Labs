import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INSIGHT_BY_SLUG, INSIGHT_ARTICLES } from '@/config/insightsContent';
import { SHOWROOM_PRODUCT_BY_SLUG } from '@/config/showroomProducts';
import PageNotFound from '@/lib/PageNotFound';

const sectionId = heading => `article-${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export default function InsightArticle() {
  const { slug } = useParams();
  const article = INSIGHT_BY_SLUG[slug];
  if (!article) return <PageNotFound />;
  const products = article.productSlugs.map(productSlug => SHOWROOM_PRODUCT_BY_SLUG[productSlug]).filter(Boolean);
  const related = INSIGHT_ARTICLES.filter(item => item.slug !== article.slug)
    .map(item => ({ item, score: (item.category === article.category ? 1 : 0) + item.productSlugs.filter(itemSlug => article.productSlugs.includes(itemSlug)).length }))
    .sort((a, b) => b.score - a.score).slice(0, 2).map(({ item }) => item);
  const wordCount = [article.introduction, ...article.sections.flatMap(section => section.paragraphs)].join(' ').split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 220));

  return (
    <main className="elqavon-product-page min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground"><Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Knowledge Centre</Link><span className="mx-2" aria-hidden="true">/</span><span aria-current="page">{article.category}</span></nav>
        <header className="mb-8 rounded-2xl border border-primary/10 bg-white p-7 shadow-sm sm:p-10"><p className="text-sm font-bold uppercase tracking-[.15em] text-accent">ELQAVON Knowledge Centre · {article.category}</p><h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight tracking-tight text-secondary sm:text-5xl">{article.title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{article.description}</p><p className="mt-4 text-sm text-muted-foreground">{readingMinutes} min read</p></header>
        <p className="mb-8 text-lg leading-8 text-secondary">{article.introduction}</p>
        <details className="mb-8 rounded-xl border border-primary/10 bg-white px-5 py-4"><summary className="cursor-pointer font-semibold text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">In this guide</summary><nav aria-label="Article contents"><ol className="mt-3 list-inside list-decimal space-y-2 text-sm">{article.sections.map(section => <li key={section.heading}><a href={`#${sectionId(section.heading)}`} className="text-primary underline-offset-4 hover:underline">{section.heading}</a></li>)}</ol></nav></details>
        {article.sections.map(section => <section key={section.heading} className="elqavon-product-section" aria-labelledby={sectionId(section.heading)}><h2 id={sectionId(section.heading)} className="mb-4 font-heading text-2xl font-bold text-secondary">{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph} className="mb-3 max-w-4xl leading-8 text-muted-foreground">{paragraph}</p>)}</section>)}
        {article.faqs?.length > 0 && <section className="elqavon-product-section" aria-labelledby="article-faqs"><h2 id="article-faqs" className="mb-4 font-heading text-2xl font-bold text-secondary">Frequently asked questions</h2><div className="space-y-3">{article.faqs.map(item => <details key={item.question} className="rounded-xl border border-primary/10 bg-white px-5 py-4"><summary className="cursor-pointer font-semibold text-secondary">{item.question}</summary><p className="mt-3 leading-7 text-muted-foreground">{item.answer}</p></details>)}</div></section>}
        <aside className="my-8 rounded-xl border-l-4 border-accent bg-white p-6"><h2 className="font-heading text-lg font-bold text-secondary">Key takeaway</h2><p className="mt-2 leading-7 text-muted-foreground">{article.takeaway}</p></aside>
        {products.length > 0 && <section className="elqavon-product-section" aria-labelledby="article-related-products"><h2 id="article-related-products" className="mb-4 font-heading text-2xl font-bold text-secondary">Related ELQAVON solutions</h2><ul className="space-y-3">{products.map(product => <li key={product.slug}><Link to={product.path} className="inline-flex items-center gap-2 font-bold text-primary underline-offset-4 hover:text-secondary hover:underline">{product.name} <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link></li>)}</ul></section>}
        <section className="elqavon-product-section" aria-labelledby="related-articles"><h2 id="related-articles" className="mb-4 font-heading text-2xl font-bold text-secondary">More from the knowledge centre</h2><ul className="grid gap-3 sm:grid-cols-2">{related.map(item => <li key={item.slug}><Link to={`/insights/${item.slug}`} className="group block h-full rounded-xl border border-primary/10 bg-white p-5 hover:border-accent"><span className="text-xs font-bold uppercase tracking-wide text-accent">{item.category}</span><span className="mt-2 block font-heading font-bold text-secondary">{item.title}</span></Link></li>)}</ul></section>
      </article>
    </main>
  );
}
