import { describe, expect, it } from 'vitest';
import {
  analyticsLandingPage,
  analyticsReferrer,
  captureFirstTouch,
  emptyFirstTouch,
} from '../../src/lib/attribution';
import { buildTrackData } from '../../src/lib/track';
import { web3FormsAccepted } from '../../src/lib/web3formsResult';

describe('first-touch attribution', () => {
  it('stores the landing page, referrer, utm fields and click ids once', () => {
    const first = captureFirstTouch(
      {
        pathname: '/pricing',
        search: '?utm_source=newsletter&utm_medium=email&utm_campaign=spring&utm_term=condo&utm_content=hero&gclid=g-1&gbraid=gb-1&wbraid=wb-1&fbclid=fb-1&msclkid=ms-1',
      },
      'https://example.test/board',
    );

    expect(first).toMatchObject({
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'spring',
      utm_term: 'condo',
      utm_content: 'hero',
      gclid: 'g-1',
      gbraid: 'gb-1',
      wbraid: 'wb-1',
      fbclid: 'fb-1',
      msclkid: 'ms-1',
      landing_page: '/pricing?utm_source=newsletter&utm_medium=email&utm_campaign=spring&utm_term=condo&utm_content=hero&gclid=g-1&gbraid=gb-1&wbraid=wb-1&fbclid=fb-1&msclkid=ms-1',
      referrer: 'https://example.test/board',
    });
    expect(sessionStorage.getItem('stellar-first-touch')).toContain('newsletter');
    expect(localStorage.getItem('stellar-first-touch')).toContain('newsletter');

    sessionStorage.clear();
    const restored = captureFirstTouch({ pathname: '/contact', search: '?utm_source=later' }, '');
    expect(restored.utm_source).toBe('newsletter');
    expect(restored.landing_page.startsWith('/pricing')).toBe(true);
    expect(sessionStorage.getItem('stellar-first-touch')).toContain('newsletter');
  });

  it('does not replace an existing session touch', () => {
    captureFirstTouch({ pathname: '/', search: '?utm_source=first' }, 'https://first.test/');
    const second = captureFirstTouch({ pathname: '/pricing', search: '?utm_source=second&gclid=new' }, 'https://second.test/');
    expect(second.utm_source).toBe('first');
    expect(second.gclid).toBe('');
    expect(second.landing_page).toBe('/?utm_source=first');
  });

  it('starts empty when storage is blocked-shaped junk', () => {
    sessionStorage.setItem('stellar-first-touch', '{');
    localStorage.setItem('stellar-first-touch', '{');
    expect(captureFirstTouch({ pathname: '/pricing', search: '' }, '')).toEqual({
      ...emptyFirstTouch(),
      landing_page: '/pricing',
    });
  });
});

describe('analytics copies stay free of contact details', () => {
  it('keeps attribution query keys and drops an email in the landing URL', () => {
    expect(analyticsLandingPage('/pricing?utm_source=newsletter&email=board@example.com&gclid=g-1')).toBe(
      '/pricing?utm_source=newsletter&gclid=g-1',
    );
    expect(analyticsReferrer('https://example.test/path?email=board@example.com')).toBe('https://example.test');
    expect(analyticsReferrer('https://example.test/board')).toBe('https://example.test/board');
  });

  it('sends CTA placement, page and attribution, and never name, email, phone or message', () => {
    const data = buildTrackData('Contact Form Submit', {
      source: 'pricing-form',
      page: '/pricing',
      utm_source: 'newsletter',
      utm_medium: 'email',
      landing_page: '/pricing?utm_source=newsletter',
      referrer: 'https://example.test/board',
      gclid: 'g-1',
      name: 'Ada Board',
      email: 'ada@example.com',
      phone: '773-555-0100',
      message: 'Please call me',
    });

    expect(data).toMatchObject({
      source: 'pricing-form',
      page: '/pricing',
      utm_source: 'newsletter',
      utm_medium: 'email',
      landing_page: '/pricing?utm_source=newsletter',
      referrer: 'https://example.test/board',
      gclid: 'g-1',
    });
    expect(data).not.toHaveProperty('name');
    expect(data).not.toHaveProperty('email');
    expect(data).not.toHaveProperty('phone');
    expect(data).not.toHaveProperty('message');
    expect(JSON.stringify(data)).not.toContain('ada@example.com');
    expect(JSON.stringify(data)).not.toContain('Ada Board');
  });

  it('drops an attribution value that is itself an email address', () => {
    const data = buildTrackData('Contact Form Submit', {
      source: 'pricing-form',
      page: '/pricing',
      utm_source: 'person@example.com',
    });
    expect(data.utm_source).toBeUndefined();
    expect(data.source).toBe('pricing-form');
  });
});

describe('Web3Forms acceptance', () => {
  function response(status: number, body: string): Response {
    return new Response(body, { status, headers: { 'Content-Type': 'application/json' } });
  }

  it('accepts only HTTP 2xx with success true', async () => {
    await expect(web3FormsAccepted(response(200, '{"success":true}'))).resolves.toBe(true);
    await expect(web3FormsAccepted(response(201, '{"success":true}'))).resolves.toBe(true);
    await expect(web3FormsAccepted(response(200, '{"success":false}'))).resolves.toBe(false);
    await expect(web3FormsAccepted(response(200, '{"ok":true}'))).resolves.toBe(false);
    await expect(web3FormsAccepted(response(200, 'not-json'))).resolves.toBe(false);
    await expect(web3FormsAccepted(response(422, '{"success":true}'))).resolves.toBe(false);
    await expect(web3FormsAccepted(response(500, '{"success":false}'))).resolves.toBe(false);
  });
});
