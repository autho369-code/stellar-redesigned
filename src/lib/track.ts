/**
 * Conversion events for Vercel Web Analytics.
 *
 * The app uses two features of `@vercel/analytics`:
 * - `<Analytics />` records a pageview on each page, including /contact/thanks.
 *   Pageviews work on every plan. A direct visit to the thank-you page is only
 *   a pageview. It is not this conversion event.
 * - `track()` sends custom events (Proposal CTA Click, Contact Form Submit,
 *   and the other names below). Custom events need Vercel Pro or Enterprise.
 *   On Hobby the calls are accepted and dropped. Leads are still countable as
 *   page views of /contact/thanks.
 *
 * Plan limits for custom-event properties (Vercel docs, not something we buy):
 * Pro stores 2 properties per event. Pro with the Web Analytics Plus add-on,
 * and Enterprise, store 8. This code sends the non-personal fields below and
 * does not enable Plus. Vercel may keep only the plan's property count.
 *
 * Privacy: never send a name, email address, phone number or message text.
 * Only the property keys listed per event are accepted, and a value that
 * contains an email address is dropped.
 */
import { track } from '@vercel/analytics';
import { containsEmail } from './attribution';

export const EVENT_PROPERTIES = {
  'Contact Form Submit': [
    'source',
    'page',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'landing_page',
    'referrer',
    'gclid',
    'gbraid',
    'wbraid',
    'fbclid',
    'msclkid',
  ],
  'Phone Click': ['location', 'page'],
  'Email Click': ['location', 'page'],
  'Proposal CTA Click': ['placement', 'page'],
  'Proposal Tool Started': ['tool'],
  'Proposal Tool Completed': ['tool'],
  'Board Toolkit Download': ['file'],
  'Review Link Click': ['location'],
} as const;

export type TrackEventName = keyof typeof EVENT_PROPERTIES;

const MAX_VALUE_LENGTH = 254;
const BLOCKED_KEYS = new Set([
  'name',
  'email',
  'phone',
  'message',
  'from_name',
  'replyto',
  'company',
  'property_address',
]);

/** The object that would be sent to Vercel. Empty values and contact details are left out. */
export function buildTrackData(
  name: TrackEventName,
  props: Record<string, string | undefined> = {},
): Record<string, string> {
  const allowed: readonly string[] = EVENT_PROPERTIES[name];
  const clean: Record<string, string> = {};
  if (!allowed) return clean;

  for (const key of allowed) {
    if (BLOCKED_KEYS.has(key)) continue;
    const value = props[key];
    if (typeof value !== 'string' || !value) continue;
    if (containsEmail(value)) continue;
    clean[key] = value.slice(0, MAX_VALUE_LENGTH);
  }
  return clean;
}

export function trackEvent(name: TrackEventName, props: Record<string, string | undefined> = {}): void {
  // No-op in development so local testing never pollutes the reports.
  if (import.meta.env.DEV) return;

  try {
    track(name, buildTrackData(name, props));
  } catch {
    // Analytics must never break the page.
  }
}
