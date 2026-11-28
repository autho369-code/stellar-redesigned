import { ArrowUpRight } from 'lucide-react';
import { GOOGLE_REVIEWS_URL, reviews } from '../data/reviews';

/** Three real Google reviews as cards, with a link to all public reviews. */
/** compact: swipeable row on phones, tighter cards (homepage). */
export default function ReviewCards({ placement, compact = false }: { placement: string; compact?: boolean }) {
  return (
    <>
      <div
        className={compact
          ? '-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3'
          : 'grid gap-6 lg:grid-cols-3'}
        {...(compact ? { tabIndex: 0, role: 'region', 'aria-label': 'Google reviews, swipe for more' } : {})}
      >
        {reviews.map(({ quote, name, context }) => (
          <figure key={name} className={`flex flex-col rounded-[var(--radius-lg)] bg-surface shadow-card ${compact ? 'w-[85%] shrink-0 snap-start p-6 sm:w-auto lg:p-7' : 'p-8'}`}>
            <blockquote className={`font-display text-ink leading-relaxed flex-1 ${compact ? 'text-lg mb-6' : 'text-xl mb-8'}`}>&ldquo;{quote}&rdquo;</blockquote>
            <figcaption className="pt-5 border-t border-line">
              <p className="text-sm font-semibold text-ink">{name}</p>
              <p className="text-sm text-slate-600 mt-1">Google review · {context}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 text-[15px]">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-review-link={placement}
          className="inline-flex items-center gap-2 font-semibold text-ink underline underline-offset-4 hover:text-gold-600"
        >
          Read all our Google reviews
          <ArrowUpRight className="w-4 h-4" aria-hidden />
        </a>
      </p>
    </>
  );
}
