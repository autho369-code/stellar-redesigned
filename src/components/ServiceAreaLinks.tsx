import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Contextual links from service pages to suburb and neighborhood pages
 * that still sit outside the first page of results. Adding this block
 * does not change existing copy. "best" / "leading" language is avoided.
 */

export type ServiceAreaLinksVariant = 'financial' | 'townhome' | 'hoa' | 'condo' | 'pricing';

const VARIANTS: Record<
  ServiceAreaLinksVariant,
  { heading: string; intro: string; headingId: string; links: { to: string; label: string }[] }
> = {
  financial: {
    headingId: 'service-area-links-financial',
    heading: 'Association financial management by community.',
    intro: 'Budgets, reserves, assessment collection and monthly reporting for condo and HOA boards in these Chicago-area communities.',
    links: [
      { to: '/property-management-des-plaines', label: 'HOA financial management in Des Plaines' },
      { to: '/property-management-mount-prospect', label: 'Condo association financial management in Mount Prospect' },
      { to: '/property-management-palatine', label: 'Palatine HOA and condo financial management' },
      { to: '/property-management-schaumburg', label: 'Schaumburg association financial management' },
      { to: '/property-management-arlington-heights', label: 'Arlington Heights condo and HOA financial management' },
      { to: '/property-management-buffalo-grove', label: 'Buffalo Grove association financial management' },
      { to: '/property-management-northbrook', label: 'Northbrook condo financial management' },
      { to: '/property-management-northfield', label: 'Northfield association financial management' },
      { to: '/property-management-north-shore', label: 'North Shore condo and HOA financial management' },
    ],
  },
  townhome: {
    headingId: 'service-area-links-townhome',
    heading: 'Townhome association management in the northwest suburbs.',
    intro: 'Townhome boards in these communities can see how we handle shared exteriors, assessments and vendor work close to home.',
    links: [
      { to: '/property-management-arlington-heights', label: 'Townhome association management in Arlington Heights' },
      { to: '/property-management-palatine', label: 'Palatine townhome HOA management' },
      { to: '/property-management-buffalo-grove', label: 'Buffalo Grove townhome association management' },
      { to: '/property-management-schaumburg', label: 'Schaumburg townhome HOA management' },
      { to: '/property-management-northfield', label: 'Northfield townhome association management' },
      { to: '/property-management-des-plaines', label: 'Des Plaines townhome association management' },
      { to: '/property-management-mount-prospect', label: 'Mount Prospect townhome HOA management' },
      { to: '/property-management-northbrook', label: 'Northbrook townhome association management' },
    ],
  },
  hoa: {
    headingId: 'service-area-links-hoa',
    heading: 'HOA management in the north and northwest suburbs.',
    intro: 'Homeowner association boards in these communities can review local coverage and how we work with Illinois HOAs.',
    links: [
      { to: '/property-management-northbrook', label: 'HOA management in Northbrook' },
      { to: '/property-management-des-plaines', label: 'Des Plaines HOA management' },
      { to: '/property-management-palatine', label: 'Palatine HOA management' },
      { to: '/property-management-schaumburg', label: 'Schaumburg HOA management' },
      { to: '/property-management-arlington-heights', label: 'Arlington Heights HOA management' },
      { to: '/property-management-buffalo-grove', label: 'Buffalo Grove HOA management' },
      { to: '/property-management-mount-prospect', label: 'Mount Prospect HOA management' },
      { to: '/property-management-northfield', label: 'Northfield HOA management' },
      { to: '/property-management-north-shore', label: 'North Shore HOA management' },
      { to: '/property-management-morton-grove', label: 'Morton Grove HOA management' },
      { to: '/property-management-wilmette', label: 'Wilmette HOA management' },
      { to: '/property-management-lake-forest', label: 'Lake Forest HOA management' },
      { to: '/property-management-ravenswood', label: 'Ravenswood HOA management' },
      { to: '/property-management-chicago', label: 'Chicago HOA management' },
    ],
  },
  condo: {
    headingId: 'service-area-links-condo',
    heading: 'Condo management in these Chicago neighborhoods and nearby.',
    intro: 'Condominium boards in these communities can see how we manage associations on their blocks and on the North Shore.',
    links: [
      { to: '/property-management-streeterville', label: 'Streeterville condo management' },
      { to: '/property-management-kenwood', label: 'Kenwood condo association management' },
      { to: '/property-management-old-town', label: 'Old Town condo management' },
      { to: '/property-management-edgewater', label: 'Edgewater condo management' },
      { to: '/property-management-uptown', label: 'Uptown condo association management' },
      { to: '/property-management-northbrook', label: 'Northbrook condo management' },
      { to: '/property-management-north-shore', label: 'North Shore condo management' },
      { to: '/property-management-ravenswood', label: 'Ravenswood condo management' },
      { to: '/property-management-chicago', label: 'Chicago condo and HOA management' },
      { to: '/property-management-morton-grove', label: 'Morton Grove condo management' },
      { to: '/property-management-wilmette', label: 'Wilmette condo management' },
      { to: '/property-management-lake-forest', label: 'Lake Forest condo management' },
    ],
  },
  pricing: {
    headingId: 'service-area-links-pricing',
    heading: 'Management pricing in these Chicago-area communities.',
    intro: 'Boards in these neighborhoods and suburbs can review local coverage and then request a flat-fee proposal from the form on this page.',
    links: [
      { to: '/property-management-chicago', label: 'Chicago condo and HOA management pricing' },
      { to: '/property-management-ravenswood', label: 'Ravenswood condo management pricing' },
      { to: '/property-management-morton-grove', label: 'Morton Grove association management pricing' },
      { to: '/property-management-wilmette', label: 'Wilmette condo management pricing' },
      { to: '/property-management-lake-forest', label: 'Lake Forest HOA management pricing' },
      { to: '/blog/chicago-condo-management-cost', label: 'What Chicago condo management costs' },
      { to: '/services/condominium-management', label: 'Chicago condominium management services' },
      { to: '/services/hoa-management', label: 'Chicago HOA management services' },
    ],
  },
};

interface Props {
  variant: ServiceAreaLinksVariant;
  className?: string;
}

export default function ServiceAreaLinks({ variant, className = '' }: Props) {
  const { heading, intro, headingId, links } = VARIANTS[variant];
  return (
    <section aria-labelledby={headingId} className={`py-16 lg:py-20 bg-white border-t border-slate-200 ${className}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-8">
          <h2 id={headingId} className="font-display font-light text-3xl lg:text-4xl text-ink leading-[1.1] mb-4">
            {heading}
          </h2>
          <p className="text-slate-600 font-light leading-relaxed">{intro}</p>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className="group inline-flex items-start gap-2 text-ink underline decoration-gold-500 underline-offset-4 hover:text-gold-600"
              >
                <span>{label}</span>
                <ArrowRight aria-hidden="true" className="mt-1 w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
