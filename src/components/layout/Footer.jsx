import { Link } from 'react-router-dom';
import { Mail, Globe2 } from 'lucide-react';
import NewsletterForm from './NewsletterForm';
import { BRAND } from '@/config/brand';
import { COMPANY } from '@/config/company';
import BrandLogo from '@/components/BrandLogo';

const FOOTER_LINKS = {
  Company: [
    { label: 'About ELQAVON', path: '/about' },
    { label: 'Mission and Vision', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Partnership enquiries', path: '/contact?enquiry=partnership' },
  ],
  Capabilities: [
    { label: 'Software Engineering', path: '/capabilities/software-engineering' },
    { label: 'Banking Technology', path: '/capabilities/banking-financial-technology' },
    { label: 'Cybersecurity', path: '/capabilities/cybersecurity-privacy-and-identity' },
    { label: 'AI and Automation', path: '/capabilities/artificial-intelligence-and-automation' },
    { label: 'Cloud and Infrastructure', path: '/capabilities/cloud-data-and-infrastructure' },
  ],
  Solutions: [
    { label: 'Business Systems', path: '/portfolio' },
    { label: 'Banking Solutions', path: '/portfolio' },
    { label: 'Security Solutions', path: '/portfolio' },
    { label: 'Connected Infrastructure', path: '/portfolio' },
    { label: 'All Products', path: '/portfolio' },
  ],
  Resources: [
    { label: 'Knowledge Centre', path: '/blog' },
    { label: 'Industry Guides', path: '/blog#knowledge-industries' },
    { label: 'Product Information', path: '/portfolio' },
    { label: 'Trust Centre', path: '/trust' },
  ],
  'Get in Touch': [
    { label: 'Start a Project', path: '/start-a-project/' },
    { label: 'Request a Quotation', path: '/contact?enquiry=quote' },
    { label: 'Request Consultation', path: '/contact?enquiry=custom_project' },
    { label: 'Contact ELQAVON', path: '/contact' },
    { label: 'hello@elqavon.space', path: 'mailto:hello@elqavon.space' },
  ],
};

export default function Footer() {
  return (
    <footer className="elqavon-site-footer relative overflow-hidden border-t border-white/5 bg-[#020817] text-secondary-foreground">
      <div className="absolute inset-0 premium-grid opacity-20" />
      <BrandLogo compact className="pointer-events-none absolute -bottom-24 -right-20 w-80 opacity-[0.035] sm:w-[28rem]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-7">
          <div className="lg:col-span-2 space-y-6">
            <Link
              to="/"
              aria-label={`${BRAND.name} home`}
              className="elqavon-brand-lockup inline-flex rounded-xl bg-white px-3.5 py-2.5 shadow-xl shadow-black/15"
            >
              <BrandLogo className="h-auto w-40" />
            </Link>
            <p className="text-white/70 text-sm max-w-sm leading-relaxed">
              {COMPANY.businessDescription}
            </p>
            <NewsletterForm />
            <div className="space-y-2 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">{COMPANY.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-accent" />
                <a href={COMPANY.website} className="hover:text-white transition-colors">{COMPANY.website.replace('https://', '')}</a>
              </div>
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-heading font-semibold text-sm mb-4 text-white">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    link.path.startsWith('mailto:') ? (
                      <a href={link.path} className="text-sm text-white/65 hover:text-accent transition-colors duration-300">{link.label}</a>
                    ) : (
                      <Link to={link.path} className="text-sm text-white/65 hover:text-accent transition-colors duration-300">{link.label}</Link>
                    )
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
          <p className="text-xs text-white/60">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
