import ReviewSection from '../../components/ReviewSection';
import TrustBar from '../../components/TrustBar';
import HeroOffer from '../../components/HeroOffer';
import { business } from '../../data/business';
import { brand } from '../../brand/brand.config';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/seo/SEOHead';
import { CTASection } from '../../components/ui/CTASection';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ClusterGuides } from '../../components/seo/ClusterGuides';
import { ServiceAreasStrip } from '../../components/seo/ServiceAreasStrip';
import { ServiceSchema } from '../../components/seo/ServiceSchema';
import { ServiceFAQ } from '../../components/seo/ServiceFAQ';
import { hoaManagementFaqs } from '../../data/service-faqs';
import LeadFormSection from '../../components/LeadFormSection';
import ServiceAreaLinks from '../../components/ServiceAreaLinks';

const evaluationCriteria = [
  {
    criterion: 'Total annual cost, not the headline fee',
    detail:
      'Compare the full year: base management fee, per-item charges for mailings and violation letters, transition fees, and any percentage taken on capital projects. Stellar quotes one flat monthly fee — no percentage-of-budget pricing and no separate capital-project oversight fee.',
  },
  {
    criterion: 'Who actually manages your community',
    detail:
      'Ask how many communities your assigned manager carries and how often that assignment changes. Every Stellar community works with one dedicated manager who attends your meetings, walks your property, and answers a direct line.',
  },
  {
    criterion: 'Financial reporting you can audit',
    detail:
      'A board should see monthly statements with every invoice attached, not a quarterly summary. Ask each candidate firm for a sample report package and the date it typically arrives each month.',
  },
  {
    criterion: 'Enforcement with due process',
    detail:
      'Consistent, documented CC&R enforcement protects property values and protects the board from claims of selective treatment. Ask how violations are logged, noticed, escalated, and reported back to the board.',
  },
  {
    criterion: 'What happens after 5 PM',
    detail:
      'Storm damage, water intrusion, and access failures do not schedule themselves inside business hours. Confirm whether the emergency line is answered by the firm’s own local staff or routed to a national call center.',
  },
  {
    criterion: 'Exit terms before entry terms',
    detail:
      'Read the termination clause before signing: notice period, early-exit penalties, and who owns your records. A firm confident in its service does not need to lock boards in.',
  },
];

const transitionSteps = [
  {
    step: '01',
    title: 'Weeks 1–2 · Records & access',
    desc: 'We issue the records request to your outgoing firm, collect governing documents, contracts, owner ledgers, and keys, and stand up your association in our systems.',
  },
  {
    step: '02',
    title: 'Weeks 3–6 · Money & vendors',
    desc: 'Bank accounts transfer under board control, assessment collection is redirected, vendors are notified and re-papered, and owners receive a welcome letter with portal credentials.',
  },
  {
    step: '03',
    title: 'Weeks 7–12 · The new standard',
    desc: 'Your dedicated manager walks the property, builds the maintenance calendar, reviews the budget and reserves with the board, and delivers the first full monthly report package.',
  },
];

export default function HOAManagement() {
  const features = [
    { title: 'Community Engagement', description: 'Town halls, surveys, social events, and communication programs that bring neighbors together and build a strong sense of community.' },
    { title: 'CC&R Enforcement', description: 'Fair, consistent enforcement of covenants, conditions, and restrictions that protects property values while respecting homeowner rights.' },
    { title: 'Landscaping Coordination', description: 'Seasonal landscaping programs, snow removal management, and common area beautification that keeps your community looking its best.' },
    { title: 'Community Events', description: 'Planning and coordination of neighborhood events, holiday celebrations, and community gatherings that foster resident connections.' },
    { title: 'Architectural Review', description: 'Streamlined architectural review process for modifications, additions, and exterior changes that maintains community aesthetics.' },
    { title: 'Homeowner Communications', description: 'Multi-channel communication through newsletters, email, online portal, and community website to keep every homeowner informed.' },
  ];

  const highlights = [
    'Dedicated community manager for your HOA',
    'Proven CC&R enforcement that is fair and consistent',
    'Seasonal landscaping and common area programs',
    'Community event planning and coordination',
    'Streamlined architectural review process',
    'Online homeowner portal with real-time updates',
    'Annual community satisfaction surveys',
    'CAI and CAI Illinois Chapter membership',
  ];

  const related = [
    { title: 'Violation Management', href: '/services/violation-management', description: 'Fair, transparent enforcement of community rules with proper due process.' },
    { title: 'Maintenance Coordination', href: '/services/maintenance-coordination', description: 'Common area maintenance, landscaping oversight, and emergency response.' },
    { title: 'Board Support & Governance', href: '/services/board-support', description: 'Meeting coordination, strategic planning, and governance best practices.' },
  ];

  return (
    <>
      <SEOHead
        title="HOA Association Management Services | From $30/Unit | Stellar"
        description="Illinois HOA management (765 ILCS 160) across 55+ Chicago neighborhoods and the North Shore. Board governance, assessments, reserves, and flat fee from $30/unit."
        canonical="https://www.stellarpropertygroup.com/services/hoa-management"
      />
      <ServiceSchema name="HOA Association Management" description="Homeowners association management with governance, financial reporting, maintenance coordination, owner communication, and 24/7 response." canonical="https://www.stellarpropertygroup.com/services/hoa-management" serviceType="Homeowners Association Management" />

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative bg-paper overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgb(var(--color-ivory-200)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--color-ivory-200)) 1px, transparent 1px)',
            backgroundSize: '96px 96px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-36 lg:pt-44 pb-16 lg:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                The Practice · 02 · Property Management
              </p>
              <h1 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.04] text-balance">
                HOA &amp; Common Interest Community <em className="font-medium text-gold-600">Management</em>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                {`Stellar provides full-service HOA and townhome management in Chicago: a dedicated manager, monthly board-ready financials and a flat fee starting at $${business.priceFrom} per unit per month, ${business.priceTerms}.`}
              </p>
              <p className="mt-4 text-lg text-slate-600 font-light leading-relaxed">
                <strong className="font-semibold text-ink">Quick answer:</strong> Illinois-licensed HOA, condominium and townhome management firms serve Chicago boards. 225 ILCS 427/15 requires a current license to provide community association management services, unless exempt, and 225 ILCS 427/50 covers licensed firms. Chicago HOA boards should compare licenses, what the monthly fee includes, and the written contract terms. Stellar Property Management is an Illinois-licensed community association management firm serving condominium, HOA and townhome associations in Chicago and the suburbs. Starting at $30 per unit per month, everything included, with no extra fees.
              </p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <Link
              to="/contact?inquiry=quote&source=hoa-service"
              className="group inline-flex items-center gap-3 bg-ink text-paper hover:bg-navy-700 font-medium px-9 py-4 transition-colors duration-300 text-sm tracking-wide"
            >
              Request a Proposal
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/pricing" className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors">
              See pricing from $30 per unit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <HeroOffer />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-600">
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">Illinois Licensed</span>
              CAM Firm #291000211 · Individual CAM #261000524
            </div>
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">Portfolio &amp; Retention</span>
              30+ associations · ~1,500 doors · 96% retention
            </div>
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">AppFolio &amp; Flexible Terms</span>
              No long-term contracts — cancel with 60 days notice
            </div>
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">Chicago Office</span>
              5107 N Western Ave #1S, Chicago, IL 60625 · 773-728-0652
            </div>
          </div>
        </div>
      </section>
      <TrustBar />

      {/* ── Intro ──────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                The Approach
              </p>
              <h2 className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-8">
                Neighborly Management That Builds Real <em className="font-medium text-gold-600">Community</em>
              </h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
                Homeowners associations thrive when residents feel connected, informed, and proud of where they live. At Stellar Property Management, our HOA management goes beyond the administrative basics. We partner with your board to create vibrant, well-maintained neighborhoods where property values grow and neighbors become friends.
              </p>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
                Since 2007, we have managed single-family home communities, planned unit developments, and mixed-use neighborhoods throughout Chicago and the surrounding suburbs. Our approach combines proactive common area maintenance, transparent financial management, and thoughtful community programming that transforms a collection of homes into a true community.
              </p>
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                Every HOA we manage receives a dedicated community manager who attends board meetings, coordinates vendors, handles homeowner communications, and ensures your CC&Rs are enforced fairly and consistently. We bring institutional knowledge and professional resources while never losing sight of the personal relationships that make neighborhoods special.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h3 className="font-display text-2xl text-ink mb-6">The Stellar HOA Difference</h3>
              <ul className="border-t border-slate-200">
                {highlights.map((item, i) => (
                  <li key={item} className="py-4 border-b border-slate-200 flex items-baseline gap-5">
                    <span className="font-display font-light text-sm text-gold-600 select-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-slate-600 font-light leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* ── Chicago HOA management ── */}
      <section className="py-24 lg:py-32 bg-white border-t border-slate-200" aria-labelledby="chicago-hoa-management">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 id="chicago-hoa-management" className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-8">
              Chicago HOA management for association boards
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
              {`Chicago HOA management at Stellar Property Management covers homeowners associations and townhome communities, not rental apartments. The firm is Illinois-licensed (license ${business.licenseNumber}) and works with ${brand.stats.associationsDisplay} associations and about ${brand.stats.residencesDisplay} residences in Chicago and the North Shore. Pricing starts at $${business.priceFrom} per unit per month, ${business.priceTerms}.`}
            </p>
            <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
              Boards get a dedicated manager, monthly board-ready financials, common-area vendor coordination, and 24/7 emergency response. The process is a board consultation, a property and document review, a written flat-fee proposal, and a managed 30–60 day transition, with cancellation on 60 days notice.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
              >
                See pricing from $30 per unit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services/townhome-management"
                className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
              >
                Townhome association management <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Scope of service — hairline grid ───────────────────── */}
      <section className="py-24 lg:py-32 bg-ivory-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-16">
            <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
              <span className="accent-rule" />
              Scope of Service
            </p>
            <h2 className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-6">
              Complete HOA Management <em className="font-medium text-gold-600">Solutions</em>
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed">
              From day-to-day operations to long-term strategic planning, we handle every aspect of homeowners association management with professionalism and care.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
            {features.map(({ title, description }, i) => (
              <div key={title} className="bg-white p-9 lg:p-10">
                <span className="font-display font-light text-3xl text-gold-600 block mb-6 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl text-ink mb-4">{title}</h3>
                <p className="text-sm text-slate-600 font-light leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── In depth: Illinois CICAA (765 ILCS 160) Operations ──── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
            <span className="accent-rule" />
            Illinois CICAA Operations · 765 ILCS 160
          </p>
          <h2 className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-6">
            Structured Governance for Illinois <em className="font-medium text-gold-600">HOAs</em>
          </h2>
          <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
            Illinois homeowners associations and townhome communities governed under the Common Interest Community Association Act (765 ILCS 160) carry strict duties for open board meetings, assessment collection, reserve planning, and member records. Stellar delivers those operations across 55+ Chicago neighborhoods and the North Shore on one flat monthly fee starting at $30 per unit per month, everything included, with no extra fees.
          </p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table: Illinois HOA management scope under 765 ILCS 160">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-300 text-ink">
                  <th className="py-3 pr-4 font-medium w-48">HOA Function</th>
                  <th className="py-3 pr-4 font-medium w-44">Illinois Reference</th>
                  <th className="py-3 font-medium">What Stellar delivers every month</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">Board governance &amp; open meetings</th>
                  <td className="py-4 pr-4 text-slate-700">765 ILCS 160/1-40</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Meeting notices, pre-meeting board packets, owner-comment structure, and clear minutes for every board and annual meeting.</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">Dues, assessments &amp; custodial accounts</th>
                  <td className="py-4 pr-4 text-slate-700">225 ILCS 427/55 · 68 Ill. Adm. Code 1445.130</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Segregated association bank accounts in the HOA’s own name, monthly reconciliations, paid-invoice backups, and delinquency tracking.</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">CC&amp;R enforcement &amp; architectural review</th>
                  <td className="py-4 pr-4 text-slate-700">Declaration &amp; Bylaws</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Documented violation logs, due-process hearing notices, and architectural modification tracking so boards enforce rules evenly.</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">Vendor oversight &amp; reserve planning</th>
                  <td className="py-4 pr-4 text-slate-700">765 ILCS 160/1-45</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Competitive bids for landscaping, snow removal, roofs, and private roads, plus multi-year reserve calendars with no capital-project markup.</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">AppFolio owner &amp; board portal</th>
                  <td className="py-4 pr-4 text-slate-700">765 ILCS 160/1-30</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Online assessment payments, real-time work orders, governing documents, and board financial visibility 24/7.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <Link to="/how-to-switch-condo-management-companies-illinois" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 transition-colors">
              Illinois 60–90 day management switch guide <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services/condominium-management" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 transition-colors">
              Condominium management (765 ILCS 605) <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/property-management-chicago" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 transition-colors">
              Chicago association management overview <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Evaluating HOA management companies ────────────────── */}
      <section className="py-24 lg:py-32 bg-ivory-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-4">
              <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                The Board&rsquo;s Checklist
              </p>
              <h2 className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-8 text-balance">
                How to evaluate HOA management companies in <em className="font-medium text-gold-600">Chicago.</em>
              </h2>
              <p className="text-slate-600 font-light leading-relaxed mb-6">
                Most boards compare proposals on the monthly fee alone — and most
                regret it within a year. These are the six questions we would ask
                any firm, including us, before signing.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  to="/blog/score-condo-hoa-management-proposals"
                  className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
                >
                  Use the management-company scorecard <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/blog/switch-condo-management-companies-chicago"
                  className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
                >
                  Plan a management transition <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-8 border-t border-slate-200 self-start">
              {evaluationCriteria.map(({ criterion, detail }, i) => (
                <div key={criterion} className="py-7 border-b border-slate-200 grid sm:grid-cols-12 gap-3 sm:gap-8">
                  <span className="sm:col-span-1 font-display font-light text-2xl text-gold-600 select-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="sm:col-span-4 font-display text-xl text-ink">{criterion}</h3>
                  <p className="sm:col-span-7 text-sm text-slate-600 font-light leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Transition timeline ────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-16">
            <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
              <span className="accent-rule" />
              The Transition
            </p>
            <h2 className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-6">
              Switching HOA managers, without the <em className="font-medium text-gold-600">chaos.</em>
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed">
              Boards stay with underperforming firms because the handover feels
              risky. Here is exactly what the first ninety days look like when a
              community moves to Stellar — your board signs, and we carry the rest.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16 relative">
            <div className="hidden md:block absolute top-8 left-[17%] right-[17%] h-px bg-gold-300" aria-hidden />
            {transitionSteps.map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="w-16 h-16 rounded-full border border-gold-500 bg-white text-gold-600 font-display italic text-lg flex items-center justify-center mb-8 relative z-10">
                  {step}
                </div>
                <h3 className="font-display text-xl lg:text-2xl text-ink mb-4">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-3">
            <Link to="/services/townhome-management" className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors">
              Townhome community management <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pricing" className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors">
              Pricing from $30 per unit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/property-management-chicago" className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors">
              Chicago condo &amp; HOA management <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Related services — index rows ──────────────────────── */}
      <section className="py-24 lg:py-32 bg-ivory-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
            <span className="accent-rule" />
            The Practice
          </p>
          <h2 className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-12">
            Related <em className="font-medium text-gold-600">Services</em>
          </h2>
          <div className="border-t border-slate-200">
            {related.map(({ title, href, description }) => (
              <Link
                key={title}
                to={href}
                className="group grid sm:grid-cols-12 gap-3 sm:gap-8 items-baseline py-8 lg:py-10 border-b border-slate-200 transition-colors duration-300 hover:bg-ivory-50 lg:px-6 lg:-mx-6"
              >
                <h3 className="sm:col-span-4 font-display text-xl lg:text-2xl text-ink group-hover:text-navy-700 transition-colors duration-300">
                  {title}
                </h3>
                <p className="sm:col-span-7 text-slate-600 font-light leading-relaxed">{description}</p>
                <span className="sm:col-span-1 justify-self-start sm:justify-self-end self-center">
                  <ArrowUpRight
                    className="w-5 h-5 text-slate-400 group-hover:text-gold-600 transition-colors duration-300"
                    strokeWidth={1.25}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceFAQ items={hoaManagementFaqs} title="What HOA boards should ask a prospective manager." />
      <ClusterGuides cluster="governance" />
      <ServiceAreasStrip service="hoa-management" />
      <ReviewSection placement="service-h-o-a-management" />
      <ServiceAreaLinks variant="hoa" />
      <LeadFormSection source="service-hoa-management" />
      <CTASection />
    </>
  );
}
