/**
 * First-touch visit attribution for proposal inquiries.
 *
 * Captured once, on the first page of the visit, then stored in both
 * sessionStorage and localStorage so a later in-app navigation does not
 * replace it. This is separate from the form's lead source / CTA placement.
 *
 * Analytics copies are stripped of anything that looks like an email address.
 * The lead payload keeps the original landing page and referrer.
 */

const STORAGE_KEY = 'stellar-first-touch';

export const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
export const CLICK_ID_FIELDS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'] as const;
export const ATTRIBUTION_FIELDS = [...UTM_FIELDS, ...CLICK_ID_FIELDS, 'landing_page', 'referrer'] as const;

export type AttributionField = (typeof ATTRIBUTION_FIELDS)[number];
export type FirstTouch = Record<AttributionField, string>;

const EMAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const MAX_LENGTH = 500;

export function emptyFirstTouch(): FirstTouch {
  return {
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
    gclid: '',
    gbraid: '',
    wbraid: '',
    fbclid: '',
    msclkid: '',
    landing_page: '',
    referrer: '',
  };
}

function clip(value: string): string {
  return value.slice(0, MAX_LENGTH);
}

function readStore(store: Storage): FirstTouch | null {
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FirstTouch>;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.landing_page !== 'string') return null;
    const next = emptyFirstTouch();
    for (const key of ATTRIBUTION_FIELDS) {
      const value = parsed[key];
      if (typeof value === 'string') next[key] = clip(value);
    }
    return next;
  } catch {
    return null;
  }
}

function writeStore(store: Storage, value: FirstTouch): void {
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage can be blocked. The visit still submits; it just is not remembered.
  }
}

function fromLocation(location: Pick<Location, 'pathname' | 'search'>, referrer: string): FirstTouch {
  const params = new URLSearchParams(location.search);
  const touch = emptyFirstTouch();
  for (const key of [...UTM_FIELDS, ...CLICK_ID_FIELDS]) {
    touch[key] = clip(params.get(key) ?? '');
  }
  touch.landing_page = clip(`${location.pathname}${location.search}`);
  touch.referrer = clip(referrer);
  return touch;
}

/** Read the stored first touch, or record the current page if this is the first one. */
export function captureFirstTouch(
  location?: Pick<Location, 'pathname' | 'search'>,
  referrer?: string,
): FirstTouch {
  const hasWindow = typeof window !== 'undefined';
  if (!hasWindow && !location) return emptyFirstTouch();

  const session = typeof sessionStorage !== 'undefined' ? readStore(sessionStorage) : null;
  if (session) return session;

  const stored = typeof localStorage !== 'undefined' ? readStore(localStorage) : null;
  if (stored) {
    if (typeof sessionStorage !== 'undefined') writeStore(sessionStorage, stored);
    return stored;
  }

  const touch = fromLocation(
    location ?? window.location,
    referrer ?? (typeof document !== 'undefined' ? document.referrer : ''),
  );
  if (typeof sessionStorage !== 'undefined') writeStore(sessionStorage, touch);
  if (typeof localStorage !== 'undefined') writeStore(localStorage, touch);
  return touch;
}

/** Landing page for analytics: path plus the attribution query only, never an email. */
export function analyticsLandingPage(landing: string): string {
  if (!landing) return '';
  try {
    const url = new URL(landing, 'https://www.stellarpropertygroup.com');
    const keep = new URLSearchParams();
    for (const key of [...UTM_FIELDS, ...CLICK_ID_FIELDS]) {
      const value = url.searchParams.get(key);
      if (value && !EMAIL.test(value)) keep.set(key, value.slice(0, 254));
    }
    const query = keep.toString();
    return `${url.pathname}${query ? `?${query}` : ''}`.slice(0, 254);
  } catch {
    const path = landing.split('?')[0] ?? '';
    return EMAIL.test(path) ? '' : path.slice(0, 254);
  }
}

/** Referrer for analytics. An address in the URL is dropped; the site origin is enough. */
export function analyticsReferrer(referrer: string): string {
  if (!referrer) return '';
  if (!EMAIL.test(referrer)) return referrer.slice(0, 254);
  try {
    return new URL(referrer).origin.slice(0, 254);
  } catch {
    return '';
  }
}
