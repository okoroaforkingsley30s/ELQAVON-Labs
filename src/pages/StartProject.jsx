import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Send } from 'lucide-react';
import { toast } from 'sonner';
import SEO from '@/components/SEO';
import { COMPANY } from '@/config/company';
import { EMAIL_DESTINATIONS, makeMailto, MAILTO_PRACTICAL_LIMIT, copyText } from '@/lib/emailDrafts';

const PROJECT_TYPES = [
  'Custom software', 'Banking and financial technology', 'ERP', 'CRM', 'POS', 'Cybersecurity',
  'AI and automation', 'Networking', 'Cloud and infrastructure', 'RMS and IoT',
  'Hardware integration', 'Access and security', 'Digital transformation', 'Other', 'Not sure — request consultation',
];
const STEPS = ['Organisation', 'Project category', 'Requirements', 'Budget and timing', 'Review and send'];
const EMPTY = { name: '', company: '', email: '', phone: '', country: '', industry: '', organisation_type: '', project_type: '', challenge: '', outcome: '', existing_systems: '', technology: '', integrations: '', locations: '', users: '', additional: '', budget: '', currency: 'NGN', timeline: '', deployment: '', consultation: 'Remote', };
const inputClass = 'mt-2 w-full rounded-lg border border-primary/15 bg-white px-3 py-3 text-sm text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/15';
const labelClass = 'block text-sm font-semibold text-secondary';

function ProjectField({ name, label, required = false, type = 'text', placeholder = '', value = '', onChange = () => {}, children = null }) {
  return (
    <label className={labelClass}>{label}{required && <span aria-hidden="true" className="text-accent"> *</span>}
      {children || <input className={inputClass} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} maxLength={name === 'email' ? 254 : name === 'name' ? 120 : name === 'company' ? 160 : name === 'phone' ? 40 : name === 'budget' ? 100 : name === 'country' ? 100 : name === 'industry' || name === 'organisation_type' ? 120 : 160} autoComplete={name === 'email' ? 'email' : name === 'name' ? 'name' : name === 'company' ? 'organization' : undefined} />}
    </label>
  );
}

export default function StartProject() {
  const [form, setForm] = useState(EMPTY);
  const [step, setStep] = useState(0);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [emailDraft, setEmailDraft] = useState(null);
  const [draftTooLong, setDraftTooLong] = useState(false);
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  const validateStep = () => {
    if (step === 0 && (!form.name.trim() || !form.company.trim() || !form.email.trim() || !form.country.trim() || !form.industry.trim() || !form.organisation_type)) return 'Complete the required organisation details.';
    if (step === 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Enter a valid business email address.';
    if (step === 1 && !form.project_type) return 'Choose a project category or consultation option.';
    if (step === 2 && (!form.challenge.trim() || !form.outcome.trim())) return 'Describe the business challenge and desired outcome.';
    if (step === 3 && (!form.budget || !form.currency || !form.timeline || !form.deployment)) return 'Complete the budget and timing choices, including undecided options if needed.';
    return '';
  };
  const next = () => { const error = validateStep(); if (error) toast.error(error); else setStep(value => Math.min(value + 1, STEPS.length - 1)); };

  const submit = event => {
    event.preventDefault();
    setEmailDraft(null);
    setDraftTooLong(false);
    if (!consent) { toast.error('Please acknowledge the enquiry information before submitting.'); return; }
    if (honeypot) { toast.error('Please review the project enquiry before continuing.'); return; }
    const body = [
      'ELQAVON PROJECT BRIEF', '', `Name: ${form.name.trim()}`, `Company: ${form.company.trim()}`,
      `Email: ${form.email.trim()}`, `Telephone: ${form.phone.trim() || 'Not provided'}`,
      `Country: ${form.country.trim()}`, `Industry: ${form.industry.trim()}`,
      `Organisation type: ${form.organisation_type}`, `Project category: ${form.project_type}`,
      `Budget: ${form.budget} (${form.currency})`, `Preferred timeline: ${form.timeline}`,
      `Deployment preference: ${form.deployment}`, `Consultation preference: ${form.consultation}`, '',
      `Business challenge: ${form.challenge}`, `Desired outcome: ${form.outcome}`,
      `Existing systems: ${form.existing_systems || 'Not specified'}`,
      `Required technology: ${form.technology || 'Not specified'}`,
      `Integration requirements: ${form.integrations || 'Not specified'}`,
      `Locations: ${form.locations || 'Not specified'}`, `Intended users: ${form.users || 'Not specified'}`,
      `Additional requirements: ${form.additional || 'Not specified'}`,
    ].join('\n');
    const subject = `Project enquiry: ${form.company.trim() || form.name.trim()}`;
    const href = makeMailto(EMAIL_DESTINATIONS.project, subject, body);
    setEmailDraft({ body, href });
    setDraftTooLong(href.length > MAILTO_PRACTICAL_LIMIT);
    toast.success('Your project brief is ready. Review it and send it from your email application.');
  };

  const copyBrief = async () => {
    try {
      await copyText(emailDraft.body);
      toast.success('Project brief copied. Paste it into an email to ELQAVON.');
    } catch {
      toast.error('Copy is unavailable in this browser. Select and copy the project brief below.');
    }
  };

  return <main className="min-h-screen bg-[#f7f5ef] px-4 pb-20 pt-28 text-secondary sm:px-6 lg:px-8">
    <SEO />
    <div className="mx-auto max-w-4xl">
      <Link to="/contact/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Contact ELQAVON</Link>
      <header className="mt-8"><p className="text-xs font-bold uppercase tracking-[.2em] text-primary">Start a Project</p><h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">Tell us what you need to build.</h1><p className="mt-4 max-w-3xl leading-7 text-muted-foreground">Share enough context for ELQAVON to understand the organisation, business challenge and outcome you want to discuss. A project scope and next step are confirmed after review.</p></header>
      <ol aria-label="Project enquiry progress" className="my-8 grid grid-cols-2 gap-2 sm:grid-cols-5">{STEPS.map((title, index) => <li key={title} aria-current={step === index ? 'step' : undefined} className={`rounded-lg border px-3 py-3 text-xs font-semibold sm:text-center ${index === step ? 'border-primary bg-primary text-white' : index < step ? 'border-accent/60 bg-white text-secondary' : 'border-primary/10 bg-white text-muted-foreground'}`}><span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/5">{index < step ? <Check aria-hidden="true" className="h-3 w-3" /> : index + 1}</span>{title}</li>)}</ol>
      <form onSubmit={submit} className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm sm:p-8" noValidate>
        <h2 className="font-heading text-2xl font-bold">{STEPS[step]}</h2>
        {step === 0 && <div className="mt-6 grid gap-5 sm:grid-cols-2"><ProjectField name="name" label="Full name" required value={form.name} onChange={event => update('name', event.target.value)} /><ProjectField name="company" label="Company name" required value={form.company} onChange={event => update('company', event.target.value)} /><ProjectField name="email" label="Business email" type="email" required value={form.email} onChange={event => update('email', event.target.value)} /><ProjectField name="phone" label="Telephone (optional)" type="tel" value={form.phone} onChange={event => update('phone', event.target.value)} /><ProjectField name="country" label="Country" required value={form.country} onChange={event => update('country', event.target.value)} /><ProjectField name="industry" label="Industry" required placeholder="For example, retail or financial services" value={form.industry} onChange={event => update('industry', event.target.value)} /><ProjectField name="organisation_type" label="Organisation type" required><select className={inputClass} value={form.organisation_type} onChange={event => update('organisation_type', event.target.value)}><option value="">Choose organisation type</option>{['Enterprise', 'Small or medium-sized business', 'Financial institution', 'Government or public institution', 'Healthcare provider', 'Education institution', 'Non-profit', 'Other'].map(item => <option key={item}>{item}</option>)}</select></ProjectField></div>}
        {step === 1 && <label className={`${labelClass} mt-6`}>Project category <select className={inputClass} value={form.project_type} onChange={event => update('project_type', event.target.value)}><option value="">Choose a category</option>{PROJECT_TYPES.map(item => <option key={item}>{item}</option>)}</select></label>}
        {step === 2 && <div className="mt-6 grid gap-5"><ProjectField name="challenge" label="Current business challenge" required><textarea className={`${inputClass} min-h-28`} maxLength={1500} value={form.challenge} onChange={event => update('challenge', event.target.value)} required /></ProjectField><ProjectField name="outcome" label="Desired business outcome" required><textarea className={`${inputClass} min-h-28`} maxLength={1500} value={form.outcome} onChange={event => update('outcome', event.target.value)} required /></ProjectField><div className="grid gap-5 sm:grid-cols-2"><ProjectField name="existing_systems" label="Existing systems (optional)" value={form.existing_systems} onChange={event => update('existing_systems', event.target.value)} /><ProjectField name="technology" label="Required technology (optional)" value={form.technology} onChange={event => update('technology', event.target.value)} /><ProjectField name="integrations" label="Integration requirements (optional)" value={form.integrations} onChange={event => update('integrations', event.target.value)} /><ProjectField name="locations" label="Number of locations (optional)" value={form.locations} onChange={event => update('locations', event.target.value)} /><ProjectField name="users" label="Intended users (optional)" value={form.users} onChange={event => update('users', event.target.value)} /></div><ProjectField name="additional" label="Additional requirements (optional)"><textarea className={`${inputClass} min-h-24`} maxLength={1000} value={form.additional} onChange={event => update('additional', event.target.value)} /></ProjectField></div>}
        {step === 3 && <div className="mt-6 grid gap-5 sm:grid-cols-2"><ProjectField name="budget" label="Estimated budget or undecided" required placeholder="Enter a range or write Undecided" value={form.budget} onChange={event => update('budget', event.target.value)} /><ProjectField name="currency" label="Currency" required><select className={inputClass} value={form.currency} onChange={event => update('currency', event.target.value)}>{['NGN', 'USD', 'GBP', 'EUR', 'Other'].map(item => <option key={item}>{item}</option>)}</select></ProjectField><ProjectField name="timeline" label="Preferred timeline" required><select className={inputClass} value={form.timeline} onChange={event => update('timeline', event.target.value)}><option value="">Choose an option</option>{['Flexible — discuss during consultation', 'As soon as practical', 'Within 3 months', '3–6 months', '6–12 months', 'More than 12 months'].map(item => <option key={item}>{item}</option>)}</select></ProjectField><ProjectField name="deployment" label="Deployment preference" required><select className={inputClass} value={form.deployment} onChange={event => update('deployment', event.target.value)}><option value="">Choose an option</option>{['To be discussed', 'Cloud', 'On-premises', 'Hybrid', 'Not sure'].map(item => <option key={item}>{item}</option>)}</select></ProjectField><ProjectField name="consultation" label="Consultation preference"><select className={inputClass} value={form.consultation} onChange={event => update('consultation', event.target.value)}>{['Remote', 'In person — location to be discussed', 'Email first', 'No preference'].map(item => <option key={item}>{item}</option>)}</select></ProjectField></div>}
        {step === 4 && <div className="mt-5">
          <div className="mb-4 flex flex-wrap gap-2" aria-label="Edit project brief">
            {['Organisation', 'Project category', 'Requirements', 'Budget and timing'].map((label, index) => <button key={label} type="button" onClick={() => setStep(index)} className="rounded-lg border border-primary/20 px-3 py-2 text-xs font-semibold hover:border-primary">Edit {label.toLowerCase()}</button>)}
          </div>
          <dl className="grid gap-4 rounded-xl bg-[#f7f5ef] p-5 sm:grid-cols-2">{[['Name', form.name], ['Company', form.company], ['Business email', form.email], ['Telephone', form.phone], ['Country', form.country], ['Industry', form.industry], ['Organisation type', form.organisation_type], ['Project category', form.project_type], ['Budget', `${form.budget} (${form.currency})`], ['Timeline', form.timeline], ['Deployment preference', form.deployment], ['Consultation preference', form.consultation], ['Business challenge', form.challenge], ['Desired outcome', form.outcome], ['Existing systems', form.existing_systems], ['Technology', form.technology], ['Integration requirements', form.integrations], ['Locations', form.locations], ['Intended users', form.users], ['Additional requirements', form.additional]].map(([label, value]) => <div key={label}><dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</dt><dd className="mt-1 break-words text-sm">{value || 'Not provided'}</dd></div>)}</dl>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">Please do not include passwords, payment card information, confidential credentials or sensitive personal records. ELQAVON will use the details provided to review and respond to this project enquiry.</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">For current information about discussing trust, privacy and data handling, read the <Link to="/trust/" className="font-semibold text-primary underline">ELQAVON Trust Centre</Link>.</p>
          <label className="mt-5 flex items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 h-4 w-4 accent-primary" checked={consent} onChange={event => setConsent(event.target.checked)} required /><span>I acknowledge the information above and agree that ELQAVON may use these details to review and respond to my enquiry.</span></label>
          <div className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="start-project-website">Leave this field blank</label><input id="start-project-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={event => setHoneypot(event.target.value)} /></div>
          {emailDraft && <div role="status" className="mt-5 space-y-3 rounded-lg border border-primary/20 bg-white p-4 text-sm leading-6"><p>Your project brief is ready. Send it to ELQAVON using your preferred email application. ELQAVON has not received it until you send it.</p>{draftTooLong ? <><p>This brief is too long to reliably open as a prefilled email. Copy it and paste it into a new message to <a className="font-semibold text-primary underline" href={`mailto:${EMAIL_DESTINATIONS.project}`}>{EMAIL_DESTINATIONS.project}</a>.</p><button type="button" onClick={copyBrief} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white"><Copy aria-hidden="true" className="h-4 w-4" />Copy project brief</button><pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-[#f7f5ef] p-3 text-xs">{emailDraft.body}</pre></> : <div className="flex flex-wrap gap-3"><a href={emailDraft.href} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white"><Send aria-hidden="true" className="h-4 w-4" />Send via Email</a><button type="button" onClick={copyBrief} className="inline-flex items-center gap-2 rounded-lg border border-primary/20 px-4 py-3 text-sm font-bold"><Copy aria-hidden="true" className="h-4 w-4" />Copy Project Brief</button></div>}</div>}
        </div>}
        <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-primary/10 pt-5"><button type="button" disabled={step === 0} onClick={() => setStep(value => Math.max(0, value - 1))} className="rounded-lg border border-primary/20 px-4 py-3 text-sm font-semibold disabled:opacity-40">Back</button>{step < 4 ? <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white">Continue <ArrowRight aria-hidden="true" className="h-4 w-4" /></button> : <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-secondary">Prepare email draft <Send aria-hidden="true" className="h-4 w-4" /></button>}</div>
      </form>
      <p className="mt-5 text-sm text-muted-foreground">Questions? Contact <a className="font-semibold text-primary underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. ELQAVON will confirm project fit, scope and commercial terms after reviewing your requirements.</p>
    </div>
  </main>;
}
