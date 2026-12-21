import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Phone } from 'lucide-react';
import { neighborhoods } from '../data/neighborhoods';
import { SEOHead } from '../components/seo/SEOHead';
import TrustBar from '../components/TrustBar';
import { brand } from '../brand/brand.config';
import { canonicalFaqs, faqPageSchema, SITE_URL } from '../data/business';

/** Answer-first Q&A: the same canonical wording the homepage and /ai-info use. */
const quickAnswers = [0, 1, 4, 5].map((i) => canonicalFaqs[i]);

const sortedNeighborhoods = [...neighborhoods].sort((a, b) =>
  a.name.localeCompare(b.name)
);

const chicagoNeighborhoods = sortedNeighborhoods.filter((n) => !n.region || n.region === 'chicago');
const northShoreCommunities = sortedNeighborhoods.filter((n) => n.region === 'north-shore');
const northwestSuburbCommunities = sortedNeighborhoods.filter((n) => n.region === 'northwest-suburb');

const stats = [
  { value: String(neighborhoods.length), label: 'Neighborhoods Served' },
  { value: '2007', label: 'Established' },
  { value: '30+', label: 'Associations Managed' },
  { value: '24/7', label: 'Emergency Service' },
];

export default function ServiceAreas() {
  // Service entity referencing the canonical business (avoids duplicating
  // the homepage LocalBusiness entity on every page).
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Chicago Condo and HOA Management Service Areas',
    description:
      'Professional property management serving Chicago neighborhoods and North Shore communities. Condominium, HOA, and townhome management.',
    url: 'https://www.stellarpropertygroup.com/service-areas',
    serviceType: 'Community Association Management',
    provider: { '@id': 'https://www.stellarpropertygroup.com/#organization' },
    areaServed: neighborhoods.map((n) => ({
      '@type': 'Place',
      name: n.region && n.region !== 'chicago' ? `${n.name}, IL` : `${n.name}, Chicago, IL`
    }))
  };
  const faqSchema = { '@context': 'https://schema.org', ...faqPageSchema(`${SITE_URL}/service-areas#faq`, quickAnswers) };

  return (
    <>
      <SEOHead
        title="Service Areas: Chicago Neighborhoods & North Shore | Stellar"
        description="Condo, HOA, and townhome association management across Chicago and the North Shore, including Evanston, Wilmette, Winnetka, and Highland Park."
        canonical="https://www.stellarpropertygroup.com/service-areas"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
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
          <nav className="flex items-center gap-2 text-xs tracking-wide text-slate-500 mb-10">
            <Link to="/" className="hover:text-gold-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-ink">Service Areas</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-gold-600 mb-6 flex items-center gap-4">
                <span className="accent-rule" />
                The Atlas · Chicago &amp; The North Shore
              </p>
              <h1 className="font-display font-light text-5xl lg:text-6xl xl:text-7xl text-ink leading-[1.04] text-balance">
                Chicago Condo &amp; HOA Management
                {' '}<br />
                <em className="font-medium text-gold-600">Service Areas.</em>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
                Stellar Property Management proudly serves {neighborhoods.length} communities across
                Chicago and the North Shore. From lakefront high-rises to suburban townhome
                communities, we deliver professional management wherever you call home.
              </p>
              <p className="text-[10px] uppercase tracking-luxe text-slate-500">
                {neighborhoods.length} Communities &bull; Condominiums &bull; HOAs &bull; Townhomes
              </p>
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div className="relative border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <dl className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-200">
              {stats.map(({ value, label }) => (
                <div key={label} className="py-8 px-4 lg:px-10 text-center lg:text-left">
                  <dd className="font-display text-3xl lg:text-4xl font-light text-ink mb-1">{value}</dd>
                  <dt className="text-[10px] uppercase tracking-luxe text-slate-500">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <TrustBar />

      {/* ── Flagship: the City of Chicago ──────────────────────── */}
      <section className="bg-ink text-paper border-b border-paper/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Link
            to="/property-management-chicago"
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-10"
          >
            <div>
              <p className="text-[10px] uppercase tracking-luxe text-gold-300 mb-3">The City</p>
              <span className="font-display font-light text-3xl lg:text-4xl">
                Property Management in <em className="font-medium text-gold-300">Chicago.</em>
              </span>
            </div>
            <span className="inline-flex items-center gap-3 text-[10px] uppercase tracking-luxe text-paper/60 group-hover:text-gold-300 transition-colors duration-300">
              The citywide page <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
            </span>
          </Link>
        </div>
      </section>

      {/* ── Regional hub: Chicago's North Shore ───────────────── */}
      <section className="bg-ink text-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Link to="/property-management-north-shore" className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-10">
            <div>
              <p className="text-[10px] uppercase tracking-luxe text-gold-300 mb-3">The Region</p>
              <span className="font-display font-light text-3xl lg:text-4xl">Property Management on the <em className="font-medium text-gold-300">North Shore.</em></span>
            </div>
            <span className="inline-flex items-center gap-3 text-[10px] uppercase tracking-luxe text-paper/60 group-hover:text-gold-300 transition-colors duration-300">The North Shore hub <ArrowRight className="w-4 h-4" strokeWidth={1.25} /></span>
          </Link>
        </div>
      </section>

      {/* ── Regional service-area index ───────────────────────── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {[
            { title: 'Chicago Neighborhoods', areas: chicagoNeighborhoods, hub: '/property-management-chicago' },
            { title: 'North Shore Communities', areas: northShoreCommunities, hub: '/property-management-north-shore' },
            { title: 'Northwest suburban communities', areas: northwestSuburbCommunities, hub: '/service-areas' },
          ].map(({ title, areas, hub }) => (
            <div key={title} className="border-t border-slate-200 py-12 first:pt-0 first:border-t-0">
              <div className="flex flex-wrap items-baseline justify-between gap-5 mb-8">
                <h2 className="font-display font-light text-3xl lg:text-4xl text-ink">{title}</h2>
                {hub !== '/service-areas' && (
                  <Link to={hub} className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-500">Explore the regional hub <ArrowRight className="w-4 h-4" /></Link>
                )}
              </div>
              <div className="columns-2 md:columns-3 lg:columns-4 gap-x-10 border-t border-slate-200 pt-7">
                {areas.map((neighborhood) => (
                  <Link key={neighborhood.slug} to={`/property-management-${neighborhood.slug}`} className="group block break-inside-avoid py-2.5">
                    <span className="font-light text-ink group-hover:text-gold-600 border-b border-transparent group-hover:border-gold-400 transition-colors duration-300">{neighborhood.name}</span>
                    <span className="ml-2.5 text-[11px] uppercase tracking-luxe text-slate-600 whitespace-nowrap">{neighborhood.zipCodes.join(' · ')}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Core management practices & board guides ───────────── */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-gold-600 mb-4 flex items-center gap-4">
            <span className="accent-rule" />
            Management Practices &amp; Board Guides
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <Link to="/services/condominium-management" className="border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors flex items-center justify-between gap-2">
              <span className="font-medium text-ink">Condominium Management</span>
              <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
            </Link>
            <Link to="/services/hoa-management" className="border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors flex items-center justify-between gap-2">
              <span className="font-medium text-ink">HOA Management</span>
              <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
            </Link>
            <Link to="/services/townhome-management" className="border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors flex items-center justify-between gap-2">
              <span className="font-medium text-ink">Townhome Management</span>
              <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
            </Link>
            <Link to="/how-to-switch-condo-management-companies-illinois" className="border border-slate-200 bg-paper px-5 py-4 hover:border-gold-500 transition-colors flex items-center justify-between gap-2">
              <span className="font-medium text-ink">Illinois Switch Guide</span>
              <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Quick answers ──────────────────────────────────────── */}
      <section className="py-16 lg:py-20 bg-paper border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
          <h2 className="font-display font-light text-3xl lg:text-4xl text-ink mb-8">Quick answers</h2>
          <dl className="divide-y divide-slate-200 border-y border-slate-200">
            {quickAnswers.map(({ q, a }) => (
              <div key={q} className="py-5 grid gap-2 sm:grid-cols-12">
                <dt className="font-display text-xl text-ink sm:col-span-5">{q}</dt>
                <dd className="text-slate-700 sm:col-span-7">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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
            <span className="accent-rule" /> Beyond the Map <span className="accent-rule" />
          </p>
          <h2 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl leading-[1.06] mb-8 text-balance">
            Don&rsquo;t see your
            {' '}<br />
            <em className="font-medium text-gold-300">neighborhood?</em>
          </h2>
          <p className="text-paper/55 text-lg font-light leading-relaxed mb-12 max-w-2xl mx-auto">
            We're always expanding our service area across Chicagoland. Contact us to discuss your
            property management needs — we'd love to see how we can help your community.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-gold-400 hover:bg-gold-300 text-ink font-medium px-9 py-4 transition-colors duration-300 text-sm tracking-wide"
            >
              Get a Free Proposal
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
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
