import { Link } from 'react-router-dom';
import { ArrowRight, FileCheck2, LockKeyhole, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import SEO from '@/components/SEO';
import { EMAIL_DESTINATIONS, makeMailto } from '@/lib/emailDrafts';

const TOPICS = [
  { title: 'Privacy and data protection', icon: LockKeyhole, text: 'Before sharing personal information, ask ELQAVON which details are needed for the enquiry, how the proposed engagement handles them and which terms apply.' },
  { title: 'Information security', icon: ShieldCheck, text: 'Security requirements vary by product, systems and operating environment. Discuss the controls, responsibilities and evidence required for your project before agreeing scope.' },
  { title: 'Website terms and cookies', icon: FileCheck2, text: 'For questions about use of this website or its data handling, contact ELQAVON. Applicable terms should be confirmed for the service or engagement in scope.' },
  { title: 'Responsible technology and AI', icon: Sparkles, text: 'Discuss intended use, data sources, human review, limitations and accountability when evaluating AI or other consequential technology.' },
  { title: 'Legal and commercial terms', icon: Scale, text: 'Project proposals and applicable software, service, support or processing terms should be reviewed and agreed for the specific engagement.' },
];

export default function TrustCentre() {
  return <main className="min-h-screen bg-[#f7f5ef] px-4 pb-20 pt-28 text-secondary sm:px-6 lg:px-8">
    <SEO />
    <div className="mx-auto max-w-6xl">
      <header className="max-w-4xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-primary">Trust Centre</p><h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Discuss trust requirements before work begins.</h1><p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">Security, privacy, data protection and commercial responsibilities depend on the product and engagement. Ask ELQAVON for the applicable information and terms before sharing sensitive information or proceeding with a project.</p></header>
      <section aria-labelledby="trust-topics" className="mt-10"><h2 id="trust-topics" className="font-heading text-2xl font-bold">Topics for your conversation</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{TOPICS.map(({ title, icon: Icon, text }) => <article key={title} className="rounded-2xl border border-primary/10 bg-white p-6"><Icon aria-hidden="true" className="h-5 w-5 text-primary" /><h3 className="mt-4 font-heading text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div></section>
      <aside className="mt-10 rounded-2xl bg-secondary p-7 text-white sm:p-9"><h2 className="font-heading text-2xl font-bold">Need information for a specific project?</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">Contact ELQAVON to identify the relevant privacy, security, data-processing or service terms for the technology and responsibilities under discussion.</p><div className="mt-6 flex flex-wrap gap-4"><Link to="/start-a-project/" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-secondary">Start a Project <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link><a href={makeMailto(EMAIL_DESTINATIONS.administration, 'Trust and policy information', 'Hello ELQAVON,\n\nI would like to request information about trust, privacy or data handling.\n')} className="rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white">Email {EMAIL_DESTINATIONS.administration}</a></div></aside>
    </div>
  </main>;
}
