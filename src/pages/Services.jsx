import { Link } from 'react-router-dom';
import { ArrowRight, Brain, CloudCog, Code2, Database, Gauge, Landmark, LifeBuoy, PlugZap, ShieldCheck, Workflow } from 'lucide-react';
import { CAPABILITY_DETAILS } from '@/config/capabilityContent';

const icons = [Code2, Landmark, ShieldCheck, Brain, Database, CloudCog, Gauge, PlugZap, Workflow, LifeBuoy];

export default function Services() {
  return (
    <main className="pt-20">
      <section className="relative overflow-hidden border-b border-primary/10 bg-[#f4f0e7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-primary">Capabilities</p>
            <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-secondary sm:text-5xl lg:text-6xl">Technology services shaped around your requirements.</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">Explore ELQAVON service areas across software, financial technology, security, data, infrastructure and integration. Each engagement begins with the business need, operating context and responsibilities in scope.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact?enquiry=custom_project" className="inline-flex min-h-11 items-center gap-1 rounded-full bg-primary px-6 text-sm font-semibold text-white">Request Consultation <ArrowRight aria-hidden="true" className="ml-1 h-4 w-4" /></Link>
              <Link to="/portfolio" className="inline-flex min-h-11 items-center rounded-full border border-primary/20 bg-white/75 px-5 text-sm font-bold text-secondary hover:border-accent hover:text-primary">Explore solutions</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Our service areas</p><h2 className="font-heading text-3xl font-bold tracking-tight text-secondary sm:text-4xl">Explore capabilities</h2></div>
            <p className="max-w-2xl leading-7 text-muted-foreground">The technologies, deliverables and implementation plan are confirmed after discovery. No service description is a claim of a certification, fixed outcome or pre-agreed compatibility.</p>
          </div>
          <div className="grid gap-x-8 md:grid-cols-2 lg:gap-x-12">
            {CAPABILITY_DETAILS.map((capability, index) => {
              const Icon = icons[index];
              return (
                <Link key={capability.slug} to={`/capabilities/${capability.slug}`} className="group grid grid-cols-[2.75rem_1fr_auto] gap-4 border-t border-primary/15 py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                  <span><span className="block font-heading text-lg font-bold text-secondary">{capability.name}</span><span className="mt-2 block max-w-xl text-sm leading-6 text-muted-foreground">{capability.overview}</span><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore capability <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></span>
                  <span className="pt-1 font-heading text-xs font-bold text-accent">{String(index + 1).padStart(2, '0')}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
          <div className="max-w-3xl"><p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-accent">Start with the business need</p><h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Let’s scope the right conversation.</h2><p className="mt-4 leading-7 text-white/70">Tell ELQAVON what your organisation is trying to improve, connect or build. We can discuss a suitable consultation and next step.</p></div>
          <Link to="/contact?enquiry=custom_project" className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-bold text-secondary hover:bg-orange-400">Start a Project</Link>
        </div>
      </section>
    </main>
  );
}
