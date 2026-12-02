import { business } from '../data/business';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building, Mail, MessageSquare, Phone, Send, User } from 'lucide-react';
import {
  analyticsLandingPage,
  analyticsReferrer,
  captureFirstTouch,
  type FirstTouch,
} from '../lib/attribution';
import { submitLeadToOps } from '../lib/leads';
import { resolveLeadSource } from '../lib/leadSource';
import { trackEvent } from '../lib/track';
import { newSubmissionId, web3FormsAccepted } from '../lib/web3formsResult';

type InquiryType = 'quote' | 'general';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  inquiry_type: InquiryType;
  property_address: string;
  number_of_units: string;
  property_type: string;
  board_role: string;
  contract_timing: string;
  primary_concern: string;
  preferred_contact: string;
  preferred_time: string;
  reason: string;
  how_heard: string;
  message: string;
}

const emptyForm = (inquiryType: InquiryType): FormData => ({
  name: '',
  email: '',
  phone: '',
  company: '',
  inquiry_type: inquiryType,
  property_address: '',
  number_of_units: '',
  property_type: '',
  board_role: '',
  contract_timing: '',
  primary_concern: '',
  preferred_contact: 'email',
  preferred_time: '',
  reason: '',
    how_heard: '',
  message: '',
});

const inputClass = 'w-full border border-slate-300 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold-500 focus:ring-1 focus:ring-gold-500';
const labelClass = 'mb-2 flex items-center text-xs font-semibold uppercase tracking-wide text-slate-600';

const STEPS = ['Your association', 'Timing and priorities', 'You'] as const;
const DRAFT_KEY = 'stellar-contact-draft';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** ?type= values from the homepage hero card -> the "Property type" options below. */
const ESTIMATOR_TYPES: Record<string, string> = {
  condo: 'Condominium association',
  hoa: 'Homeowners association',
  townhome: 'Townhome association',
};

interface ContactFormProps {
  /** Fixed lead source for a form embedded outside /contact (e.g. "home-form"). */
  source?: string;
  /** Embedded on another page: no page-style heading, no inquiry toggle, no portal footer. */
  embedded?: boolean;
}

export function ContactForm({ source, embedded = false }: ContactFormProps = {}) {
  const [searchParams] = useSearchParams();
  const requestedInquiry = searchParams.get('inquiry');
  const initialInquiry: InquiryType = requestedInquiry === 'general' ? 'general' : 'quote';
  const navigate = useNavigate();
  const sourceParam = source ?? searchParams.get('source');
  // Lead source: the ?source= value set by a CTA, else the internal page the
  // visitor came from, else "direct". Resolved after mount so the prerendered
  // markup and the first client render match.
  const [leadSource, setLeadSource] = useState('direct');
  useEffect(() => {
    setLeadSource(resolveLeadSource(sourceParam));
  }, [sourceParam]);
  // The homepage hero card sends ?units= and ?type=; fill those two fields in.
  // Applied after mount so the prerendered markup and the first render match.
  const [formData, setFormData] = useState<FormData>(() => emptyForm(initialInquiry));
  const unitsParam = searchParams.get('units');
  const typeParam = searchParams.get('type');
  useEffect(() => {
    const units = Number(unitsParam);
    const propertyType = ESTIMATOR_TYPES[typeParam ?? ''];
    if (!(Number.isInteger(units) && units >= 1 && units <= 5000) && !propertyType) return;
    setFormData((current) => ({
      ...current,
      number_of_units: Number.isInteger(units) && units >= 1 && units <= 5000 && !current.number_of_units ? String(units) : current.number_of_units,
      property_type: propertyType && !current.property_type ? propertyType : current.property_type,
    }));
  }, [unitsParam, typeParam]);
  // The board path is three short steps. Every field stays in the page (the
  // other steps are only hidden), so nothing typed is lost going back.
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message', string>>>({});
  const [honeypot, setHoneypot] = useState('');
  const stepHeading = useRef<HTMLHeadingElement>(null);
  // Keep a draft for this browser tab only, so a reload does not wipe the form.
  const [draftRead, setDraftRead] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null') as { data?: Partial<FormData>; step?: number } | null;
      if (saved?.data) {
        setFormData((current) => {
          const next = { ...current };
          for (const key of Object.keys(current) as (keyof FormData)[]) {
            const value = saved.data![key];
            if (key !== 'inquiry_type' && typeof value === 'string' && value && (!current[key] || key === 'preferred_contact')) (next[key] as string) = value;
          }
          return next;
        });
        if (typeof saved.step === 'number' && saved.step >= 0 && saved.step < STEPS.length) setStep(saved.step);
      }
    } catch {
      // Storage is blocked or the draft is unreadable: start with an empty form.
    }
    setDraftRead(true);
  }, []);
  useEffect(() => {
    if (!draftRead) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ data: formData, step }));
    } catch {
      // Storage is blocked: the form still works, it just is not kept on reload.
    }
  }, [draftRead, formData, step]);
  const goToStep = (next: number) => {
    setStep(next);
    setSubmitStatus('idle');
    requestAnimationFrame(() => stepHeading.current?.focus());
  };
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'error'>('idle');
  const inFlight = useRef(false);
  const acceptedSubmission = useRef<string | null>(null);
  const [attribution, setAttribution] = useState<FirstTouch | null>(null);
  useEffect(() => {
    setAttribution(captureFirstTouch());
  }, []);
  const isBoardInquiry = formData.inquiry_type === 'quote';

  const setInquiryType = (inquiryType: InquiryType) => {
    setFormData((current) => ({ ...current, inquiry_type: inquiryType }));
    setSubmitStatus('idle');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    // A second click while the request is open, or after this attempt was
    // already accepted, must not send another lead or another conversion.
    if (inFlight.current || acceptedSubmission.current) return;
    // Name and email stay visible, so a submit from any step can be sent.
    // Next and Back are type="button" and only change the step.
    const found: typeof errors = {};
    if (!formData.name.trim()) found.name = 'Please enter your name.';
    if (!EMAIL_PATTERN.test(formData.email.trim())) found.email = 'Please enter a valid email address.';
    if (!isBoardInquiry && !formData.message.trim()) found.message = 'Please enter a message.';
    setErrors(found);
    const firstError = (['name', 'email', 'message'] as const).find((field) => found[field]);
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }
    // A filled hidden field means a bot. Send nothing and show the thanks page.
    // Do not record a conversion for that visit.
    if (honeypot) {
      navigate('/contact/thanks');
      return;
    }

    const submissionId = newSubmissionId();
    inFlight.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');
    const leadSource = resolveLeadSource(sourceParam);
    const touch = captureFirstTouch();
    setAttribution(touch);

    const leadSummary = isBoardInquiry
      ? [
          `Property: ${formData.property_address}`,
          `Type: ${formData.property_type}`,
          `Units: ${formData.number_of_units}`,
          `Board role: ${formData.board_role}`,
          `Contract timing: ${formData.contract_timing || 'Not provided'}`,
          `Primary concern: ${formData.primary_concern}`,
          `Preferred contact: ${formData.preferred_contact}`,
          `Preferred time: ${formData.preferred_time || 'Not provided'}`,
          `What is prompting the search: ${formData.reason || 'Not provided'}`,
          `How they found Stellar: ${formData.how_heard || 'Not provided'}`,
          `Phone: ${formData.phone || 'Not provided'}`,
          `Message: ${formData.message || 'No additional message'}`,
          `Source: ${leadSource}`,
          `Landing page: ${touch.landing_page || window.location.pathname}`,
          `Referrer: ${touch.referrer || 'Direct / unavailable'}`,
        ].join('\n')
      : `Phone: ${formData.phone || 'Not provided'}\nMessage: ${formData.message}`;

    try {
      const emailResponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          ...formData,
          subject: isBoardInquiry
            ? `Board Consultation — ${formData.company} [${leadSource}]`
            : `Website Inquiry — ${formData.name} [${leadSource}]`,
          lead_source: leadSource,
          submission_id: submissionId,
          landing_page: touch.landing_page,
          referrer: touch.referrer,
          utm_source: touch.utm_source,
          utm_medium: touch.utm_medium,
          utm_campaign: touch.utm_campaign,
          utm_term: touch.utm_term,
          utm_content: touch.utm_content,
          gclid: touch.gclid,
          gbraid: touch.gbraid,
          wbraid: touch.wbraid,
          fbclid: touch.fbclid,
          msclkid: touch.msclkid,
          from_name: formData.name,
          replyto: formData.email,
        }),
      });

      // Both are required. A 200 with success:false is a rejected lead.
      if (!(await web3FormsAccepted(emailResponse))) throw new Error('Form submission failed');
      if (acceptedSubmission.current) return;
      acceptedSubmission.current = submissionId;

      // The ops copy is sent only after Web3Forms has accepted this id once.
      await submitLeadToOps({
        name: formData.name,
        email: formData.email,
        building: formData.company || formData.property_address,
        source: `contact-${formData.inquiry_type}-${leadSource}`,
        transcript: leadSummary,
      });

      // One conversion for this accepted submission. No name, email, phone or message.
      trackEvent('Contact Form Submit', {
        source: leadSource,
        page: window.location.pathname,
        utm_source: touch.utm_source,
        utm_medium: touch.utm_medium,
        utm_campaign: touch.utm_campaign,
        utm_term: touch.utm_term,
        utm_content: touch.utm_content,
        landing_page: analyticsLandingPage(touch.landing_page),
        referrer: analyticsReferrer(touch.referrer),
        gclid: touch.gclid,
        gbraid: touch.gbraid,
        wbraid: touch.wbraid,
        fbclid: touch.fbclid,
        msclkid: touch.msclkid,
      });
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Nothing to clear.
      }
      // A page view of /contact/thanks is the lead signal on any Vercel plan.
      navigate('/contact/thanks');
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      inFlight.current = false;
      if (!acceptedSubmission.current) setIsSubmitting(false);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (event.target.name in errors) setErrors((current) => ({ ...current, [event.target.name]: undefined }));
  };
  const onStep = (index: number) => !isBoardInquiry || step === index;
  const isLastStep = !isBoardInquiry || step === STEPS.length - 1;
  const errorText = (field: 'name' | 'email' | 'message') =>
    errors[field] ? <p id={`${field}-error`} role="alert" className="mt-2 text-sm text-red-700">{errors[field]}</p> : null;

  return (
    <div className={embedded ? '' : 'border border-slate-200 bg-paper p-7 sm:p-9 lg:p-11'}>
      {!embedded && (<>
      <div className="mb-8">
        <p className="eyebrow mb-4 text-gold-600">Start here</p>
        <h2 className="font-display text-3xl font-light text-ink sm:text-4xl">
          {isBoardInquiry ? 'Request a board consultation.' : 'Send a general inquiry.'}
        </h2>
        <p className="mt-4 max-w-2xl font-light leading-relaxed text-slate-600">
          {isBoardInquiry
            ? 'Tell us about your association so we can review the property and prepare for a focused 20-minute conversation.'
            : 'Use this path for partnerships, vendors, employment, and other non-management questions.'}
        </p>
      </div>

      <div className="mb-9 grid grid-cols-2 gap-px border border-slate-200 bg-slate-200" aria-label="Choose inquiry type">
        <button
          type="button"
          onClick={() => setInquiryType('quote')}
          aria-pressed={isBoardInquiry}
          className={`px-4 py-4 text-sm font-medium transition-colors ${isBoardInquiry ? 'bg-ink text-paper' : 'bg-white text-slate-600 hover:text-ink'}`}
        >
          Board / Proposal
        </button>
        <button
          type="button"
          onClick={() => setInquiryType('general')}
          aria-pressed={!isBoardInquiry}
          className={`px-4 py-4 text-sm font-medium transition-colors ${!isBoardInquiry ? 'bg-ink text-paper' : 'bg-white text-slate-600 hover:text-ink'}`}
        >
          General Inquiry
        </button>
      </div>
      </>)}

      {submitStatus === 'error' && (
        <div role="alert" className="mb-7 border border-red-200 bg-red-50 p-5 text-red-900">
          <p className="font-semibold">The form could not be submitted.</p>
          <p className="mt-1 text-sm">Please call {business.phoneDotted} or email {business.email}.</p>
        </div>
      )}

      <form
        action="https://api.web3forms.com/submit"
        method="POST"
        onSubmit={handleSubmit}
        tabIndex={-1}
        className="space-y-7"
      >
        <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? ''} />
        <input type="hidden" name="redirect" value="https://www.stellarpropertygroup.com/contact/thanks" />
        <input type="hidden" name="inquiry_type" value={formData.inquiry_type} />
        <input type="hidden" name="lead_source" value={leadSource} />
        <input type="hidden" name="landing_page" value={attribution?.landing_page ?? ''} />
        <input type="hidden" name="referrer" value={attribution?.referrer ?? ''} />
        <input type="hidden" name="utm_source" value={attribution?.utm_source ?? ''} />
        <input type="hidden" name="utm_medium" value={attribution?.utm_medium ?? ''} />
        <input type="hidden" name="utm_campaign" value={attribution?.utm_campaign ?? ''} />
        <input type="hidden" name="utm_term" value={attribution?.utm_term ?? ''} />
        <input type="hidden" name="utm_content" value={attribution?.utm_content ?? ''} />
        <input type="hidden" name="gclid" value={attribution?.gclid ?? ''} />
        <input type="hidden" name="gbraid" value={attribution?.gbraid ?? ''} />
        <input type="hidden" name="wbraid" value={attribution?.wbraid ?? ''} />
        <input type="hidden" name="fbclid" value={attribution?.fbclid ?? ''} />
        <input type="hidden" name="msclkid" value={attribution?.msclkid ?? ''} />
        {/* Hidden from people; bots fill it in. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="botcheck">Leave this field empty</label>
          <input id="botcheck" name="botcheck" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
        </div>

        {isBoardInquiry && (
          <div data-form-steps>
            <ol className="grid grid-cols-3 gap-2" aria-label="Form progress">
              {STEPS.map((label, index) => (
                <li key={label} aria-current={step === index ? 'step' : undefined} className={`border-t-2 pt-3 text-xs font-semibold uppercase tracking-wide ${index <= step ? 'border-gold-500 text-ink' : 'border-slate-200 text-slate-500'}`}>
                  <span className="block text-[10px] font-normal tracking-luxe text-slate-600">Step {index + 1} of {STEPS.length}</span>
                  <span className="hidden sm:block mt-1">{label}</span>
                </li>
              ))}
            </ol>
            <h3 ref={stepHeading} tabIndex={-1} className="mt-7 scroll-mt-32 font-display text-xl text-ink outline-none">{STEPS[step]}</h3>
            <p className="mt-2 text-sm font-light text-slate-600">
              {step === 0 && 'Only your name and email are required.'}
              {step === 1 && 'Tell us where things stand. Every question on this step is optional.'}
              {step === 2 && 'Only your name and email are required.'}
            </p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}><User className="mr-2 h-4 w-4" />Full name *</label>
              <input id="name" name="name" type="text" required aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} autoComplete="name" value={formData.name} onChange={handleChange} className={inputClass} placeholder="Your name" />
              {errorText('name')}
            </div>
            <div>
              <label htmlFor="email" className={labelClass}><Mail className="mr-2 h-4 w-4" />Email *</label>
              <input type="email" id="email" name="email" required aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} autoComplete="email" value={formData.email} onChange={handleChange} className={inputClass} placeholder="you@example.com" />
              {errorText('email')}
            </div>
        </div>

        {isBoardInquiry && (
          <>
            <div className={onStep(0) ? 'grid gap-6 md:grid-cols-2' : 'hidden'}>
              <div>
                <label htmlFor="property_type" className={labelClass}>Property type</label>
                <select id="property_type" name="property_type" value={formData.property_type} onChange={handleChange} className={inputClass}>
                  <option value="">Select one</option>
                  <option>Condominium association</option>
                  <option>Homeowners association</option>
                  <option>Townhome association</option>
                  <option>High-rise condominium</option>
                  <option>Other community association</option>
                </select>
              </div>
              <div>
                <label htmlFor="number_of_units" className={labelClass}>Number of units</label>
                <input type="number" id="number_of_units" name="number_of_units" min="1" value={formData.number_of_units} onChange={handleChange} className={inputClass} placeholder="Approximate is fine" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="property_address" className={labelClass}>Property address</label>
                <input id="property_address" name="property_address" value={formData.property_address} onChange={handleChange} className={inputClass} placeholder="Street address, city and ZIP" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="reason" className={labelClass}>What is prompting the search?</label>
                <select id="reason" name="reason" value={formData.reason} onChange={handleChange} className={inputClass}>
                  <option value="">Select one — optional</option>
                  <option>Responsiveness — messages go unanswered</option>
                  <option>Follow-through — work does not get done</option>
                  <option>Financial reporting is late or unclear</option>
                  <option>Fees increased, or charges we did not expect</option>
                  <option>Our manager keeps changing</option>
                  <option>Our management company was acquired</option>
                  <option>Moving on from self-management</option>
                  <option>Developer turnover to owner control</option>
                  <option>Contract is up for renewal — reviewing options</option>
                  <option>A specific project or problem we need help with</option>
                  <option>Something else</option>
                </select>
              </div>
            </div>

            <div className={onStep(1) ? 'grid gap-6 md:grid-cols-2' : 'hidden'}>
              <div>
                <label htmlFor="contract_timing" className={labelClass}>Current contract timing</label>
                <select id="contract_timing" name="contract_timing" value={formData.contract_timing} onChange={handleChange} className={inputClass}>
                  <option value="">Not sure / prefer to discuss</option>
                  <option>Within 30 days</option>
                  <option>1–3 months</option>
                  <option>3–6 months</option>
                  <option>6–12 months</option>
                  <option>More than 12 months</option>
                  <option>Currently self-managed</option>
                </select>
              </div>
              <div>
                <label htmlFor="primary_concern" className={labelClass}>Primary concern</label>
                <select id="primary_concern" name="primary_concern" value={formData.primary_concern} onChange={handleChange} className={inputClass}>
                  <option value="">Select one</option>
                  <option>Financial reporting or budgeting</option>
                  <option>Manager responsiveness</option>
                  <option>Maintenance and vendors</option>
                  <option>Capital project planning</option>
                  <option>Board governance or compliance</option>
                  <option>Transition from current manager</option>
                  <option>General management proposal</option>
                </select>
              </div>
            </div>
          </>
        )}

        <div className={onStep(2) ? undefined : 'hidden'}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="phone" className={labelClass}><Phone className="mr-2 h-4 w-4" />Phone</label>
              <input type="tel" id="phone" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="(773) 555-0123" />
            </div>
            <div>
              <label htmlFor="company" className={labelClass}><Building className="mr-2 h-4 w-4" />{isBoardInquiry ? 'Association name' : 'Organization'}</label>
              <input id="company" name="company" value={formData.company} onChange={handleChange} className={inputClass} placeholder={isBoardInquiry ? 'Optional — you can leave this blank' : 'Optional'} />
            </div>
            {isBoardInquiry && (
              <>
                <div>
                  <label htmlFor="board_role" className={labelClass}>Your role</label>
                  <select id="board_role" name="board_role" value={formData.board_role} onChange={handleChange} className={inputClass}>
                    <option value="">Select one</option>
                    <option>Board president</option>
                    <option>Board officer or director</option>
                    <option>Committee member</option>
                    <option>Unit owner</option>
                    <option>Developer or authorized representative</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="preferred_contact" className={labelClass}>Preferred contact</label>
                  <select id="preferred_contact" name="preferred_contact" value={formData.preferred_contact} onChange={handleChange} className={inputClass}>
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="preferred_time" className={labelClass}>Best day or time to reach you</label>
                  <input id="preferred_time" name="preferred_time" value={formData.preferred_time} onChange={handleChange} className={inputClass} placeholder="Example: Tuesday after 3 PM" />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="how_heard" className={labelClass}>How did you find Stellar?</label>
                  <select id="how_heard" name="how_heard" value={formData.how_heard} onChange={handleChange} className={inputClass}>
                    <option value="">Select one — optional</option>
                    <option>Google or other search</option>
                    <option>ChatGPT, Claude, Perplexity or another AI assistant</option>
                    <option>Referral from another board</option>
                    <option>Referral from our attorney</option>
                    <option>Referral from a vendor or contractor</option>
                    <option>CAI or CAI Illinois</option>
                    <option>We read one of your board guides</option>
                    <option>Someone at Stellar</option>
                    <option>Other</option>
                  </select>
                </div>
              </>
            )}
          </div>
        </div>

        <div className={isBoardInquiry && step !== 1 ? 'hidden' : undefined}>
          <label htmlFor="message" className={labelClass}><MessageSquare className="mr-2 h-4 w-4" />{isBoardInquiry ? 'Anything else we should know?' : 'Message *'}</label>
          <textarea id="message" name="message" required={!isBoardInquiry} aria-required={!isBoardInquiry} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} value={formData.message} onChange={handleChange} rows={isBoardInquiry ? 4 : 6} className={`${inputClass} resize-none`} placeholder={isBoardInquiry ? 'Optional context about your board, building, or current management concerns' : 'How can we help?'} />
          {errorText('message')}
        </div>

        {isBoardInquiry && embedded && (
          <details className="border border-slate-200 bg-ivory-50 px-5 py-3">
            <summary className="cursor-pointer text-[11px] uppercase tracking-luxe text-slate-600">Confidential: we will not contact your current manager</summary>
            <div className="pt-2">
            <p className="text-sm font-light leading-relaxed text-slate-600">
              Most boards contact us while still under contract with their
              current manager. That is the normal case, not an awkward one. We
              will not contact your existing management company, your board, or
              anyone at your association. Only the name and email fields are
              required — leave the rest blank if you would rather not identify
              the building yet.
            </p>
            </div>
          </details>
        )}
        {isBoardInquiry && !embedded && (
          <div className="border border-slate-200 bg-ivory-50 p-5">
            <p className="mb-2 text-[10px] uppercase tracking-luxe text-slate-600">Confidential</p>
            <p className="text-sm font-light leading-relaxed text-slate-600">
              Most boards contact us while still under contract with their
              current manager. That is the normal case, not an awkward one. We
              will not contact your existing management company, your board, or
              anyone at your association. Only the name and email fields are
              required — leave the rest blank if you would rather not identify
              the building yet.
            </p>
          </div>
        )}

        <div className="flex gap-3">
          {isBoardInquiry && step > 0 && (
            <button type="button" onClick={() => goToStep(step - 1)} className="flex items-center justify-center gap-2 border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-ink transition-colors hover:border-gold-500">
              <ArrowLeft className="h-4 w-4" />Back
            </button>
          )}
          {/* Separate keys: React must not turn the Next button into the send
              button in the middle of a click, or the click would send the form. */}
          {!isLastStep && (
            <button key="next" type="button" data-step-next onClick={() => goToStep(step + 1)} className="flex flex-1 items-center justify-center gap-3 border border-slate-300 bg-white px-8 py-4 text-sm font-semibold text-ink transition-colors hover:border-gold-500">
              Next<ArrowRight className="h-5 w-5" />
            </button>
          )}
          <button key="send" type="submit" disabled={isSubmitting} className="flex flex-1 items-center justify-center gap-3 bg-gold-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-gold-700 disabled:cursor-not-allowed disabled:bg-slate-400">
            {isSubmitting ? (
              <><span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />Submitting…</>
            ) : (
              <><Send className="h-5 w-5" />{isBoardInquiry ? 'Request My Board Consultation' : 'Send Inquiry'}</>
            )}
          </button>
        </div>

        <p className="text-center text-xs leading-relaxed text-slate-600">
          By submitting, you agree that Stellar may contact you about this request. See our <Link to="/privacy-policy" className="text-gold-600 underline underline-offset-2 hover:text-gold-500">privacy policy</Link>.
        </p>
      </form>

      {embedded ? (
        <p className="mt-6 border-l-2 border-gold-500 pl-4 text-sm font-medium leading-relaxed text-ink">A licensed community association manager will respond within one business day.</p>
      ) : (
      <div className="mt-8 border-t border-slate-200 pt-7 text-sm text-slate-600">
        <p className="mb-6 border-l-2 border-gold-500 pl-4 font-medium leading-relaxed text-ink">A licensed community association manager will respond within one business day.</p>
        <p className="font-medium text-ink">Already live in a Stellar-managed community?</p>
        <p className="mt-2 font-light leading-relaxed">Payments, maintenance requests, documents, and account questions belong in the secure resident portal.</p>
        <a href="https://stellarpropertygrp.appfolio.com/connect/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-gold-600 hover:text-gold-500">
          Open AppFolio Portal <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      )}
    </div>
  );
}
