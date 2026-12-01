import { useEffect } from 'react';
import { Phone } from 'lucide-react';
import { business } from '../data/business';
import { PROPOSAL_TURNAROUND } from '../data/ctaPosts';
import { ContactForm } from './ContactForm';

interface Props {
  /** Lead source sent with the form, e.g. "home-form" or "service-hoa-management". */
  source: string;
  heading?: string;
  eyebrow?: string;
  tone?: 'ivory' | 'white';
}

/**
 * The three-step proposal form (same fields, same Web3Forms endpoint as
 * /contact), embedded on money pages. The form is rendered in the page HTML
 * so a #proposal-form jump lands on the fields, including with no JavaScript.
 * Copy here reuses the site's existing price and turnaround wording.
 */
export default function LeadFormSection({ source, heading = 'Request a flat-fee proposal', eyebrow, tone = 'ivory' }: Props) {
  // Native hash links scroll on their own. This covers landing on /pricing#proposal-form
  // after the client app hydrates, when the browser may not repeat the jump.
  useEffect(() => {
    if (window.location.hash !== '#proposal-form') return;
    document.getElementById('proposal-form')?.scrollIntoView();
  }, []);
  return (
    <section id="proposal-form" aria-labelledby="lead-form-heading" className={`scroll-mt-24 border-t border-slate-200 py-12 lg:py-14 ${tone === 'white' ? 'bg-white' : 'bg-ivory-100'}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid gap-10 lg:grid-cols-12 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          {eyebrow && <p className="eyebrow text-gold-600 mb-4">{eyebrow}</p>}
          <h2 id="lead-form-heading" className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-4 text-balance">
            {heading}
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            {`Tell us about your building and we send a written proposal${PROPOSAL_TURNAROUND ? ` ${PROPOSAL_TURNAROUND}` : ''}. Pricing starts at $${business.priceFrom} per unit per month, ${business.priceTerms}.`}
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">Three short steps. No obligation.</p>
          <a href={business.phoneHref} data-track-location={`${source}-phone`} className="inline-flex items-center gap-2 font-semibold text-ink underline decoration-gold-500 underline-offset-4 hover:text-gold-600">
            <Phone className="h-4 w-4" aria-hidden /> Or call {business.phoneDisplay}
          </a>
        </div>
        <div className="lg:col-span-8 rounded-[var(--radius-lg)] bg-white p-6 sm:p-8 shadow-card min-h-[640px]">
          <ContactForm source={source} embedded />
        </div>
      </div>
    </section>
  );
}
