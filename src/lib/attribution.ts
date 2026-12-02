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

/** True for a literal address and for one that was percent-encoded (`%40` or `%2540`). */
export function containsEmail(value: string): boolean {
  if (EMAIL.test(value)) return true;
  const once = decodeOnce(value);
  if (once !== value && EMAIL.test(once)) return true;
  const twice = decodeOnce(once);
  return twice !== once && EMAIL.test(twice);
}

function decodeOnce(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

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

/**
 * `typeof sessionStorage` is not safe. In a browser that blocks storage, the
 * getter throws SecurityError before the typeof result exists. Ask for the
 * object inside try, and treat any throw as "no storage".
 */
function browserStorage(kind: 'sessionStorage' | 'localStorage'): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    const store = window[kind];
    if (!store) return null;
    store.getItem(STORAGE_KEY);
    return store;
  } catch {
    return null;
  }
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

function safeReferrer(): string {
  try {
    return typeof document === 'undefined' ? '' : document.referrer;
  } catch {
    return '';
  }
}

/** Read the stored first touch, or record the current page if this is the first one. */
export function captureFirstTouch(
  location?: Pick<Location, 'pathname' | 'search'>,
  referrer?: string,
): FirstTouch {
  try {
    if (typeof window === 'undefined' && !location) return emptyFirstTouch();

    const session = browserStorage('sessionStorage');
    const local = browserStorage('localStorage');
    const fromSession = session ? readStore(session) : null;
    if (fromSession) return fromSession;

    const stored = local ? readStore(local) : null;
    if (stored) {
      if (session) writeStore(session, stored);
      return stored;
    }

    const touch = fromLocation(location ?? window.location, referrer ?? safeReferrer());
    if (session) writeStore(session, touch);
    if (local) writeStore(local, touch);
    return touch;
  } catch {
    try {
      return fromLocation(location ?? { pathname: '/', search: '' }, referrer ?? '');
    } catch {
      return emptyFirstTouch();
    }
  }
}

/** Landing page for analytics: path plus the attribution query only, never an email. */
export function analyticsLandingPage(landing: string): string {
  if (!landing) return '';
  try {
    const url = new URL(landing, 'https://www.stellarpropertygroup.com');
    const keep = new URLSearchParams();
    for (const key of [...UTM_FIELDS, ...CLICK_ID_FIELDS]) {
      const value = url.searchParams.get(key);
      if (value && !containsEmail(value)) keep.set(key, value.slice(0, 254));
    }
    const query = keep.toString();
    return `${url.pathname}${query ? `?${query}` : ''}`.slice(0, 254);
  } catch {
    const path = landing.split('?')[0] ?? '';
    return containsEmail(path) ? '' : path.slice(0, 254);
  }
}

function urlCarriesEmail(url: URL): boolean {
  if (containsEmail(url.username) || containsEmail(url.password) || containsEmail(url.pathname) || containsEmail(url.hash)) {
    return true;
  }
  for (const [key, value] of url.searchParams) {
    if (containsEmail(key) || containsEmail(value)) return true;
  }
  return false;
}

/** Referrer for analytics. An address in the URL, encoded or not, is dropped. The origin stays. */
export function analyticsReferrer(referrer: string): string {
  if (!referrer) return '';
  try {
    const url = new URL(referrer);
    if (containsEmail(referrer) || urlCarriesEmail(url)) return url.origin.slice(0, 254);
    return referrer.slice(0, 254);
  } catch {
    return containsEmail(referrer) ? '' : referrer.slice(0, 254);
  }
}
