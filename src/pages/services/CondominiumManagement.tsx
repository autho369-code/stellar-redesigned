import ReviewSection from '../../components/ReviewSection';
import KenmoreCard from '../../components/KenmoreCard';
import TrustBar from '../../components/TrustBar';
import { business } from '../../data/business';
import { brand } from '../../brand/brand.config';
import HeroOffer from '../../components/HeroOffer';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/seo/SEOHead';
import { CTASection } from '../../components/ui/CTASection';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ClusterGuides } from '../../components/seo/ClusterGuides';
import { ServiceAreasStrip } from '../../components/seo/ServiceAreasStrip';
import { ServiceSchema } from '../../components/seo/ServiceSchema';
import { ServiceFAQ } from '../../components/seo/ServiceFAQ';
import { condominiumManagementFaqs } from '../../data/service-faqs';
import LeadFormSection from '../../components/LeadFormSection';
import ServiceAreaLinks from '../../components/ServiceAreaLinks';

const deliverables = [
  {
    title: 'The monthly report package',
    desc: 'Balance sheet, income statement against budget, delinquency and collection status, reserve balances, paid-invoice copies, and a manager’s narrative — delivered on schedule every month, formatted for a board meeting, not an accountant’s drawer.',
  },
  {
    title: 'The annual budget, drafted for decision',
    desc: 'A line-item draft with prior-year actuals, vendor contract renewals flagged, reserve contribution scenarios, and the assessment impact of each option — so the board votes on choices, not on a spreadsheet.',
  },
  {
    title: 'Meeting packets and minutes',
    desc: 'Agendas and supporting materials before every board meeting, notices that satisfy Illinois Condominium Property Act requirements, and minutes your association attorney would be content to see subpoenaed.',
  },
  {
    title: 'Section 22.1 disclosures and closing documents',
    desc: 'Prompt, accurate resale disclosure packets and paid-assessment letters, so unit sales in your building close on time and owners are not chasing paperwork.',
  },
  {
    title: 'Violation and work-order logs',
    desc: 'Every complaint, violation notice, and maintenance request tracked from intake to resolution, visible to the board in real time through the portal.',
  },
  {
    title: 'A capital plan that looks past this fiscal year',
    desc: 'Reserve-study coordination, multi-year capital calendars for façade, roof, and mechanical work, and competitive bids assembled before deadlines force premium pricing.',
  },
];

export default function CondominiumManagement() {
  const features = [
    { title: 'Illinois Condo Act Procedures', description: 'Operational support informed by the Illinois Condominium Property Act (765 ILCS 605), with association counsel consulted for legal advice.' },
    { title: 'Board Governance Support', description: 'Meeting coordination, agenda preparation, quorum tracking, and parliamentary procedure guidance for effective board operations.' },
    { title: 'Financial Oversight', description: 'Comprehensive budgeting, reserve fund management, assessment collection, and transparent monthly financial reporting.' },
    { title: 'Vendor Management', description: 'Vetted contractor relationships, competitive bidding, contract negotiation, and quality oversight for all building services.' },
    { title: 'Owner Communications', description: 'Dedicated online portal, regular newsletters, emergency notifications, and responsive customer service for all unit owners.' },
    { title: 'Document Management', description: 'Digital record-keeping, governing document maintenance, disclosure packet preparation, and secure document archiving.' },
  ];

  const highlights = [
    'Dedicated property manager for every community',
    'Illinois Condominium Property Act expertise',
    'CAI and CAI Illinois Chapter member',
    '24/7 emergency response line',
    'Online owner portal with financial transparency',
    'Competitive vendor pricing through bulk contracts',
    '96% client retention rate since 2007',
    'Board member training and orientation programs',
  ];

  const related = [
    { title: 'High-Rise Condominium Management', href: '/services/high-rise-condominium-management', description: 'Building systems, staffing, capital planning, and 24/7 response for complex Chicago high-rises.' },
    { title: 'Small Condo Association Management', href: '/services/small-condo-association-management', description: 'Professional structure and board continuity for boutique and self-managed associations.' },
    { title: 'Financial Management', href: '/services/financial-management', description: 'Budgeting, reserves, and transparent financial reporting for your association.' },
    { title: 'Maintenance Coordination', href: '/services/maintenance-coordination', description: 'Preventive maintenance programs and 24/7 emergency response for your building.' },
    { title: 'Board Support & Governance', href: '/services/board-support', description: 'Meeting coordination, governance guidance, and strategic planning for your board.' },
  ];

  return (
    <>
      <SEOHead
        title="Condominium Association Management | From $30/Unit | Stellar"
        description="Illinois condo association management (765 ILCS 605) across 55+ Chicago neighborhoods and the North Shore. Section 22.1 disclosures, monthly financials, from $30/unit."
        canonical="https://www.stellarpropertygroup.com/services/condominium-management"
      />
      <ServiceSchema name="Condominium Association Management" description="Full-service condominium association management with financial reporting, maintenance coordination, governance support, and 24/7 response." canonical="https://www.stellarpropertygroup.com/services/condominium-management" serviceType="Condominium Association Management" />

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
                The Practice · 01 · Property Management
              </p>
              <h1 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.04] text-balance">
                Illinois Condominium Association <em className="font-medium text-gold-600">Management</em>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                {`Stellar provides full-service condo management in Chicago: a dedicated manager, monthly board-ready financials, 24/7 emergency response and a flat fee starting at $${business.priceFrom} per unit per month, ${business.priceTerms}.`}
              </p>
              <p className="mt-4 text-lg text-slate-600 font-light leading-relaxed">
                <strong className="font-semibold text-ink">Quick answer:</strong> Chicago condo boards should compare Illinois licenses under 225 ILCS 427/15 and 225 ILCS 427/50, the assigned manager, the service model, and total annual cost from the same written scope. To compare firms by price and services, send every firm the same written brief and ask for a total annual cost that includes every add-on, not only the headline rate. Stellar Property Management is an Illinois-licensed community association management firm. Starting at $30 per unit per month, everything included, with no extra fees.
              </p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <Link
              to="/contact?inquiry=quote&source=condominium-service"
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
                Full-Service Condo Management Built on Chicago <em className="font-medium text-gold-600">Expertise</em>
              </h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
                Managing a condominium association in Illinois requires deep knowledge of state-specific regulations, strong financial stewardship, and the ability to balance the needs of diverse unit owners. Since 2007, Stellar Property Management has provided Chicago-area condominiums with the professional management they need to protect property values, maintain common elements, and foster thriving residential communities.
              </p>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
                Stellar is a member of the Community Associations Institute (CAI) and the CAI Illinois Chapter, connecting our firm with community-association education, legislative updates, and professional resources. We currently serve 30+ associations and approximately 1,500 residences across Chicago and the North Shore, with a 96% client retention rate since 2007 that reflects our commitment to excellence.
              </p>
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                Whether your building has 10 units or 500, our approach is the same: proactive management that prevents problems before they arise, transparent communication that keeps owners informed, and financial planning that positions your association for long-term stability. We assign a dedicated property manager to each community so you always have a knowledgeable point of contact who understands your building inside and out.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  to="/blog/score-condo-hoa-management-proposals"
                  className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
                >
                  Compare management companies <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/blog/switch-condo-management-companies-chicago"
                  className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
                >
                  Plan a management transition <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h3 className="font-display text-2xl text-ink mb-6">Why Chicago Condos Choose Stellar</h3>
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


      {/* ── Boards comparing condo management companies in Chicago ── */}
      <section className="py-24 lg:py-32 bg-white border-t border-slate-200" aria-labelledby="condo-companies-chicago">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 id="condo-companies-chicago" className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-8">
              For boards comparing condo management companies in Chicago
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
              {`Stellar Property Management is an Illinois-licensed community association management firm (license ${business.licenseNumber}) that manages condominium associations, not rental apartments. We work with ${brand.stats.associationsDisplay} associations and about ${brand.stats.residencesDisplay} residences in Chicago and the North Shore. Pricing starts at $${business.priceFrom} per unit per month, ${business.priceTerms}.`}
            </p>
            <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
              The process is a board consultation, a property and document review, a written flat-fee proposal, and a managed 30–60 day transition. There is no long-term contract; boards may cancel with 60 days notice.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <Link
                to="/how-to-choose-condo-management-company-chicago"
                className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
              >
                How to choose a condo management company in Chicago <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
              >
                See pricing from $30 per unit <ArrowRight className="w-4 h-4" />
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
              Comprehensive Condominium Management <em className="font-medium text-gold-600">Services</em>
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed">
              Every aspect of your association operations, handled by experienced professionals who understand the unique challenges of Chicago condo living.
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

      {/* ── In depth ───────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
            <span className="accent-rule" />
            In Depth
          </p>
          <h2 className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-8">
            Illinois Condo Act <em className="font-medium text-gold-600">Compliance</em>
          </h2>
          <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
            Illinois condominium associations operate under a complex regulatory framework that includes the Condominium Property Act, the Common Interest Community Association Act, and the Not-for-Profit Corporation Act. Non-compliance can expose board members to personal liability and create costly legal disputes that drain your reserve funds.
          </p>
          <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
            Our management team stays current with every legislative change and court ruling that affects Illinois condominiums. We ensure your association governing documents, meeting procedures, financial practices, and enforcement policies align with current law. From proper notice requirements to assessment lien procedures, we handle the legal complexities so your board can focus on community-building.
          </p>
          <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
            We also coordinate with your association’s legal counsel on bylaw amendments, collections, and contract reviews across 55+ Chicago neighborhoods and the North Shore. Every condominium board receives a documented statutory workflow backed by our AppFolio portal:
          </p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table: Illinois Condominium Property Act operational scope">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-300 text-ink">
                  <th className="py-3 pr-4 font-medium w-44">Condo Requirement</th>
                  <th className="py-3 pr-4 font-medium w-40">Illinois Reference</th>
                  <th className="py-3 font-medium">How Stellar executes it</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">Open board meetings &amp; notices</th>
                  <td className="py-4 pr-4 text-slate-700">765 ILCS 605/18</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">48-hour minimum owner notices, structured agendas, board packets in advance, and clear meeting minutes.</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">Records &amp; custodial accounts</th>
                  <td className="py-4 pr-4 text-slate-700">765 ILCS 605/19 · 225 ILCS 427/55</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Segregated association bank accounts, monthly reconciliations under 68 Ill. Adm. Code 1445.130, and organized digital archives in AppFolio.</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">Resale disclosures &amp; closings</th>
                  <td className="py-4 pr-4 text-slate-700">765 ILCS 605/22.1</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Timely Section 22.1 disclosure packets, paid-assessment letters, and lender questionnaires so unit sales close on time.</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink">Reserves &amp; building maintenance</th>
                  <td className="py-4 pr-4 text-slate-700">765 ILCS 605/9(c)</td>
                  <td className="py-4 font-light leading-relaxed text-slate-600">Reserve-study coordination, multi-year roof/masonry/mechanical calendars, competitive vendor bids, and 24/7 local emergency response.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <Link to="/how-to-switch-condo-management-companies-illinois" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 transition-colors">
              How to switch condo management companies in Illinois <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services/hoa-management" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 transition-colors">
              HOA &amp; common interest management (765 ILCS 160) <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/property-management-chicago" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 transition-colors">
              Chicago condo &amp; HOA management overview <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Deliverables — what the board receives ─────────────── */}
      <section className="py-24 lg:py-32 bg-ink text-paper relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gold-500/[0.06] rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-16">
            <p className="eyebrow text-gold-300 mb-6 flex items-center gap-4">
              <span className="accent-rule" />
              Deliverables
            </p>
            <h2 className="font-display font-light text-3xl lg:text-4xl leading-[1.1] mb-6">
              What your board receives, <em className="font-medium text-gold-300">every month.</em>
            </h2>
            <p className="text-lg text-paper/55 font-light leading-relaxed">
              &ldquo;Full service&rdquo; means little until you see the paper it
              produces. This is the standing output of a Stellar-managed
              condominium — ask any firm you interview to show you the same.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-paper/10 border border-paper/10">
            {deliverables.map(({ title, desc }, i) => (
              <div key={title} className="bg-ink p-9 lg:p-10">
                <span className="font-display font-light text-3xl text-gold-300 block mb-6 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl mb-4">{title}</h3>
                <p className="text-sm text-paper/60 font-light leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-3">
            <Link to="/services/financial-management" className="inline-flex items-center gap-2 text-sm text-gold-300 hover:text-gold-200 transition-colors">
              The financial management practice <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/blog/reasonable-reserves-illinois-condo-law" className="inline-flex items-center gap-2 text-sm text-gold-300 hover:text-gold-200 transition-colors">
              Why reserves fall behind — and how to fix it <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services/small-condo-association-management" className="inline-flex items-center gap-2 text-sm text-gold-300 hover:text-gold-200 transition-colors">
              Small condo associations <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services/high-rise-condominium-management" className="inline-flex items-center gap-2 text-sm text-gold-300 hover:text-gold-200 transition-colors">
              High-rise management <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pricing" className="inline-flex items-center gap-2 text-sm text-gold-300 hover:text-gold-200 transition-colors">
              Pricing from $30 per unit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/property-management-chicago" className="inline-flex items-center gap-2 text-sm text-gold-300 hover:text-gold-200 transition-colors">
              Chicago condo &amp; HOA management <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>


      <section className="py-12 bg-paper border-t border-slate-200" aria-label="Client result">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <KenmoreCard />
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

      <ServiceFAQ items={condominiumManagementFaqs} title="What Chicago condominium boards need to know." />
      <ClusterGuides cluster="management" />
      <ServiceAreasStrip service="condominium-management" />
      <ReviewSection placement="service-condominium-management" />
      <ServiceAreaLinks variant="condo" />
      <LeadFormSection source="service-condominium-management" />
      <CTASection />
    </>
  );
}
