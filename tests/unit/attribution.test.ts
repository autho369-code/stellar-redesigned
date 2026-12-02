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

  it('does not throw when the storage getters themselves throw', () => {
    const originals = {
      sessionStorage: Object.getOwnPropertyDescriptor(window, 'sessionStorage'),
      localStorage: Object.getOwnPropertyDescriptor(window, 'localStorage'),
    };
    const deny = () => {
      throw new DOMException('denied', 'SecurityError');
    };
    Object.defineProperty(window, 'sessionStorage', { configurable: true, get: deny });
    Object.defineProperty(window, 'localStorage', { configurable: true, get: deny });
    try {
      expect(() =>
        captureFirstTouch({ pathname: '/pricing', search: '?utm_source=newsletter' }, 'https://example.test/board'),
      ).not.toThrow();
      expect(captureFirstTouch({ pathname: '/pricing', search: '?utm_source=newsletter' }, 'https://example.test/board')).toMatchObject({
        utm_source: 'newsletter',
        landing_page: '/pricing?utm_source=newsletter',
        referrer: 'https://example.test/board',
      });
    } finally {
      if (originals.sessionStorage) Object.defineProperty(window, 'sessionStorage', originals.sessionStorage);
      if (originals.localStorage) Object.defineProperty(window, 'localStorage', originals.localStorage);
    }
  });
});

describe('analytics copies stay free of contact details', () => {
  it('keeps attribution query keys and drops an email in the landing URL', () => {
    expect(analyticsLandingPage('/pricing?utm_source=newsletter&email=board@example.com&gclid=g-1')).toBe(
      '/pricing?utm_source=newsletter&gclid=g-1',
    );
    expect(analyticsReferrer('https://example.test/path?email=board@example.com')).toBe('https://example.test');
    expect(analyticsReferrer('https://example.test/board?email=ada%40example.com')).toBe('https://example.test');
    expect(analyticsReferrer('https://example.test/board?email=ada%2540example.com')).toBe('https://example.test');
    expect(analyticsLandingPage('/pricing?utm_source=ada%40example.com&gclid=g-1')).toBe('/pricing?gclid=g-1');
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

  it('drops a percent-encoded email in the referrer', () => {
    const data = buildTrackData('Contact Form Submit', {
      source: 'pricing-form',
      page: '/pricing',
      referrer: 'https://example.test/board?email=ada%40example.com',
    });
    expect(data.referrer).toBeUndefined();
    expect(JSON.stringify(data)).not.toContain('ada');
    expect(JSON.stringify(data)).not.toContain('%40');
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
