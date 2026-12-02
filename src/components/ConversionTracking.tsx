import { brand } from '../brand/brand.config';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { captureFirstTouch } from '../lib/attribution';
import { recordRoute } from '../lib/leadSource';
import { trackEvent } from '../lib/track';

// One event object is one click. A second listener (StrictMode, or a direct
// handler plus this delegated one) must not record that click again.
const trackedClicks = new WeakSet<Event>();

const MAIN_PHONE_DIGITS = brand.phone.digits;
const MAIN_EMAIL = brand.email;
const LOCATIONS = ['header', 'footer', 'contact', 'cta-mid', 'cta-end', 'area-page'];

function trackLocation(link: Element): string {
  const value = link.closest('[data-track-location]')?.getAttribute('data-track-location') ?? '';
  return LOCATIONS.includes(value) ? value : 'other';
}

/**
 * ONE delegated click listener at the app root, so links in the prerendered
 * markup are covered as soon as the page hydrates. Records non-personal
 * conversion actions only (see src/lib/track.ts).
 */
export default function ConversionTracking() {
  const { pathname } = useLocation();

  useEffect(() => {
    // The app has hydrated and the click listener below is live (tests wait for this).
    document.documentElement.setAttribute('data-app-ready', '');
    recordRoute(pathname);
    // First page of the visit only. Later routes keep the stored touch.
    captureFirstTouch();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (trackedClicks.has(event)) return;
      trackedClicks.add(event);
      const target = event.target as Element | null;
      const link = target?.closest('a');
      if (!link) return;

      const href = link.getAttribute('href') || '';
      const page = window.location.pathname;

      const cta = link.closest('[data-proposal-cta]');
      if (cta) {
        trackEvent('Proposal CTA Click', {
          placement: cta.getAttribute('data-proposal-cta') || undefined,
          page: cta.getAttribute('data-proposal-page') || page,
        });
      }

      if (href.startsWith('tel:')) {
        if (href.replace(/\D/g, '').includes(MAIN_PHONE_DIGITS)) {
          trackEvent('Phone Click', { location: trackLocation(link), page });
        }
      } else if (href.toLowerCase().startsWith(`mailto:${MAIN_EMAIL}`)) {
        trackEvent('Email Click', { location: trackLocation(link), page });
      } else if (link.hasAttribute('data-review-link')) {
        trackEvent('Review Link Click', { location: link.getAttribute('data-review-link') || 'reviews-page' });
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
