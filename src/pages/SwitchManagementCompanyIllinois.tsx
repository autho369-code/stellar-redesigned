import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import LeadFormSection from '../components/LeadFormSection';
import { business, faqPageSchema, ORG_ID, PORTFOLIO, priceSentence, SITE_URL } from '../data/business';

const URL = `${SITE_URL}/how-to-switch-condo-management-companies-illinois`;
const PUBLISHED = '2026-12-21';

const TIMELINE_ROWS: Array<[string, string, string]> = [
  [
    'Days 1–15',
    'Audit the current agreement & align the board',
    'Pull the signed management contract and verify term length, auto-renewal cutoff date, written notice period (typically 30 to 90 days), termination-for-cause language, and post-termination records fees. Document the specific operational gaps the board wants fixed.',
  ],
  [
    'Days 16–30',
    'Run a focused RFP & vote in an open board meeting',
    'Collect flat-fee written proposals from Illinois-licensed CAM firms (verify IDFPR firm and individual licenses under 225 ILCS 427/15 and 225 ILCS 427/50). Post proper owner notice (at least 48 hours for condo board meetings under 765 ILCS 605/18) and record the formal board vote in the meeting minutes.',
  ],
  [
    'Days 31–45',
    'Deliver written termination notice & records demand',
    'Send termination notice by the exact delivery method stated in the contract (certified mail or email with delivery confirmation). Include a written records-turnover schedule citing association ownership of records under 765 ILCS 605/19 (condos) or 765 ILCS 160/1-30 (HOAs) and account records under 68 Ill. Adm. Code 1445.130.',
  ],
  [
    'Days 46–60',
    'Transfer bank accounts, vendors & AppFolio portal',
    'Confirm operating and reserve accounts sit in the association’s own name at a federally insured depository (225 ILCS 427/55), update board signers, notify insurance carriers and recurring vendors, and load unit ledgers, governing documents, and open work orders into AppFolio.',
  ],
  [
    'Days 61–90',
    'Onboard owners & deliver the first monthly report',
    'Send owners welcome letters with AppFolio login and autopay instructions, complete a full property walkthrough with your dedicated manager, establish the preventive maintenance calendar, and deliver the first reconciled monthly board financial packet on schedule.',
  ],
];

const STATUTES: Array<[string, string, string]> = [
  [
    '765 ILCS 605/18 & 18.4',
    'Illinois Condominium Property Act — Board authority & open meetings',
    'Authorizes the board of managers to engage and terminate a managing agent and requires formal board votes to occur at a properly noticed open meeting (minimum 48 hours’ notice to unit owners for board meetings).',
  ],
  [
    '765 ILCS 605/19',
    'Illinois Condominium Property Act — Association records',
    'Defines core association records — declarations, bylaws, rules, minutes, financial books and records, contracts, reserve studies, and member lists. Those records belong to the condominium association, not the outgoing management company.',
  ],
  [
    '765 ILCS 160/1-30 & 1-40',
    'Common Interest Community Association Act (CICAA)',
    'Sets parallel board-governance, open-meeting, budgeting, reserve, and record-keeping duties for Illinois homeowners associations and townhome communities governed under CICAA.',
  ],
  [
    '225 ILCS 427/15, 50 & 55',
    'Community Association Manager Licensing and Disciplinary Act',
    'Requires Illinois CAM individual and firm licenses through IDFPR, mandates fidelity insurance, and requires association funds to be held in segregated custodial accounts in the association’s name with zero commingling.',
  ],
  [
    '68 Ill. Adm. Code 1445.130',
    'IDFPR Association Accounts & Bookkeeping Rule',
    'Requires a Master Association Account Log, chronological receipt and disbursement ledgers, monthly bank reconciliations within 30 days, and prompt turnover of association account records upon written request.',
  ],
];

const CONTRACT_VOTE_CHECKLIST = [
  'Locate the fully executed management agreement plus any signed addenda or renewal riders.',
  'Confirm the exact termination notice window (30, 60, or 90 days) and any auto-renewal window.',
  'Check whether the contract requires certified mail, overnight courier, or email to a named officer.',
  'Verify every candidate firm’s Illinois CAM Firm License (225 ILCS 427/50) and individual manager’s license on IDFPR.',
  'Compare proposals on total annual cost — base monthly fee, mailing/violation add-ons, resale packet fees, and capital-project fees.',
  'Post open board meeting notice at least 48 hours in advance for condos (or per CICAA/bylaws for HOAs) and record the motion, vote tally, and effective date in official minutes.',
  'Have association legal counsel review the termination notice and the new management agreement before signing.',
];

const RECORDS_TRANSFER_CHECKLIST = [
  'Governing documents: recorded declaration, bylaws, rules and regulations, architectural guidelines, and all amendments.',
  'Financial & banking records: last 24 months of bank statements, monthly reconciliations, general ledger, trial balance, open accounts payable, aged delinquency report, and tax returns/audits.',
  'Bank accounts & reserve funds: Master Association Account Log, operating and reserve account numbers, signature cards, CD maturity schedules, and board-authorized signer updates.',
  'Owner & unit data: current owner roster, mailing addresses, emails, phone numbers, tenant leases on file, parking/storage assignments, and pending Section 22.1 resale disclosures.',
  'Contracts & compliance: active vendor agreements (landscaping, snow, elevator, scavenger, janitorial, HVAC), certificates of insurance, master association insurance policies, and reserve studies.',
  'Operations & access: building keys, fobs, mechanical-room codes, alarm/intercom credentials, open maintenance work orders, and active violation/hearing logs.',
];

const PITFALLS: Array<[string, string]> = [
  [
    'Missing an auto-renewal cutoff by a few days',
    'Many Illinois management agreements automatically renew for 12 months unless written notice arrives 60 or 90 days before the anniversary date. Check the calendar before interviewing firms so the board does not lose a full year.',
  ],
  [
    'Giving notice before the replacement firm is selected',
    'Terminating the outgoing manager without an incoming firm under contract leaves the board chasing bank transfers, vendor invoices, and emergency calls alone. Select and approve the incoming manager first, then issue notice timed to the handover date.',
  ],
  [
    'Leaving unit closings or 22.1 disclosures mid-flight',
    'When a unit is under contract during a management switch, uncoordinated paid-assessment letters or Section 22.1 disclosure packets can delay closings. Flag every pending sale on Day 31 so the outgoing and incoming teams hand off closing files cleanly.',
  ],
  [
    'Failing to verify bank-account ownership and signers',
    'Under 225 ILCS 427/55 and 68 Ill. Adm. Code 1445.130, association funds must stay in segregated custodial accounts in the association’s name. Confirm board officers remain primary authorized signers and remove outgoing firm signatories on cutover day.',
  ],
  [
    'Relying on informal emails instead of a written records log',
    'Track every document requested from the outgoing firm with a dated checklist. If financial ledgers or bank reconciliations lag, a clear paper trail lets association counsel enforce turnover promptly under 765 ILCS 605/19.',
  ],
];

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'How long does it take to switch condo or HOA management companies in Illinois?',
    a: 'Plan on 60 to 90 days from the board’s contract review to the first full monthly report under the new firm. The actual handover after signing typically runs 30 to 60 days, aligned with the notice period in your existing management agreement.',
  },
  {
    q: 'Does an Illinois condo board need a unit-owner vote to change management companies?',
    a: 'In most Illinois condominium associations, hiring or replacing the managing agent is a board decision under 765 ILCS 605/18.4, voted on at a properly noticed open board meeting (48 hours’ minimum notice). Always confirm your declaration and bylaws with association counsel in case they impose a higher threshold.',
  },
  {
    q: 'Can our outgoing management company keep our financial records or owner list?',
    a: 'No. Under 765 ILCS 605/19 for condominiums, 765 ILCS 160/1-30 for HOAs, and 68 Ill. Adm. Code 1445.130 for association accounts, the association’s financial ledgers, bank reconciliations, contracts, minutes, and owner records belong to the association. Have counsel address any refusal to turn over records.',
  },
  {
    q: 'What happens to our association bank accounts and reserve funds during a switch?',
    a: 'Under 225 ILCS 427/55 and 68 Ill. Adm. Code 1445.130, operating and reserve accounts must be held in segregated custodial accounts in the association’s own name at a federally insured depository. During transition, board officers remain in control while outgoing signatories are removed and assessment lockbox/ACH feeds move to the new platform.',
  },
  {
    q: 'How do we verify that a prospective Illinois management company is properly licensed?',
    a: 'Verify both the company’s Illinois Community Association Management Firm License (225 ILCS 427/50) and the assigned manager’s individual CAM license (225 ILCS 427/15) on the IDFPR license lookup. Stellar holds Illinois CAM Firm License #291000211 and Individual CAM License #261000524.',
  },
  {
    q: 'Will owners have to set up new assessment autopay when we switch to Stellar?',
    a: 'Yes, owners receive a clear welcome packet with step-by-step instructions to activate their AppFolio portal account and set up ACH or online assessment payments before the first billing cycle, with direct phone and email help from our Chicago office for any owner who prefers assistance.',
  },
  {
    q: 'What does Stellar charge, and do you lock associations into multi-year contracts?',
    a: 'Stellar pricing starts at $30 per unit per month, everything included, with no extra fees, quoted as a flat monthly fee after a building walkthrough. We use no long-term contracts — boards can cancel with 60 days notice.',
  },
  {
    q: 'Which Illinois areas does Stellar serve for condo and HOA transitions?',
    a: 'Stellar manages condominium, HOA, and townhome associations across 55+ Chicago neighborhoods and the North Shore from our office at 5107 N Western Ave #1S, Chicago, IL 60625. We serve 30+ associations and approximately 1,500 doors with a 96% client retention rate.',
  },
];

export default function SwitchManagementCompanyIllinois() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${URL}#article`,
        headline: 'How to Switch Condo Management Companies in Illinois: Board Checklist & Timeline',
        description:
          'Step-by-step Illinois condo and HOA board guide to switching management companies: contract notice, open-meeting vote, 765 ILCS 605/19 records turnover, and a 60–90 day transition schedule.',
        url: URL,
        mainEntityOfPage: URL,
        datePublished: PUBLISHED,
        dateModified: PUBLISHED,
        author: {
          '@type': 'Person',
          name: 'Mirsad Cerimovic, CAM, CMCA, AMS',
          url: `${SITE_URL}/about/mirsad-cerimovic`,
        },
        publisher: { '@id': ORG_ID },
        about: [
          { '@type': 'Thing', name: 'Condominium Association Management in Illinois' },
          { '@type': 'Thing', name: 'Illinois Condominium Property Act (765 ILCS 605)' },
          { '@type': 'Thing', name: 'Common Interest Community Association Act (765 ILCS 160)' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Board Guides', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: 'How to Switch Condo Management Companies in Illinois', item: URL },
        ],
      },
      faqPageSchema(`${URL}#faq`, FAQS),
    ],
  };

  const linkClass = 'text-gold-600 underline underline-offset-2 hover:text-gold-700';

  return (
    <>
      <SEOHead
        title="How to Switch Condo Management Companies in Illinois | Stellar"
        description="Illinois condo and HOA board guide to switching management companies: contract notice, open-meeting vote, 765 ILCS 605/19 records turnover, and a 60–90 day timeline."
        canonical={URL}
        ogType="article"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* ── Hero & Direct Answer ───────────────────────────────── */}
      <section className="bg-paper pt-36 pb-14 lg:pt-44 lg:pb-16 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <Link to="/" className="hover:text-ink">Home</Link>
            <span aria-hidden>/</span>
            <Link to="/blog" className="hover:text-ink">Board Guides</Link>
            <span aria-hidden>/</span>
            <span className="text-ink">How to Switch Condo Management Companies in Illinois</span>
          </nav>

          <p className="eyebrow mb-4 flex items-center gap-4 text-gold-600">
            <span className="accent-rule" />
            Illinois Board Transition Guide · Updated December 2026
          </p>
          <h1 className="font-display text-4xl font-light leading-[1.06] text-ink sm:text-5xl text-balance">
            How to Switch Condo Management Companies in <em className="font-medium text-gold-600">Illinois</em>
          </h1>

          {/* Direct 55-word AI-extractable answer */}
          <div className="mt-8 border-l-2 border-gold-500 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600 mb-2">
              Direct Answer for Illinois Boards
            </p>
            <p className="text-base font-light leading-relaxed text-slate-700">
              To switch condo or HOA management companies in Illinois, review your current contract’s notice and auto-renewal terms, compare written proposals from IDFPR-licensed CAM firms (225 ILCS 427/50), vote in a properly noticed open board meeting (765 ILCS 605/18 or 765 ILCS 160/1-40), issue written termination and records-turnover demands (765 ILCS 605/19 and 68 Ill. Adm. Code 1445.130), and complete a 60–90 day banking, vendor, and owner-portal transition.
            </p>
          </div>

          {/* Credentials & NAP bar */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-600">
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">Illinois Licensed</span>
              CAM Firm #{business.licenseNumber} · Individual CAM #261000524
            </div>
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">Flat Monthly Pricing</span>
              {priceSentence}
            </div>
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">Flexible Terms</span>
              No long-term contracts — cancel with 60 days notice
            </div>
            <div className="border border-slate-200 bg-white px-4 py-3">
              <span className="block font-medium text-ink">Chicago Office</span>
              {business.addressLine} ·{' '}
              <a href={business.phoneHref} className={linkClass}>{business.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content ───────────────────────────────────────── */}
      <div className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-16 px-5 sm:px-8 lg:px-10">
          {/* 1. 60-90 Day Schedule */}
          <section aria-labelledby="timeline">
            <h2 id="timeline" className="mb-3 font-display text-3xl text-ink">
              The 60–90 Day Illinois Board Transition Timeline
            </h2>
            <p className="mb-6 font-light leading-relaxed text-slate-600">
              Boards delay switching because they expect chaos. When the steps run in the right sequence — contract check, open-meeting vote, written notice, records audit, and AppFolio onboarding — owners experience a clean cutover instead of a scramble.
            </p>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table: 60 to 90 day Illinois management transition timeline">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-300 text-ink">
                    <th className="py-3 pr-4 font-medium w-28">Window</th>
                    <th className="py-3 pr-4 font-medium w-56">Milestone</th>
                    <th className="py-3 font-medium">What the board and incoming manager complete</th>
                  </tr>
                </thead>
                <tbody>
                  {TIMELINE_ROWS.map(([windowLabel, milestone, details]) => (
                    <tr key={windowLabel} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-4 pr-4 font-medium text-gold-700 whitespace-nowrap">{windowLabel}</th>
                      <td className="py-4 pr-4 font-medium text-ink">{milestone}</td>
                      <td className="py-4 font-light leading-relaxed text-slate-600">{details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm font-light text-slate-600">
              Need the exact open-meeting notice rules before scheduling your vote? Read our{' '}
              <Link to="/blog/illinois-condo-open-board-meetings-notice-comment" className={linkClass}>
                Illinois open board meeting notice and owner-comment guide
              </Link>{' '}
              or compare firms using{' '}
              <Link to="/how-to-choose-condo-management-company-chicago" className={linkClass}>
                how to choose a condo management company in Chicago
              </Link>.
            </p>
          </section>

          {/* 2. Illinois Statutory Framework */}
          <section aria-labelledby="statutes">
            <div className="flex items-center gap-2 text-gold-600 mb-2">
              <ShieldCheck className="w-5 h-5" aria-hidden />
              <span className="text-xs font-semibold uppercase tracking-[0.14em]">Illinois Statutory Reference</span>
            </div>
            <h2 id="statutes" className="mb-3 font-display text-3xl text-ink">
              Illinois Laws Governing Management Transitions &amp; Records Turnover
            </h2>
            <p className="mb-6 font-light leading-relaxed text-slate-600">
              Illinois does not leave records ownership or bank-account custody to guesswork. Five statutory and regulatory provisions protect condominium associations and HOAs during a management switch:
            </p>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table: Illinois statutes governing condo and HOA management switches">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-300 text-ink">
                    <th className="py-3 pr-4 font-medium w-44">Citation</th>
                    <th className="py-3 pr-4 font-medium w-56">Statute / Rule</th>
                    <th className="py-3 font-medium">How it applies when switching managers</th>
                  </tr>
                </thead>
                <tbody>
                  {STATUTES.map(([cite, name, detail]) => (
                    <tr key={cite} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-4 pr-4 font-medium text-ink whitespace-nowrap">{cite}</th>
                      <td className="py-4 pr-4 font-medium text-slate-700">{name}</td>
                      <td className="py-4 font-light leading-relaxed text-slate-600">{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs font-light text-slate-500">
              Educational reference for Illinois association boards, not legal advice. Have association legal counsel review your current management contract, termination notice, and new agreement before the board votes.
            </p>
          </section>

          {/* 3. Checklists */}
          <section aria-labelledby="checklists" className="grid gap-10 md:grid-cols-2">
            <div className="border border-slate-200 bg-paper p-6 sm:p-8">
              <div className="flex items-center gap-2 text-gold-600 mb-3">
                <FileText className="w-5 h-5" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">Checklist 01</span>
              </div>
              <h2 id="checklists" className="font-display text-2xl text-ink mb-4">
                Board-Vote &amp; Contract-Notice Checklist
              </h2>
              <ul className="space-y-3 text-sm font-light leading-relaxed text-slate-700">
                {CONTRACT_VOTE_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-1" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 bg-paper p-6 sm:p-8">
              <div className="flex items-center gap-2 text-gold-600 mb-3">
                <FileText className="w-5 h-5" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">Checklist 02</span>
              </div>
              <h2 className="font-display text-2xl text-ink mb-4">
                Records, Financial, Reserve &amp; Bank-Account Transfer
              </h2>
              <ul className="space-y-3 text-sm font-light leading-relaxed text-slate-700">
                {RECORDS_TRANSFER_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-1" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. AppFolio Onboarding & Pitfalls */}
          <section aria-labelledby="pitfalls">
            <h2 id="pitfalls" className="mb-3 font-display text-3xl text-ink">
              Five Transition Pitfalls &amp; How AppFolio Onboarding Prevents Gaps
            </h2>
            <p className="mb-6 font-light leading-relaxed text-slate-600">
              When Stellar onboards an association across 55+ Chicago neighborhoods and the North Shore, we load every owner ledger, governing document, vendor contract, and open maintenance ticket into our AppFolio portal before cutover day. Avoiding these five mistakes keeps cash flow and building operations uninterrupted:
            </p>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {PITFALLS.map(([title, body], idx) => (
                <div key={title} className="py-5 grid sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600 block mb-1">
                      Pitfall 0{idx + 1}
                    </span>
                    <h3 className="font-display text-lg text-ink">{title}</h3>
                  </div>
                  <p className="sm:col-span-8 text-sm font-light leading-relaxed text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. FAQs */}
          <section aria-labelledby="faq">
            <h2 id="faq" className="mb-6 font-display text-3xl text-ink">
              Illinois Board Questions About Switching Management Companies
            </h2>
            <dl className="divide-y divide-slate-200 border-y border-slate-200">
              {FAQS.map(({ q, a }) => (
                <div key={q} className="py-5">
                  <dt className="mb-2 font-display text-xl text-ink">{q}</dt>
                  <dd className="font-light leading-relaxed text-slate-600">{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 6. Related Stellar Services & Guides */}
          <section aria-labelledby="next-steps" className="border-t border-slate-200 pt-10">
            <h2 id="next-steps" className="mb-4 font-display text-2xl text-ink">
              Next Steps for Your Association Board
            </h2>
            <p className="mb-6 text-sm font-light leading-relaxed text-slate-600">
              Stellar Property Management manages {PORTFOLIO} across 55+ Chicago neighborhoods and the North Shore with a {business.retentionPercent}% client retention rate. Explore our service practices or request a flat-fee proposal below:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <Link to="/services/condominium-management" className="flex items-center justify-between border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors">
                <span className="font-medium text-ink">Condominium Association Management (765 ILCS 605)</span>
                <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
              </Link>
              <Link to="/services/hoa-management" className="flex items-center justify-between border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors">
                <span className="font-medium text-ink">HOA &amp; Common Interest Management (765 ILCS 160)</span>
                <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
              </Link>
              <Link to="/pricing" className="flex items-center justify-between border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors">
                <span className="font-medium text-ink">Flat-Fee Pricing (Starting at $30/Unit/Month)</span>
                <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
              </Link>
              <Link to="/property-management-chicago" className="flex items-center justify-between border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors">
                <span className="font-medium text-ink">Chicago Condo &amp; HOA Management Overview</span>
                <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
              </Link>
            </div>
          </section>
        </div>
      </div>

      {/* ── Inline Web3Forms Proposal Request ──────────────────── */}
      <LeadFormSection
        source="switch-guide-illinois"
        eyebrow="Start Your Transition"
        heading="Request a flat-fee transition proposal"
      />
    </>
  );
}
