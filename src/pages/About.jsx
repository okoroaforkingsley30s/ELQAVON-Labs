import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Workflow,
  Wrench,
} from 'lucide-react';
import { BRAND } from '@/config/brand';
import { COMPANY } from '@/config/company';
import { COMPANY_PAGE_CONTENT } from '@/config/companyPageContent';
import { SHOWROOM_PRODUCTS } from '@/config/showroomProducts';

const valueIcons = [Wrench, ShieldCheck, Lightbulb, Workflow, Handshake, Eye];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
};

function SectionIntro({ eyebrow, title, children = null, light = false }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className={`mb-3 text-xs font-bold uppercase tracking-[0.16em] ${light ? 'text-accent' : 'text-primary'}`}>{eyebrow}</p>
      <h2 className={`font-heading text-3xl font-bold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-secondary'}`}>{title}</h2>
      {children && <p className={`mt-4 max-w-2xl text-base leading-7 ${light ? 'text-white/70' : 'text-muted-foreground'}`}>{children}</p>}
    </div>
  );
}

export default function About() {
  const productsBySlug = Object.fromEntries(SHOWROOM_PRODUCTS.map(product => [product.slug, product]));

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden border-b border-primary/10 bg-[#f4f0e7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-primary">Company</p>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-secondary sm:text-5xl lg:text-6xl">{BRAND.tagline}</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{COMPANY_PAGE_CONTENT.heroIntro}</p>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">{COMPANY_PAGE_CONTENT.heroDetail}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact?enquiry=custom_project" className="group inline-flex min-h-11 items-center gap-1 rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary/90">Start a Project <ArrowUpRight aria-hidden="true" className="ml-1 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
              <Link to="/services" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-5 text-sm font-bold text-secondary transition hover:border-accent hover:text-primary">Explore capabilities <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </div>
          </motion.div>
          <motion.figure {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }} className="relative overflow-hidden rounded-[1.4rem] border border-primary/15 bg-secondary shadow-[0_24px_70px_rgba(8,28,55,0.16)]">
            <img src="/assets/media/showroom-building-illustration-branded.jpg" alt="Illustrative ELQAVON-branded corporate building concept at dusk" className="aspect-[16/11] w-full object-cover" fetchPriority="high" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081c37]/90 via-[#081c37]/40 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-7">
              <p className="font-heading text-lg font-bold text-white sm:text-xl">Technology shaped around real work.</p>
              <p className="mt-1 text-sm text-white/75">A conceptual brand visual, not a photograph of ELQAVON premises.</p>
            </div>
            <figcaption className="sr-only">Illustrative branded architecture concept; it does not represent a verified company building.</figcaption>
          </motion.figure>
        </div>
      </section>

      <section className="bg-secondary py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <motion.article {...fadeUp} className="border-l-2 border-accent pl-6 sm:pl-8">
            <Target aria-hidden="true" className="mb-4 h-6 w-6 text-accent" />
            <h2 className="font-heading text-2xl font-bold">Our mission</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/75">{COMPANY.mission}</p>
          </motion.article>
          <motion.article {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }} className="border-l-2 border-white/25 pl-6 sm:pl-8">
            <Eye aria-hidden="true" className="mb-4 h-6 w-6 text-accent" />
            <h2 className="font-heading text-2xl font-bold">Our vision</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/75">{COMPANY.vision}</p>
          </motion.article>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-8">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Who we are</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">An engineering partner for considered technology decisions.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            {COMPANY_PAGE_CONTENT.whoWeAre.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="border-y border-primary/10 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">About ELQAVON</p>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">An engineering company focused on useful technology.</h2>
              <div className="mt-5 space-y-4 leading-7 text-muted-foreground">{COMPANY_PAGE_CONTENT.aboutElqavon.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Technology expertise</p>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">Areas we bring into the conversation.</h2>
              <ul className="mt-6 divide-y divide-primary/15 border-t border-primary/15">
                {COMPANY_PAGE_CONTENT.technologyExpertise.map((area, index) => (
                  <li key={area.title} className="grid gap-2 py-4 sm:grid-cols-[2rem_0.8fr_1.2fr] sm:gap-4">
                    <span className="font-heading text-sm font-extrabold text-accent">0{index + 1}</span>
                    <h3 className="font-heading text-base font-bold text-secondary">{area.title}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">{area.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-primary/10 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="How we work" title="From business need to an operating solution.">The details vary by engagement. The stages below provide a clear way to organise the conversation and define responsibilities.</SectionIntro>
          <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_PAGE_CONTENT.process.map(([title, description], index) => (
              <motion.li key={title} {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.045 }} className="relative flex gap-4 border-t border-primary/15 py-6 sm:px-5 first:sm:pl-0 lg:py-7">
                <span className="font-heading text-sm font-extrabold tracking-wide text-accent">0{index + 1}</span>
                <div><h3 className="font-heading text-lg font-bold text-secondary">{title}</h3><p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{description}</p></div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Engineering philosophy" title="Principles that shape the work." />
          <div className="grid gap-x-10 gap-y-0 md:grid-cols-2 lg:grid-cols-3">
            {COMPANY_PAGE_CONTENT.values.map((value, index) => {
              const ValueIcon = valueIcons[index];
              return (
              <motion.article key={value.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: (index % 3) * 0.05 }} className="border-t border-primary/15 py-6 sm:py-7">
                <div className="mb-4 flex items-center gap-3"><ValueIcon aria-hidden="true" className="h-5 w-5 text-accent" /><h3 className="font-heading text-lg font-bold text-secondary">{value.title}</h3></div>
                <p className="max-w-sm text-sm leading-7 text-muted-foreground">{value.description}</p>
              </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f0e7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Innovation and responsibility</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">Technology that respects its context.</h2>
            <p className="mt-5 leading-7 text-muted-foreground">{COMPANY_PAGE_CONTENT.responsibleTechnology}</p>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Why choose ELQAVON</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">A clear, considered project conversation.</h2>
            <ul className="mt-6 divide-y divide-primary/15 border-t border-primary/15">
              {COMPANY_PAGE_CONTENT.whyElqavon.map(item => <li key={item.title} className="py-4"><h3 className="font-heading font-bold text-secondary">{item.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f0e7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Industries and applications</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">Technology for different operating contexts.</h2>
            <p className="mt-4 leading-7 text-muted-foreground">We welcome conversations about technology needs across business, finance, industry and public services. Requirements and product fit are considered for each organisation.</p>
            <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary">Explore industry planning guides <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
          <div className="grid content-start gap-x-8 sm:grid-cols-2">
            {COMPANY_PAGE_CONTENT.industries.map(industry => (
              <p key={industry} className="flex items-center gap-3 border-b border-primary/15 py-3 text-sm font-medium text-secondary"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{industry}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Solution ecosystem" title="Explore ELQAVON solution areas." light>Product scope, availability and integration needs are discussed for the requirements in view.</SectionIntro>
          <div className="grid gap-9 md:grid-cols-2 lg:gap-x-14 lg:gap-y-12">
            {COMPANY_PAGE_CONTENT.productGroups.map(group => (
              <section key={group.title} aria-labelledby={`company-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="border-t border-white/20 pt-5">
                <h3 id={`company-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="font-heading text-xl font-bold text-white">{group.title}</h3>
                <ul className="mt-3 divide-y divide-white/10">
                  {group.slugs.map(slug => {
                    const product = productsBySlug[slug];
                    return product ? <li key={slug}><Link to={product.path} className="group flex items-start justify-between gap-4 py-3 text-sm text-white/75 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><span><span className="block font-semibold text-white">{product.name}</span><span className="mt-1 block leading-6 text-white/65">{product.summary}</span></span><ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link></li> : null;
                  })}
                </ul>
              </section>
            ))}
          </div>
          <Link to="/portfolio" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-white">View solutions and portfolio <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Partnership opportunities</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">Bring us the business challenge.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">ELQAVON welcomes conversations about product requirements, technology services, systems integration and potential partnerships. Share the context and we can discuss a suitable next step.</p>
          </motion.div>
          <Link to="/contact?enquiry=custom_project" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Discuss an opportunity <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}
