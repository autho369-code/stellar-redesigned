import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { business } from '../data/business';
import { PROPOSAL_TURNAROUND } from '../data/ctaPosts';

type FormComponent = ComponentType<{ source?: string; embedded?: boolean }>;

interface Props {
  /** Lead source sent with the form, e.g. "home-form" or "service-hoa-management". */
  source: string;
  heading?: string;
  eyebrow?: string;
  tone?: 'ivory' | 'white';
}

/**
 * The three-step proposal form (same fields, same Web3Forms endpoint as
 * /contact), embedded on money pages. The form code loads only when the
 * section nears the viewport, so it adds nothing to the first paint.
 * Copy here reuses the site's existing price and turnaround wording.
 */
export default function LeadFormSection({ source, heading = 'Request a flat-fee proposal', eyebrow, tone = 'ivory' }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [Form, setForm] = useState<FormComponent | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      import('./ContactForm').then((m) => {
        if (!cancelled) setForm(() => m.ContactForm as FormComponent);
      });
    };
    // Also load once the page is idle, so the form is ready before anyone scrolls to it.
    const idle = window.setTimeout(load, 2500);
    if (!('IntersectionObserver' in window)) {
      load();
      return () => { cancelled = true; window.clearTimeout(idle); };
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        load();
      }
    }, { rootMargin: '600px 0px' });
    io.observe(node);
    return () => { cancelled = true; window.clearTimeout(idle); io.disconnect(); };
  }, []);

  return (
    <section ref={ref} id="proposal-form" aria-labelledby="lead-form-heading" className={`scroll-mt-24 border-t border-slate-200 py-12 lg:py-14 ${tone === 'white' ? 'bg-white' : 'bg-ivory-100'}`}>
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
          {Form ? (
            <Form source={source} embedded />
          ) : (
            <div className="flex h-full min-h-[580px] flex-col items-start justify-center gap-4">
              <p className="text-slate-600">Loading the proposal form…</p>
              <Link
                to={`/contact?source=${encodeURIComponent(source)}`}
                data-proposal-cta="form-fallback"
                className="inline-flex items-center gap-2 font-semibold text-ink underline underline-offset-4"
              >
                Open the proposal form <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
