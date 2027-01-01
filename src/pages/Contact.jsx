import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Mail, Globe2, Building2, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { BRAND } from '@/config/brand';
import { COMPANY } from '@/config/company';
import { EMAIL_DESTINATIONS, makeMailto, MAILTO_PRACTICAL_LIMIT, copyText } from '@/lib/emailDrafts';
import { SHOWROOM_PRODUCTS } from '@/config/showroomProducts';
import { INDUSTRY_CONTENT } from '@/config/industryContent';
import { CAPABILITY_DETAILS } from '@/config/capabilityContent';

const INITIAL_FORM = {
  name: '', company: '', email: '', phone: '', country: '', industry: '', enquiry_type: 'general',
  product_of_interest: '', budget: '', project_type: '', timeline: '', description: '',
};

const ENQUIRY_TYPES = [
  ['general', 'General enquiry'], ['demo', 'Request a demo'], ['quote', 'Request a quote'],
  ['catalogue', 'Request a catalogue'], ['product_information', 'Request product information'],
  ['custom_project', 'Custom project discussion'],
  ['partnership', 'Business partnership'], ['support', 'Technical support enquiry'],
  ['privacy_request', 'Privacy or data protection enquiry'], ['security_report', 'Security report'],
];
const fadeUp = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } };

function makeEnquiryEmail(form) {
  const product = SHOWROOM_PRODUCTS.find(item => item.slug === form.product_of_interest);
  const subject = `${form.enquiry_type.replaceAll('_', ' ')}${product ? `: ${product.name}` : ''}`;
  const recipient = {
    demo: EMAIL_DESTINATIONS.sales,
    quote: EMAIL_DESTINATIONS.sales,
    catalogue: EMAIL_DESTINATIONS.information,
    product_information: EMAIL_DESTINATIONS.information,
    support: EMAIL_DESTINATIONS.support,
    privacy_request: EMAIL_DESTINATIONS.administration,
    security_report: EMAIL_DESTINATIONS.administration,
    partnership: EMAIL_DESTINATIONS.general,
    custom_project: EMAIL_DESTINATIONS.project,
    general: EMAIL_DESTINATIONS.general,
  }[form.enquiry_type] || EMAIL_DESTINATIONS.general;
  const body = [
    `Name: ${form.name}`, `Company: ${form.company}`, `Email: ${form.email}`, `Telephone: ${form.phone}`,
    `Country: ${form.country}`, `Industry: ${form.industry}`, `Product: ${product?.name || 'Not specified'}`,
    `Project type: ${form.project_type || 'Not specified'}`, `Budget or quotation context: ${form.budget || 'Not specified'}`,
    `Preferred timeline: ${form.timeline || 'Not specified'}`,
    `Enquiry type: ${form.enquiry_type}`, '', 'Project requirements:', form.description,
  ].join('\n');
  return { recipient, subject, body, href: makeMailto(recipient, subject, body) };
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [consent, setConsent] = useState(false);
  const [emailDraft, setEmailDraft] = useState(null);
  const [draftTooLong, setDraftTooLong] = useState(false);

  useEffect(() => {
    const requestedProduct = searchParams.get('product') || '';
    const requestedIndustry = searchParams.get('industry') || '';
    const requestedType = searchParams.get('enquiry') || '';
    const requestedCapability = CAPABILITY_DETAILS.find(item => item.slug === searchParams.get('capability'));
    setForm(previous => ({
      ...previous,
      product_of_interest: SHOWROOM_PRODUCTS.some(item => item.slug === requestedProduct) ? requestedProduct : previous.product_of_interest,
      industry: INDUSTRY_CONTENT.some(item => item.slug === requestedIndustry) ? requestedIndustry : previous.industry,
      enquiry_type: ENQUIRY_TYPES.some(([value]) => value === requestedType) ? requestedType : previous.enquiry_type,
      description: requestedCapability ? `Capability of interest: ${requestedCapability.name}.\n\nPlease describe the business challenge and requirements you would like to discuss.` : previous.description,
    }));
  }, [searchParams]);

  const update = (key, value) => setForm(previous => ({ ...previous, [key]: value }));
  const industryName = slug => INDUSTRY_CONTENT.find(item => item.slug === slug)?.name || slug;
  const selectedProduct = SHOWROOM_PRODUCTS.find(item => item.slug === form.product_of_interest);

  const handleSubmit = event => {
    event.preventDefault();
    setEmailDraft(null);
    setDraftTooLong(false);
    if (!consent) {
      toast.error('Please confirm that ELQAVON may use these details to respond to your enquiry.');
      return;
    }
    const draft = makeEnquiryEmail({ ...form, industry: industryName(form.industry) });
    setEmailDraft(draft);
    setDraftTooLong(draft.href.length > MAILTO_PRACTICAL_LIMIT);
    toast.success('Your enquiry email draft is ready. Review it and send it from your email application.');
  };

  const copyEnquiry = async () => {
    try {
      await copyText(emailDraft.body);
      toast.success('Enquiry details copied. Paste them into an email to ELQAVON.');
    } catch {
      toast.error('Copy is unavailable in this browser. Select and copy the enquiry details below.');
    }
  };

  const contactDetails = [
    { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: Globe2, label: 'Website', value: COMPANY.website.replace('https://', ''), href: COMPANY.website },
    { icon: Building2, label: 'Company', value: BRAND.name },
    { icon: ClipboardCheck, label: 'Email enquiries', value: 'Your email application opens with a draft for you to review and send' },
  ];

  return (
    <div className="pt-20">
      <section className="page-hero relative overflow-hidden py-24 lg:py-32"><div className="absolute inset-0 grid-pattern opacity-35" /><div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><motion.div {...fadeUp} className="max-w-4xl space-y-6"><span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs font-medium uppercase tracking-widest text-primary">Contact ELQAVON</span><h1 className="font-heading text-4xl font-extrabold tracking-tighter text-secondary md:text-5xl lg:text-6xl">Start a technology conversation</h1><p className="max-w-3xl text-base leading-relaxed text-muted-foreground lg:text-lg">Share the organization, workflow and outcome you want to discuss. ELQAVON will review the request; availability and project acceptance are confirmed separately.</p></motion.div></div></section>

      <section className="pb-24 lg:pb-32"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-12">
        <motion.aside {...fadeUp} className="lg:col-span-2"><div className="rounded-2xl bg-secondary p-7 text-secondary-foreground lg:p-9"><h2 className="font-heading text-xl font-bold text-white">Contact ELQAVON</h2><p className="mt-3 text-sm leading-relaxed text-white/70">Use the form for a product, quotation, catalogue or project enquiry.</p><div className="mt-8 space-y-5">{contactDetails.map(item => <div key={item.label} className="flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10"><item.icon aria-hidden="true" className="h-4 w-4 text-accent" /></div><div><p className="text-xs text-white/55">{item.label}</p>{item.href ? <a href={item.href} className="text-sm font-medium text-white hover:text-accent">{item.value}</a> : <p className="text-sm font-medium text-white">{item.value}</p>}</div></div>)}</div></div></motion.aside>

        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="lg:col-span-3"><form onSubmit={handleSubmit} className="glass space-y-6 rounded-2xl p-6 lg:p-10" noValidate={false}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="contact-name">Name *</Label><Input id="contact-name" name="name" autoComplete="name" maxLength={120} value={form.name} onChange={event => update('name', event.target.value)} required /></div>
            <div className="space-y-2"><Label htmlFor="contact-company">Company</Label><Input id="contact-company" name="company" autoComplete="organization" maxLength={160} value={form.company} onChange={event => update('company', event.target.value)} /></div>
            <div className="space-y-2"><Label htmlFor="contact-email">Email *</Label><Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} value={form.email} onChange={event => update('email', event.target.value)} required /></div>
            <div className="space-y-2"><Label htmlFor="contact-phone">Telephone</Label><Input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={event => update('phone', event.target.value)} /></div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><label htmlFor="contact-country" className="text-sm font-medium leading-none">Country</label><input id="contact-country" name="country" autoComplete="country-name" maxLength={100} value={form.country} onChange={event => update('country', event.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm" /></div>
            <div className="space-y-2"><label htmlFor="contact-industry" className="text-sm font-medium leading-none">Industry</label><select id="contact-industry" aria-label="Industry" value={form.industry} onChange={event => update('industry', event.target.value)} className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option value="">Choose an industry</option>{INDUSTRY_CONTENT.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></div>
            <div className="space-y-2"><Label>Enquiry type *</Label><Select value={form.enquiry_type} onValueChange={value => update('enquiry_type', value)}><SelectTrigger aria-label="Enquiry type"><SelectValue /></SelectTrigger><SelectContent>{ENQUIRY_TYPES.map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div>
            <div className="space-y-2"><Label>Product of interest</Label><Select value={form.product_of_interest} onValueChange={value => update('product_of_interest', value)}><SelectTrigger aria-label="Product of interest"><SelectValue placeholder="Choose a product or service" /></SelectTrigger><SelectContent>{SHOWROOM_PRODUCTS.map(item => <SelectItem key={item.slug} value={item.slug}>{item.name}</SelectItem>)}</SelectContent></Select></div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2"><div className="space-y-2"><Label>Project type</Label><Select value={form.project_type} onValueChange={value => update('project_type', value)}><SelectTrigger aria-label="Project type"><SelectValue placeholder="Optional" /></SelectTrigger><SelectContent><SelectItem value="enterprise_software">Enterprise software</SelectItem><SelectItem value="erp_workflow">ERP and workflow</SelectItem><SelectItem value="fintech">Fintech infrastructure</SelectItem><SelectItem value="ai_automation">AI and automation</SelectItem><SelectItem value="cloud_integration">Cloud integration</SelectItem><SelectItem value="digital_transformation">Digital transformation</SelectItem><SelectItem value="custom_software">Custom software</SelectItem><SelectItem value="consultation">Technical consultation</SelectItem><SelectItem value="product_enquiry">Product enquiry</SelectItem></SelectContent></Select></div><div className="space-y-2"><Label htmlFor="contact-budget">Budget or quotation context</Label><Input id="contact-budget" maxLength={120} value={form.budget} onChange={event => update('budget', event.target.value)} placeholder="Optional; no price commitment is implied" /></div></div>

          <div className="space-y-2"><Label htmlFor="contact-description">Project requirements *</Label><Textarea id="contact-description" name="description" maxLength={5000} placeholder="Describe the current process, intended users, relevant systems, constraints and outcomes..." value={form.description} onChange={event => update('description', event.target.value)} className="min-h-[160px]" required /></div>

          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted-foreground"><input type="checkbox" className="mt-1 h-4 w-4 accent-primary" checked={consent} onChange={event => setConsent(event.target.checked)} required /><span>I agree that ELQAVON may use these details to review and respond to this enquiry. I will not include passwords, payment card data or other sensitive credentials.</span></label>
          <p className="text-xs leading-5 text-muted-foreground">ELQAVON will use these details to review and respond to your enquiry. Please do not include passwords, payment card information or sensitive personal records.</p>
          <Button type="submit" className="group w-full py-6 font-semibold">Prepare email draft<Send aria-hidden="true" className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Button>
          {emailDraft && <div role="status" className="space-y-3 rounded-lg border border-accent/40 bg-white p-4 text-sm leading-6"><p>Your enquiry email draft is ready. Review it and send it from your email application. ELQAVON has not received it until you send it.</p>{draftTooLong ? <><p>This message is too long to reliably open as a prefilled email. Copy the details and paste them into a new message to <a className="font-bold text-primary underline" href={`mailto:${emailDraft.recipient}`}>{emailDraft.recipient}</a>.</p><Button type="button" variant="outline" onClick={copyEnquiry}>Copy enquiry details</Button><pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded bg-muted/40 p-3 text-xs">{emailDraft.body}</pre></> : <a className="inline-block font-bold text-primary underline" href={emailDraft.href}>Open email draft to {emailDraft.recipient}</a>}</div>}
        </form></motion.div>
      </div></div></section>
    </div>
  );
}
