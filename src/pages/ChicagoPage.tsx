import ReviewSection from '../components/ReviewSection';
import { business, ORG_ID, profiles, openingHoursSpecification, contactPoints } from '../data/business';
import LeadFormSection from '../components/LeadFormSection';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { neighborhoods } from '../data/neighborhoods';
import { SEOHead } from '../components/seo/SEOHead';
import TrustBar from '../components/TrustBar';
import { brand } from '../brand/brand.config';

const chicagoNeighborhoods = neighborhoods.filter((n) => !n.region || n.region === 'chicago');

const stats = [
  { value: '30+', label: 'Associations under management' },
  { value: '1,500', label: 'Residences (approx.)' },
  { value: '96%', label: 'Client retention since 2007' },
  { value: '2007', label: 'Serving Chicago since' },
];

const disciplines = [
  {
    n: '01', title: 'Condominium Management',
    desc: 'From boutique vintage conversions in Andersonville to lakefront high-rises in Edgewater — daily operations, staffing, and amenity oversight handled to one standard.',
    href: '/services/condominium-management',
  },
  {
    n: '02', title: 'Financial Governance',
    desc: 'Transparent flat-fee pricing, monthly board-ready reporting, reserve planning, and assessment collection your auditors can trust.',
    href: '/services/financial-management',
  },
  {
    n: '03', title: 'Maintenance & 24/7 Response',
    desc: 'Vetted Chicago vendor network, preventive schedules for vintage and new construction alike, and a live person on the phone at 2 AM.',
    href: '/services/maintenance-coordination',
  },
  {
    n: '04', title: 'Capital & Reserve Planning',
    desc: 'Reserve studies translated into funding plans a board can actually adopt, and capital projects scoped by someone who can read the mechanical plant rather than only the bid.',
    href: '/services/financial-management',
  },
  {
    n: '05', title: 'Violation & Rule Enforcement',
    desc: 'Consistent, documented enforcement under your declaration — the process that holds up when a dispute reaches counsel.',
    href: '/services/violation-management',
  },
  {
    n: '06', title: 'Board Support & Compliance',
    desc: 'Meeting facilitation, elections, director onboarding, and full alignment with the Illinois Condominium Property Act and Chicago ordinances.',
    href: '/services/board-support',
  },
];

const practice = [
  { t: 'Reserve studies', d: 'Read as a building rather than a spreadsheet \u2014 which components are genuinely near end of life, and which are padding.' },
  { t: 'Contractor bids', d: 'Scope reviewed against what the plant actually needs, before the board votes on a number.' },
  { t: 'Emergencies', d: 'A boiler down in January is diagnosed, not just dispatched.' },
  { t: 'Engineering staff', d: 'Hired, evaluated and supported by someone who has held the same license.' },
];

const buildingStock = [
  {
    era: 'Pre-war courtyard & greystone',
    detail:
      'Masonry that moves, single-pipe steam or converted hot water, and tuckpointing cycles that decide whether the next decade brings maintenance or a special assessment. Reserve planning here lives or dies on an honest read of the envelope.',
  },
  {
    era: 'Vintage conversions',
    detail:
      'Two-flats and courtyard buildings converted in the 1990s and 2000s, often with declarations written faster than the rehab. Boundary disputes over risers, roofs, and balconies trace straight back to that document.',
  },
  {
    era: 'Mid-rise elevator buildings',
    detail:
      'One or two elevators, a central boiler, and a plant small enough that a single failure is an emergency. Annual elevator inspection, backflow testing, and boiler certification all land on the same calendar.',
  },
  {
    era: 'Lakefront high-rises',
    detail:
      'Facade ordinance obligations, life-safety evaluation requirements, door staff and engineering payroll, and amenity operations. The management question is not paperwork — it is whether anyone on your side can read the plant.',
  },
  {
    era: 'Townhome & rowhouse associations',
    detail:
      'Shared roofs, private entries, and drainage that becomes contentious the first time a downspout backs up. Usually governed under CICAA rather than the Condominium Property Act, which changes notice and voting rules.',
  },
  {
    era: 'Mixed-use with ground-floor retail',
    detail:
      'A commercial tenant under the residential units changes everything: shared mechanicals with split responsibility, separate insurance exposure, deliveries and refuse in a residential building, and an assessment structure the declaration rarely explains cleanly.',
  },
];

const compliance = [
  {
    title: 'Facade — Exterior Wall Program',
    detail:
      'Buildings 80 feet and taller must run ongoing visual inspections and a critical examination on a four-to-twelve-year cycle depending on construction type, filed with the Department of Buildings. Every report classifies the building as safe, safe with a repair program, or unsafe — and that classification drives the reserve conversation for years afterwards.',
  },
  {
    title: 'Heat — 15 September to 1 June',
    detail:
      'Where residents do not control their own heat, which describes most centrally heated Chicago buildings, the ordinance requires 68°F from 8:30am to 10:30pm and 66°F overnight. Fines run to $1,000 per day per violation. A boiler failure in January is a compliance event, not just a service call.',
  },
  {
    title: 'Elevators, boilers & backflow',
    detail:
      'Annual elevator inspection, boiler certification, and reduced-pressure backflow assembly testing each carry their own filing. Missing one is cheap to avoid and expensive to explain to owners.',
  },
  {
    title: 'Life safety in high-rises',
    detail:
      'Life-safety evaluation obligations, alarm and sprinkler testing, and documented procedures. Boards inherit these on turnover and frequently do not know the clock is running.',
  },
  {
    title: 'Porches, decks & drainage',
    detail:
      'Chicago inspects porch construction closely, and wood porch systems age faster than boards budget for. Condition surveys belong in the reserve study, not in the year the inspector arrives.',
  },
];

const directAnswerBlocks = [
  {
    heading: 'Chicago condo & HOA management overview',
    answer:
      'Stellar Property Management is an Illinois-licensed community association management firm (Firm License #291000211) serving condominium, HOA, and townhome associations across 55+ Chicago neighborhoods and the suburbs since 2007. From our Chicago office at 5107 N Western Ave #1S, we manage 30+ associations and approximately 1,500 residences with 96% retention, exclusively for community associations, never rental apartments.',
  },
  {
    heading: 'Condo & HOA management cost in Chicago',
    answer:
      'Stellar Property Management pricing is clear and predictable: Starting at $30 per unit per month, everything included, with no extra fees. Each Chicago association receives a customized flat monthly fee in a written proposal after a building walkthrough, never a percentage of the association budget. Contract terms are straightforward: No long-term contracts — cancel with 60 days notice.',
  },
  {
    heading: 'Switching condo management companies in Chicago',
    answer:
      'Switching condo or HOA management companies in Chicago starts with reviewing your current contract’s notice clause and approving the change by board vote at an open meeting. Under the Illinois Condominium Property Act (765 ILCS 605/19), association records belong to the association. Stellar Property Management coordinates banking transfer, vendor onboarding, owner notices, and AppFolio portal setup.',
  },
  {
    heading: 'Illinois licensing & principal credentials',
    answer:
      'Under the Illinois Community Association Manager Licensing and Disciplinary Act (225 ILCS 427/15), firms managing Illinois associations must hold an active license unless exempt. Stellar Property Management holds Illinois Firm License #291000211. Principal Mirsad Cerimovic holds Individual CAM License #261000524, CMCA and AMS designations, and a City of Chicago Stationary Engineer’s License, verifiable through IDFPR.',
  },
  {
    heading: 'Full-service vs. financial-only management in Chicago',
    answer:
      'Chicago condo, HOA, and townhome boards can hire Stellar Property Management for full-service operations or financial-only management. Full-service covers monthly financial reporting, reserve planning, 24/7 emergency coordination, vendor bidding, and board compliance support. Both models include the AppFolio portal for boards and owners, segregated association accounts, and transparent flat-fee billing with no rental brokerage conflicts.',
  },
];

const firmFacts: Array<{ label: string; value: string; link?: { href: string; text: string } }> = [
  { label: 'Brand Name (Legal Name)', value: 'Stellar Property Management (Stellar Property Group Inc.; also known as Stellar Property Group)' },
  { label: 'Founded', value: '2007' },
  { label: 'Chicago Office', value: '5107 N Western Ave #1S, Chicago, IL 60625' },
  { label: 'Phone & Emergency Line', value: '773-728-0652 (Office: Mon–Fri, 9 AM–5 PM Central; 24/7 building emergency response on the same number)' },
  { label: 'Service Area', value: '55+ Chicago neighborhoods and the suburbs (Cook County and Lake County, Illinois)' },
  { label: 'Property Focus', value: 'Condominium, HOA, and townhome associations exclusively (full-service and financial-only; no rental apartments, leasing, tenant placement, or brokerage)' },
  { label: 'Portfolio & Retention', value: '30+ associations · approximately 1,500 residences · 96% client retention since 2007' },
  { label: 'Pricing', value: 'Starting at $30 per unit per month, everything included, with no extra fees (customized flat monthly fee set in a written proposal after a building walkthrough; never a percentage of the association budget)' },
  { label: 'Contract Terms', value: 'No long-term contracts — cancel with 60 days notice' },
  { label: 'Board & Owner Portal', value: 'AppFolio portal' },
  {
    label: 'Illinois CAM Firm License',
    value: '#291000211 — Active',
    link: { href: 'https://online-dfpr.micropact.com/lookup/licenselookup.aspx', text: 'Verify at IDFPR License Lookup' },
  },
  {
    label: 'Founder & Principal',
    value: 'Mirsad Cerimovic — Licensed Illinois Community Association Manager (Individual CAM License #261000524), CMCA, AMS, and Licensed City of Chicago Stationary Engineer',
    link: { href: 'https://www.camicb.org/find-a-cmca/', text: 'Verify CMCA in CAMICB Directory' },
  },
  { label: 'Industry Memberships', value: 'Community Associations Institute (CAI) and CAI Illinois Chapter' },
  { label: 'Entity Disambiguation', value: 'Stellar Property Management (Chicago, IL) is not affiliated with Stellar Properties Inc. (Carol Stream, IL) or Stellar Management (New York, NY).' },
];

const faqs = [
  {
    q: 'Who provides condominium and HOA management in Chicago?',
    a: 'Stellar Property Management is a Chicago community association management firm serving condominium associations, HOAs, and townhome communities exclusively — 30+ associations and approximately 1,500 residences across the city and North Shore, with a 96% client retention rate since 2007. Our office is at 5107 N Western Ave #1S, Chicago, IL 60625.',
  },
  {
    q: 'Which Chicago neighborhoods does Stellar Property Management serve?',
    a: 'We serve associations across Chicago, including the Gold Coast, Streeterville, River North, Lincoln Park, Lakeview, the Loop, West Loop, South Loop, Edgewater, and Andersonville. We also serve North Shore communities through our regional North Shore property-management hub.',
  },
  {
    q: 'How much does condo association management cost in Chicago?',
    a: 'Stellar management starts at $30 per unit per month, everything included, with no extra fees. We quote a customized flat monthly fee based on building size, amenities, staffing, financial complexity, and scope — never a percentage of your association’s budget. We do not add a separate capital-project planning or management-oversight fee.',
  },
  {
    q: 'What makes Stellar different from national property management chains in Chicago?',
    a: 'One dedicated manager per community, transparent flat fees, a local Chicago office that answers 24/7, and board-ready monthly financials. National firms manage by volume; Stellar manages by standard — that is why boards that join Stellar stay, at a 96% retention rate.',
  },
  {
    q: 'Does Stellar manage vintage buildings and high-rises?',
    a: 'Yes. Our Chicago portfolio spans pre-war courtyard buildings and greystone conversions to modern amenity-rich high-rises. Management plans account for each building type — from masonry and boiler systems in vintage stock to 24/7 staffing and amenity operations in towers.',
  },
  {
    q: 'Does Stellar handle Chicago facade ordinance compliance?',
    a: 'Yes. Buildings 80 feet and taller fall under the City of Chicago Exterior Wall Program, which requires ongoing visual inspections plus a critical examination every four to twelve years depending on construction type, filed with the Department of Buildings. We coordinate the licensed architect or engineer, track the filing cycle, and carry the resulting repair program into the reserve plan so the board is funding the work before the deadline rather than after it.',
  },
  {
    q: 'Who is responsible when a Chicago condo building loses heat?',
    a: 'Where residents do not control their own heat — which describes most centrally heated Chicago buildings — the city requires 68°F from 8:30am to 10:30pm and 66°F overnight between 15 September and 1 June, with penalties up to $1,000 per day per violation. Heat plant is a common element, so restoring it is the association’s responsibility to fund and the managing agent’s to coordinate. Boards should confirm how the ordinance applies to their specific building with association counsel.',
  },
  {
    q: 'Is Stellar’s principal a licensed engineer?',
    a: 'Yes, and it is unusual in this industry. Mirsad Cerimovic holds a City of Chicago Stationary Engineer’s License and NIULPE power-engineer certification alongside his Illinois CAM license, CMCA and AMS. From 2007 to 2024 he taught the exam-preparation course for that Chicago license at the SEIU Local 1 Training Fund, taking roughly 700 engineers through the city examination. Most management firms hire that judgement. Yours would have it on the account.',
  },
  {
    q: 'How does a Chicago association switch to Stellar Property Management?',
    a: 'Through a managed 30–60 day transition: records retrieval from your outgoing firm, banking migration, vendor transfers, owner communication, and portal setup — your board only signs. Call ' + brand.phone.display + ' or request a proposal at stellarpropertygroup.com/contact.',
  },
  {
    q: 'How can a Chicago condo or HOA board verify a management company’s Illinois license?',
    a: 'Under the Illinois Community Association Manager Licensing and Disciplinary Act (225 ILCS 427/15), a firm providing community association management services in Illinois must hold an active license unless exempt. Boards can verify Stellar Property Management (Illinois Community Association Management Firm License #291000211) and Principal Mirsad Cerimovic (Individual CAM License #261000524) directly in the IDFPR License Lookup at https://online-dfpr.micropact.com/lookup/licenselookup.aspx, and verify his CMCA certification in the CAMICB Directory at https://www.camicb.org/find-a-cmca/.',
  },
  {
    q: 'What records must an outgoing management company turn over when a Chicago condo association switches managers?',
    a: 'Under the Illinois Condominium Property Act (765 ILCS 605/19) and the Common Interest Community Association Act (765 ILCS 160/1-30), association books and records — including governing documents, meeting minutes, financial statements, bank records, vendor contracts, insurance policies, and owner ledgers — belong to the association, not the outgoing management firm. Stellar Property Management coordinates records inventory, segregated banking transfer, vendor handoff, and AppFolio portal onboarding.',
  },
  {
    q: 'What contract length and cancellation notice does Stellar Property Management require?',
    a: 'No long-term contracts — cancel with 60 days notice. After a walkthrough of your Chicago building, Stellar Property Management provides a customized flat monthly fee in a written proposal. Starting at $30 per unit per month, everything included, with no extra fees.',
  },
  {
    q: 'How does the Illinois Condominium Property Act differ from CICAA for Chicago associations?',
    a: 'Chicago condominium associations are governed by the Illinois Condominium Property Act (765 ILCS 605), which sets rules for open board meetings, notice, and annual budget adoption under 765 ILCS 605/18. Most townhome and homeowner associations are governed by the Common Interest Community Association Act (765 ILCS 160), including meeting and budget rules under 765 ILCS 160/1-45. Boards should confirm how each statute applies to their declaration with association counsel.',
  },
  {
    q: 'Does Stellar Property Management handle Illinois Section 22.1 resale disclosures for Chicago condo sales?',
    a: 'Yes. Under 765 ILCS 605/22.1, when a unit owner requests resale documents for a prospective buyer, the board or its managing agent must provide specified governing documents, financial statements, reserve details, insurance summaries, and pending capital-expenditure information. Stellar Property Management prepares and tracks Section 22.1 disclosure packages alongside monthly financial reporting.',
  },
  {
    q: 'Does Stellar Property Management offer financial-only management or manage rental apartments in Chicago?',
    a: 'Stellar Property Management offers both full-service and financial-only management for condominium, HOA, and townhome associations across Chicago and the suburbs, with board and resident access through the AppFolio portal. We manage community associations exclusively and do not manage rental apartments, single-family rentals, leasing, tenant placement, or real estate brokerage.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': ORG_ID,
      name: business.name,
      legalName: business.legalName,
      alternateName: [business.alternateName, 'Stellar Management Chicago'],
      disambiguatingDescription:
        'Chicago community association (condo, HOA and townhome) management firm at 5107 N Western Ave #1S. Not affiliated with Stellar Properties Inc. of Carol Stream or Stellar Management of New York.',
      description:
        'Illinois-licensed community association management firm (Firm License #291000211) serving condominium, HOA, and townhome associations across 55+ Chicago neighborhoods and the suburbs since 2007. 30+ associations and approximately 1,500 residences under management, 96% client retention. Community association management exclusively.',
      url: 'https://www.stellarpropertygroup.com/',
      telephone: business.phoneE164,
      email: business.email,
      foundingDate: business.foundingYear,
      priceRange: `From ${business.priceFrom}/unit/month`,
      hasMap: profiles.google,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 41.974506,
        longitude: -87.6887278,
      },
      openingHoursSpecification,
      contactPoint: contactPoints,
      identifier: [
        {
          '@type': 'PropertyValue',
          name: business.licenseName,
          value: business.licenseNumber,
          url: 'https://online-dfpr.micropact.com/lookup/licenselookup.aspx',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.address.street,
        addressLocality: business.address.city,
        addressRegion: business.address.region,
        postalCode: business.address.postalCode,
        addressCountry: business.address.country,
      },
      areaServed: [
        { '@type': 'City', name: 'Chicago', containedInPlace: { '@type': 'State', name: 'Illinois' } },
        { '@type': 'AdministrativeArea', name: 'Cook County, Illinois' },
        { '@type': 'AdministrativeArea', name: 'Lake County, Illinois' },
      ],
      founder: { '@id': 'https://www.stellarpropertygroup.com/#mirsad-cerimovic' },
      memberOf: [
        { '@type': 'Organization', name: 'Community Associations Institute (CAI)' },
        { '@type': 'Organization', name: 'Community Associations Institute — Illinois Chapter' },
      ],
      sameAs: [
        profiles.linkedin,
        profiles.youtube,
        profiles.yelp,
        profiles.google,
        'https://comparehoamanagers.com/illinois/companies/stellar-property-group-inc/',
      ],
    },
    {
      '@type': 'Person',
      '@id': 'https://www.stellarpropertygroup.com/#mirsad-cerimovic',
      name: 'Mirsad Cerimovic',
      jobTitle: 'Founder & Principal',
      url: 'https://www.stellarpropertygroup.com/about/mirsad-cerimovic',
      worksFor: { '@id': ORG_ID },
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'license',
          name: 'Licensed Illinois Community Association Manager (CAM)',
          identifier: '261000524',
          recognizedBy: {
            '@type': 'GovernmentOrganization',
            name: 'Illinois Department of Financial and Professional Regulation (IDFPR)',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'certification',
          name: 'Certified Manager of Community Associations (CMCA)',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Community Association Managers International Certification Board (CAMICB)',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'designation',
          name: 'Association Management Specialist (AMS)',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Community Associations Institute (CAI)',
          },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'license',
          name: 'City of Chicago Stationary Engineer’s License',
          recognizedBy: {
            '@type': 'GovernmentOrganization',
            name: 'City of Chicago',
          },
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://www.stellarpropertygroup.com/property-management-chicago#service',
      name: 'Condo and HOA Management in Chicago',
      description:
        'Full-service and financial-only condominium, HOA, and townhome association management across 55+ Chicago neighborhoods and the suburbs. Illinois Firm License #291000211. Starting at $30 per unit per month, everything included, with no extra fees. No long-term contracts — cancel with 60 days notice.',
      url: 'https://www.stellarpropertygroup.com/property-management-chicago',
      mainEntityOfPage: 'https://www.stellarpropertygroup.com/property-management-chicago',
      serviceType: 'Community Association Management',
      areaServed: { '@type': 'City', name: 'Chicago', containedInPlace: { '@type': 'State', name: 'Illinois' } },
      provider: { '@id': ORG_ID },
      offers: {
        '@type': 'Offer',
        url: 'https://www.stellarpropertygroup.com/pricing',
        priceCurrency: 'USD',
        description:
          'Starting at $30 per unit per month, everything included, with no extra fees. Customized flat monthly fee set in a written proposal after a building walkthrough. No long-term contracts — cancel with 60 days notice.',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: String(business.priceFrom),
          minPrice: String(business.priceFrom),
          priceCurrency: 'USD',
          unitText: 'per unit per month',
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.stellarpropertygroup.com/property-management-chicago#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.stellarpropertygroup.com/' },
        { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://www.stellarpropertygroup.com/service-areas' },
        { '@type': 'ListItem', position: 3, name: 'Chicago', item: 'https://www.stellarpropertygroup.com/property-management-chicago' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.stellarpropertygroup.com/property-management-chicago#faq',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

export default function ChicagoPage() {
  return (
    <>
      <SEOHead
        title="Chicago Condo & HOA Management Company | From $30/Unit"
        description="Condo, HOA and townhome management company for Chicago boards. Dedicated manager, reserve planning, facade and heat compliance. Flat fee from $30 per unit per month."
        canonical="https://www.stellarpropertygroup.com/property-management-chicago"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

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
          <nav className="flex items-center gap-2 text-xs tracking-wide text-slate-600 mb-10">
            <Link to="/" className="hover:text-gold-600 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/service-areas" className="hover:text-gold-600 transition-colors">Service Areas</Link>
            <span>/</span>
            <span className="text-ink">Chicago</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                The Atlas · The City of Chicago
              </p>
              <h1 className="font-display font-light text-5xl lg:text-6xl xl:text-7xl text-ink leading-[1.04] text-balance">
                Condo &amp; HOA Management Company
                {' '}<br />
                in <em className="font-medium text-gold-600">Chicago</em>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                {`Stellar provides condo, HOA and townhome management in Chicago for a flat fee starting at $${business.priceFrom} per unit per month, ${business.priceTerms}. We work from a Chicago office at 5107 N Western Ave.`}
              </p>
            </div>
          </div>
          <p data-quick-answer className="mt-10 max-w-3xl text-lg font-light leading-relaxed text-slate-600">
            <strong className="font-semibold text-ink">Quick answer:</strong> Illinois-licensed firms provide condo and HOA management in Chicago, including work that follows the City’s exterior wall program for buildings 80 feet and taller and winter heat rules for centrally heated buildings. 225 ILCS 427/15 requires a current license to provide community association management services, unless exempt. Stellar Property Management serves condominium, HOA and townhome associations across 55+ Chicago neighborhoods and the suburbs. Starting at $30 per unit per month, everything included, with no extra fees.
          </p>
          <p className="mt-5 text-xs sm:text-sm tracking-wide text-slate-600">
            IL Licensed CAM Firm #{business.licenseNumber} &middot; Individual CAM #261000524 &middot; Est. {business.foundingYear} &middot; CMCA &amp; AMS &middot; Lincoln Square Office ({business.addressLine}) &middot;{' '}
            <a href={business.phoneHref} className="font-medium text-ink underline decoration-gold-500 underline-offset-2 hover:text-gold-600">
              {business.phoneDisplay}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#proposal-form"
              data-proposal-cta="chicago-hero"
              data-proposal-page="/property-management-chicago"
              className="group inline-flex items-center gap-3 bg-ink text-paper hover:bg-navy-700 font-medium px-8 py-4 transition-colors duration-300 text-sm tracking-wide"
            >
              Get your written flat-fee proposal
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={business.phoneHref}
              data-track-location="chicago-hero-phone"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-gold-600 transition-colors"
            >
              <Phone className="w-4 h-4 text-gold-600" /> Call {business.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Stat strip */}
        <div className="relative border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <dl className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-200">
              {stats.map(({ value, label }) => (
                <div key={label} className="py-8 px-4 lg:px-10 text-center lg:text-left">
                  <dd className="font-display text-3xl lg:text-4xl font-light text-ink mb-1">{value}</dd>
                  <dt className="text-[10px] uppercase tracking-luxe text-slate-600">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <TrustBar />

      {/* ── Direct Answers for Chicago Boards (AEO / GEO) ─────── */}
      <section className="py-16 lg:py-20 bg-ivory-50 border-b border-slate-200" aria-labelledby="chicago-direct-answers">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow text-gold-600 mb-4 flex items-center gap-4">
              <span className="accent-rule" />
              Key Answers for Chicago Boards
            </p>
            <h2 id="chicago-direct-answers" className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1]">
              Direct answers on cost, licensing, switching, and scope.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {directAnswerBlocks.map(({ heading, answer }) => (
              <article key={heading} className="bg-white border border-slate-200 p-6 lg:p-7">
                <h3 className="font-display text-lg text-ink mb-3">{heading}</h3>
                <p className="text-sm text-slate-600 font-light leading-relaxed">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chicago expertise ──────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                Why Chicago Boards Choose Stellar
              </p>
              <h2 className="font-display font-light text-4xl lg:text-5xl text-ink leading-[1.08] mb-8">
                A city of buildings.
                {' '}<br />
                One <em className="font-medium text-gold-600">standard.</em>
              </h2>
              <p className="text-slate-600 font-light text-lg leading-relaxed mb-5">
                Chicago association management is its own discipline: the Illinois
                Condominium Property Act, city facade-inspection ordinances,
                vintage masonry and boilers, lakefront wind and moisture, winter
                emergency response measured in minutes.
              </p>
              <p className="text-slate-600 font-light leading-relaxed mb-10">
                Since 2007 we have managed only Chicago-area community
                associations — never rentals, never other markets. That focus is
                why boards from the Gold Coast to Rogers Park keep us at a 96%
                retention rate.
              </p>
              <a
                href="#proposal-form"
                data-proposal-cta="chicago-mid"
                data-proposal-page="/property-management-chicago"
                className="group inline-flex items-center gap-3 bg-ink text-paper hover:bg-navy-700 font-medium px-9 py-4 transition-colors duration-300 text-sm tracking-wide"
              >
                Get your written flat-fee proposal
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-slate-200">
                {disciplines.map(({ n, title, desc, href }) => (
                  <Link
                    key={n}
                    to={href}
                    className="group grid sm:grid-cols-12 gap-3 sm:gap-6 py-8 border-b border-slate-200 transition-colors duration-300 hover:bg-ivory-50 sm:px-4 sm:-mx-4 items-baseline"
                  >
                    <span className="sm:col-span-1 font-display font-light text-2xl text-gold-500 select-none">{n}</span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-xl lg:text-2xl text-ink mb-2 group-hover:text-navy-700 transition-colors">{title}</h3>
                      <p className="text-sm text-slate-600 font-light leading-relaxed">{desc}</p>
                    </div>
                    <span className="sm:col-span-1 justify-self-start sm:justify-self-end">
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-gold-500 transition-colors" strokeWidth={1.25} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* Engineer's advantage */}
      <section className="py-24 lg:py-32 bg-ink text-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow text-gold-300 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                Why Boards Switch
              </p>
              <h2 className="font-display font-light text-4xl lg:text-5xl leading-[1.08] mb-8">
                Most firms hire the
                {' '}<br />
                <em className="font-medium text-gold-300">engineer.</em>
              </h2>
              <p className="text-paper/70 font-light leading-relaxed mb-5">
                Every board&rsquo;s two worst outcomes are a special assessment
                nobody saw coming and a capital project that goes wrong. Both
                turn on the same question: can anyone on your side actually read
                the building?
              </p>
              <p className="text-paper/70 font-light leading-relaxed">
                Stellar&rsquo;s principal holds a City of Chicago Stationary
                Engineer&rsquo;s License and NIULPE power-engineer certification
                alongside an Illinois CAM license, CMCA and AMS. From 2007 to
                2024 he taught the exam-preparation course for that Chicago
                license at the SEIU Local 1 Training Fund &mdash; roughly 700
                engineers through the city examination. Many of them now run the
                plants in buildings like yours.
              </p>
              <Link
                to="/about/mirsad-cerimovic"
                className="group inline-flex items-center gap-3 mt-9 text-sm text-gold-300 hover:text-gold-200 transition-colors"
              >
                Credentials and verification
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[10px] uppercase tracking-luxe text-paper/50 mb-6">
                What that changes in practice
              </p>
              <div className="divide-y divide-paper/15 border-y border-paper/15">
                {practice.map(({ t, d }) => (
                  <div key={t} className="py-6 grid sm:grid-cols-12 gap-4">
                    <p className="sm:col-span-4 text-gold-300 text-sm">{t}</p>
                    <p className="sm:col-span-8 text-sm text-paper/70 font-light leading-relaxed">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Firm facts & credentials table */}
      <section className="py-20 lg:py-24 bg-paper border-b border-slate-200" aria-labelledby="chicago-firm-facts">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-gold-600 mb-4 flex items-center gap-4">
            <span className="accent-rule" />
            Verified Credentials &amp; Firm Facts
          </p>
          <h2 id="chicago-firm-facts" className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-8">
            Stellar Property Management: Chicago Firm Facts, Licensing &amp; Principal Credentials
          </h2>
          <div className="overflow-x-auto border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-ivory-50 text-ink">
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-medium w-1/3">Fact / Credential</th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-medium">Verified Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {firmFacts.map(({ label, value, link }) => (
                  <tr key={label} className="align-top">
                    <th scope="row" className="py-3.5 px-4 sm:px-6 font-medium text-ink">{label}</th>
                    <td className="py-3.5 px-4 sm:px-6 font-light text-slate-700 leading-relaxed">
                      {value}
                      {link && (
                        <>
                          {' '}
                          (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gold-600 underline underline-offset-2 hover:text-gold-700"
                          >
                            {link.text}
                          </a>
                          )
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Chicago building stock */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-16">
            <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
              <span className="accent-rule" />
              The Housing Stock
            </p>
            <h2 className="font-display font-light text-4xl lg:text-5xl text-ink leading-[1.08] mb-6">
              Six kinds of Chicago
              {' '}<br />
              <em className="font-medium text-gold-600">building.</em>
            </h2>
            <p className="text-slate-600 font-light leading-relaxed">
              &ldquo;Chicago association management&rdquo; covers buildings with
              almost nothing in common. What a board should expect from its
              manager depends entirely on which one it owns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-slate-200 border border-slate-200">
            {buildingStock.map(({ era, detail }) => (
              <div key={era} className="bg-white p-8 lg:p-10">
                <h3 className="font-display text-xl text-ink mb-3">{era}</h3>
                <p className="text-sm text-slate-600 font-light leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chicago compliance */}
      <section className="py-24 lg:py-32 bg-ivory-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-4">
              <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                City Compliance
              </p>
              <h2 className="font-display font-light text-4xl lg:text-5xl text-ink leading-[1.08] mb-6">
                The calendar boards
                {' '}<br />
                <em className="font-medium text-gold-600">inherit.</em>
              </h2>
              <p className="text-slate-600 font-light leading-relaxed mb-5">
                Chicago regulates buildings more closely than most American
                cities, and the obligations transfer to whoever is on the board
                this year &mdash; usually without anyone explaining that the
                clock is already running.
              </p>
              <p className="text-sm text-slate-600 font-light leading-relaxed">
                Requirements vary by building height, construction type and use.
                Confirm how each applies to your property with your association
                attorney and the Department of Buildings.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {compliance.map(({ title, detail }) => (
                  <div key={title} className="py-7">
                    <h3 className="text-ink mb-2">{title}</h3>
                    <p className="text-sm text-slate-600 font-light leading-relaxed">{detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-slate-600 font-light leading-relaxed">
                Comparing firms or planning a transition? Start with{' '}
                <Link to="/how-to-choose-condo-management-company-chicago" className="text-gold-600 underline underline-offset-2 hover:text-gold-700 transition-colors">
                  how to choose a condo management company in Chicago
                </Link>{' '}
                or our{' '}
                <Link to="/how-to-switch-condo-management-companies-illinois" className="text-gold-600 underline underline-offset-2 hover:text-gold-700 transition-colors">
                  step-by-step Illinois management switch guide
                </Link>, and explore our dedicated{' '}
                <Link to="/services/condominium-management" className="text-gold-600 underline underline-offset-2 hover:text-gold-700 transition-colors">
                  condominium management
                </Link>{' '}
                and{' '}
                <Link to="/services/hoa-management" className="text-gold-600 underline underline-offset-2 hover:text-gold-700 transition-colors">
                  HOA management
                </Link>{' '}
                practices.{' '}
                <Link to="/blog/score-condo-hoa-management-proposals" className="text-gold-600 underline underline-offset-2 hover:text-gold-700 transition-colors">
                  Our scoring framework for management proposals
                </Link>{' '}
                sets out the questions worth asking, and{' '}
                <Link to="/pricing" className="text-gold-600 underline underline-offset-2 hover:text-gold-700 transition-colors">
                  our pricing is published
                </Link>{' '}
                &mdash; rarer in this market than it should be.
              </p>
            </div>
          </div>
        </div>
      </section>

{/* ── Every neighborhood, linked ─────────────────────────── */}
      <section className="py-24 lg:py-32 bg-paper border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="mb-14">
            <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
              <span className="accent-rule" />
              55+ Chicago Neighborhoods
            </p>
            <h2 className="font-display font-light text-4xl lg:text-5xl text-ink leading-[1.08]">
              Your neighborhood, <em className="font-medium text-gold-600">covered.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-slate-600 font-light leading-relaxed">
              We serve associations across 55+ Chicago neighborhoods. Explore our {chicagoNeighborhoods.length} featured neighborhood guides below.
            </p>
          </div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-x-10 border-t border-slate-200 pt-10">
            {chicagoNeighborhoods.map((n) => (
              <Link
                key={n.slug}
                to={`/property-management-${n.slug}`}
                className="group block break-inside-avoid py-2"
              >
                <span className="font-light text-ink group-hover:text-gold-600 border-b border-transparent group-hover:border-gold-400 transition-colors duration-300">
                  {n.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col items-start gap-3">
            <Link
              to="/property-management-north-shore"
              className="inline-flex items-center gap-2 text-sm font-light text-ink hover:text-gold-600 transition-colors"
            >
              Explore North Shore property management <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </Link>
            <Link
              to="/property-management-morton-grove"
              className="inline-flex items-center gap-2 text-sm font-light text-ink hover:text-gold-600 transition-colors"
            >
              Association management in Morton Grove <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </Link>
            <Link
              to="/property-management-wilmette"
              className="inline-flex items-center gap-2 text-sm font-light text-ink hover:text-gold-600 transition-colors"
            >
              Condo management in Wilmette <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </Link>
            <Link
              to="/property-management-lake-forest"
              className="inline-flex items-center gap-2 text-sm font-light text-ink hover:text-gold-600 transition-colors"
            >
              HOA management in Lake Forest <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-ivory-100">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="mb-14">
            <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
              <span className="accent-rule" />
              Chicago · Questions, Answered
            </p>
            <h2 className="font-display font-light text-4xl lg:text-5xl text-ink leading-[1.08]">
              What Chicago boards ask us <em className="font-medium text-gold-600">first.</em>
            </h2>
          </div>

          <div className="border-t border-slate-200">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-slate-200">
                <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-lg lg:text-xl text-ink group-open:text-gold-600 transition-colors">{q}</h3>
                  <Plus className="w-5 h-5 text-gold-500 flex-shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.25} />
                </summary>
                <p className="pb-7 text-slate-600 leading-relaxed font-light max-w-3xl">{a}</p>
              </details>
            ))}
          </div>
          <Link
            to="/blog/switch-condo-management-companies-chicago"
            className="mt-8 inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
          >
            See the complete Chicago management-company switching checklist <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/pricing"
            className="mt-4 sm:ml-8 inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500 transition-colors"
          >
            See pricing from $30 per unit monthly <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white border-t border-slate-200" data-area-local>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h2 className="font-display font-light text-4xl lg:text-5xl text-ink leading-[1.08]">
            Local rules and dates for Chicago boards
          </h2>
          <dl className="mt-8 border-t border-slate-200">
            <div className="grid gap-3 border-b border-slate-200 py-6 sm:grid-cols-12">
              <dt className="font-display text-xl text-ink sm:col-span-4">Exterior wall program</dt>
              <dd className="font-light leading-relaxed text-slate-600 sm:col-span-8">
                Chicago Municipal Code sections 13-196-032 through 037 require periodic inspection of the exterior walls of buildings 80 feet or taller. A building’s category sets the critical examination at 4, 8 or 12 years, with short-form reports filed in between. The City’s dates are November 1 for short forms and December 1 for critical examinations.
              </dd>
            </div>
            <div className="grid gap-3 border-b border-slate-200 py-6 sm:grid-cols-12">
              <dt className="font-display text-xl text-ink sm:col-span-4">Heat season</dt>
              <dd className="font-light leading-relaxed text-slate-600 sm:col-span-8">
                The City’s heat ordinance runs from September 15 to June 1. Where residents do not control their own heat, the required temperatures are 68°F from 8:30 a.m. to 10:30 p.m. and 66°F overnight.
              </dd>
            </div>
            <div className="grid gap-3 border-b border-slate-200 py-6 sm:grid-cols-12">
              <dt className="font-display text-xl text-ink sm:col-span-4">Reassessment</dt>
              <dd className="font-light leading-relaxed text-slate-600 sm:col-span-8">
                The City of Chicago was reassessed in 2024. The next Cook County reassessment of the city is 2027.
              </dd>
            </div>
          </dl>
          <h3 className="mt-12 font-display text-2xl text-ink">Helpful official links</h3>
          <ul className="mt-5 space-y-3">
            <li>
              <a href="https://www.chicago.gov/city/en/depts/bldgs/provdrs/inspect/svcs/exterior_wall_program.html" className="text-gold-600 underline underline-offset-2 hover:text-gold-700">
                Chicago exterior wall inspection program
              </a>
            </li>
            <li>
              <a href="https://www.chicago.gov/city/en/depts/bldgs/supp_info/chicago-heat-ordinance.html" className="text-gold-600 underline underline-offset-2 hover:text-gold-700">
                Chicago heat ordinance
              </a>
            </li>
            <li>
              <a href="https://www.cookcountyassessoril.gov/cook-county-property-tax-system" className="text-gold-600 underline underline-offset-2 hover:text-gold-700">
                Cook County property tax system and reassessment schedule
              </a>
            </li>
            <li>
              <a href="https://data.cityofchicago.org/Buildings/House-Share-Prohibited-Buildings-List-Map/k75w-468b/about" className="text-gold-600 underline underline-offset-2 hover:text-gold-700">
                City of Chicago House Share Prohibited Buildings List
              </a>
            </li>
            <li>
              <a href="https://online-dfpr.micropact.com/lookup/licenselookup.aspx" target="_blank" rel="noopener noreferrer" className="text-gold-600 underline underline-offset-2 hover:text-gold-700">
                Illinois IDFPR License Lookup (Verify Firm License #291000211 &amp; CAM #261000524)
              </a>
            </li>
            <li>
              <a href="https://www.camicb.org/find-a-cmca/" target="_blank" rel="noopener noreferrer" className="text-gold-600 underline underline-offset-2 hover:text-gold-700">
                CAMICB Find a CMCA Directory
              </a>
            </li>
          </ul>
        </div>
      </section>

      <ReviewSection placement="chicago-hub" />

      <LeadFormSection
        source="chicago-form"
        eyebrow="Request a Proposal"
        heading="Get your written flat-fee proposal"
        tone="ivory"
      />

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="relative py-28 lg:py-36 bg-ink text-paper overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgb(var(--color-paper)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--color-paper)) 1px, transparent 1px)',
            backgroundSize: '96px 96px',
          }}
          aria-hidden
        />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="eyebrow text-gold-300 mb-8 flex items-center justify-center gap-4">
            <span className="accent-rule" /> A Private Consultation <span className="accent-rule" />
          </p>
          <h2 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.06] mb-8 text-balance">
            Chicago&rsquo;s standard,
            {' '}<br />
            <em className="font-medium text-gold-300">raised.</em>
          </h2>
          <p className="text-paper/55 text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto">
            Speak with our managing partners about your Chicago association — a
            free, no-obligation consultation and a proposal tailored to your building.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="#proposal-form"
              data-proposal-cta="chicago-bottom"
              data-proposal-page="/property-management-chicago"
              className="group inline-flex items-center gap-3 bg-gold-400 hover:bg-gold-300 text-ink font-medium px-9 py-4 transition-colors duration-300 text-sm tracking-wide"
            >
              Get your written flat-fee proposal
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={`tel:${brand.phone.e164}`}
              className="inline-flex items-center gap-3 border border-paper/25 text-paper hover:border-gold-400 hover:text-gold-300 font-medium px-9 py-4 transition-colors duration-300 text-sm tracking-wide"
            >
              <Phone className="w-4 h-4" /> Call {brand.phone.display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
