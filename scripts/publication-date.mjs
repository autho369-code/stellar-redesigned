// Publishing is frozen at 2026-11-30 (owner decision, Dec 1, 2026).
// A guide goes live on its own date only when that date is on or before
// this cutoff. Guides dated after it stay scheduled. To lift the freeze,
// set this to null in BOTH files (keep this file in sync with
// src/utils/publication-date.ts). The daily publisher workflow cannot be
// disabled with the current token; verify-publication-schedule.mjs exits
// non-zero while this is set so the cron cannot commit, push, or ping IndexNow.
export const PUBLISHING_FROZEN_AT = '2026-11-30';

/** Today's calendar date in Chicago, as YYYY-MM-DD. */
export function getChicagoCalendarDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

/** Latest guide date that may be shown: today, but never past the freeze. */
export function getChicagoPublicationDate(date = new Date()) {
  const today = getChicagoCalendarDate(date);
  return PUBLISHING_FROZEN_AT && today > PUBLISHING_FROZEN_AT ? PUBLISHING_FROZEN_AT : today;
}
