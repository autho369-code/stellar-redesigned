import { expect, test, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';

// MOCKED/LOCAL. Web3Forms and the ops lead endpoint are intercepted.
// Nothing in this file is a production submission.

const SHOTS = 'test-results/conversion';
mkdirSync(SHOTS, { recursive: true });

async function stubAnalytics(page: Page) {
  await page.addInitScript(() => {
    const calls: unknown[] = [];
    (window as unknown as { __events: unknown[] }).__events = calls;
    Object.defineProperty(window, 'va', {
      configurable: true,
      get: () => (...args: unknown[]) => calls.push(args),
      set: () => {},
    });
  });
}

const events = (page: Page) =>
  page.evaluate(() =>
    ((window as unknown as { __events: [string, { name: string; data?: Record<string, string> }][] }).__events)
      .filter((call) => call[0] === 'event')
      .map((call) => call[1]),
  );

async function mockAccepted(page: Page, posts: Record<string, string>[]) {
  await page.route('https://api.web3forms.com/**', async (route) => {
    posts.push(route.request().postDataJSON());
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
  });
  await page.route('**/rest/v1/website_leads', (route) => route.fulfill({ status: 201, body: '' }));
}

async function focusTarget(page: Page): Promise<string> {
  return page.evaluate(() => {
    const active = document.activeElement;
    const form = document.querySelector('#proposal-form form');
    const section = document.getElementById('proposal-form');
    const name = document.getElementById('name');
    if (active === form) return 'form';
    if (active === name) return 'name';
    if (active === section) return 'section';
    return active instanceof HTMLElement ? `${active.tagName}#${active.id}` : 'none';
  });
}

async function formIsClearOfChrome(page: Page): Promise<string> {
  return page.evaluate(() => {
    const section = document.getElementById('proposal-form');
    const header = document.querySelector('[data-site-header]');
    const name = document.getElementById('name');
    const bar = document.querySelector('[data-mobile-call-bar]');
    if (!section || !header || !name) return 'missing';
    const headerBottom = header.getBoundingClientRect().bottom;
    const nameBox = name.getBoundingClientRect();
    const barTop = bar instanceof HTMLElement && bar.getClientRects().length > 0
      ? bar.getBoundingClientRect().top
      : window.innerHeight;
    const nameClear = nameBox.top >= headerBottom - 2 && nameBox.bottom <= barTop + 2 && nameBox.top < barTop - 8;
    const sectionClear = section.getBoundingClientRect().top >= headerBottom - 2;
    return nameClear && sectionClear ? 'ok' : `header:${Math.round(headerBottom)} section:${Math.round(section.getBoundingClientRect().top)} name:${Math.round(nameBox.top)} bar:${Math.round(barTop)}`;
  });
}

test.describe('pricing proposal CTAs', () => {
  test.beforeEach(async ({ page }) => {
    await stubAnalytics(page);
  });

  test('desktop hero, bottom and header buttons track once and open the form', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/pricing');
    await page.waitForSelector('html[data-app-ready]');

    const hero = page.getByRole('link', { name: 'Request Your Exact Quote' });
    await expect(hero).toHaveAttribute('data-proposal-cta', 'pricing-hero');
    await expect(hero).toHaveAttribute('data-proposal-page', '/pricing');
    const bottom = page.getByRole('link', { name: 'Request a Proposal' });
    await expect(bottom).toHaveAttribute('data-proposal-cta', 'pricing-bottom');
    await expect(bottom).toHaveAttribute('data-proposal-page', '/pricing');
    const header = page.getByRole('link', { name: 'Get my flat-fee proposal' });
    await expect(header).toHaveAttribute('data-proposal-cta', 'header');
    await expect(header).toHaveAttribute('data-proposal-page', '/pricing');

    await expect(page.locator('#proposal-form label[for="name"]')).toHaveCount(1);
    await expect(page.locator('#proposal-form label[for="email"]')).toHaveCount(1);

    await hero.click();
    await expect.poll(() => formIsClearOfChrome(page), { timeout: 8000 }).toBe('ok');
    await expect.poll(() => focusTarget(page), { timeout: 8000 }).toMatch(/^(form|name|section)$/);
    await page.screenshot({ path: `${SHOTS}/pricing-hero-desktop.jpg` });

    await page.evaluate(() => window.scrollTo(0, 0));
    await bottom.click();
    await expect.poll(() => formIsClearOfChrome(page), { timeout: 8000 }).toBe('ok');

    await page.evaluate(() => window.scrollTo(0, 0));
    await header.click();
    await expect.poll(() => formIsClearOfChrome(page), { timeout: 8000 }).toBe('ok');
    await expect.poll(() => focusTarget(page), { timeout: 8000 }).toMatch(/^(form|name|section)$/);
    await page.screenshot({ path: `${SHOTS}/pricing-header-desktop.jpg` });

    const hits = (await events(page)).filter((event) => event.name === 'Proposal CTA Click');
    expect(hits.map((event) => event.data?.placement)).toEqual(['pricing-hero', 'pricing-bottom', 'header']);
    expect(hits.every((event) => event.data?.page === '/pricing')).toBe(true);
  });

  test('mobile menu proposal button closes the menu, tracks once, and shows the form', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/pricing');
    await page.waitForSelector('html[data-app-ready]');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menuLink = page.getByRole('dialog').getByRole('link', { name: 'Get my flat-fee proposal' });
    await expect(menuLink).toHaveAttribute('data-proposal-cta', 'mobile-menu');
    await expect(menuLink).toHaveAttribute('data-proposal-page', '/pricing');
    await menuLink.click();
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect.poll(() => formIsClearOfChrome(page), { timeout: 8000 }).toBe('ok');
    await expect.poll(() => focusTarget(page), { timeout: 8000 }).toMatch(/^(form|name|section)$/);
    await page.screenshot({ path: `${SHOTS}/pricing-mobile-menu.jpg` });
    const hits = (await events(page)).filter((event) => event.name === 'Proposal CTA Click');
    expect(hits).toHaveLength(1);
    expect(hits[0].data?.placement).toBe('mobile-menu');
  });

  test('sticky bar tracking is unchanged and still fires once', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/pricing');
    await page.waitForSelector('html[data-app-ready]');
    const bar = page.locator('[data-mobile-call-bar] a[href="#proposal-form"]');
    await expect(bar).toHaveAttribute('data-proposal-cta', 'sticky-bar');
    await expect(bar).toHaveAttribute('data-proposal-page', '/pricing');
    await bar.click();
    await expect.poll(() => formIsClearOfChrome(page), { timeout: 8000 }).toBe('ok');
    const hits = (await events(page)).filter((event) => event.name === 'Proposal CTA Click');
    expect(hits).toHaveLength(1);
    expect(hits[0].data).toEqual({ placement: 'sticky-bar', page: '/pricing' });
    await page.screenshot({ path: `${SHOTS}/pricing-sticky-bar-phone.jpg` });
  });
});

test.describe('hash arrival', () => {
  test('first load of /pricing#proposal-form clears the header on desktop and phone', async ({ page }) => {
    for (const viewport of [
      { width: 1440, height: 900, shot: `${SHOTS}/hash-first-load-desktop.jpg` },
      { width: 390, height: 844, shot: `${SHOTS}/hash-first-load-phone.jpg` },
    ]) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/pricing#proposal-form');
      await page.waitForSelector('html[data-app-ready]');
      await expect(page.locator('#proposal-form form')).toBeVisible();
      await expect.poll(() => formIsClearOfChrome(page), { timeout: 8000 }).toBe('ok');
      await expect.poll(() => focusTarget(page), { timeout: 8000 }).toMatch(/^(form|name|section)$/);
      await page.screenshot({ path: viewport.shot });
    }
  });

  test('SPA navigation to /pricing#proposal-form scrolls after the lazy chunk', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/about');
    await page.waitForSelector('html[data-app-ready]');
    await page.evaluate(() => {
      window.history.pushState(null, '', '/pricing#proposal-form');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    await expect(page.locator('#proposal-form form')).toBeVisible({ timeout: 15000 });
    await expect.poll(() => formIsClearOfChrome(page), { timeout: 8000 }).toBe('ok');
    await expect.poll(() => focusTarget(page), { timeout: 8000 }).toMatch(/^(form|name|section)$/);
    await page.screenshot({ path: `${SHOTS}/hash-spa-desktop.jpg` });
  });
});

test.describe('mocked proposal submission', () => {
  test.beforeEach(async ({ page }) => {
    await stubAnalytics(page);
  });

  for (const steps of [0, 1, 2]) {
    test(`MOCKED submit from step ${steps + 1} with only name and email`, async ({ page }) => {
      const posts: Record<string, string>[] = [];
      await mockAccepted(page, posts);
      await page.goto('/pricing');
      await page.waitForSelector('#proposal-form form');
      const form = page.locator('#proposal-form');
      await form.locator('#name').fill('Ada Board');
      await form.locator('#email').fill('ada@example.com');
      for (let index = 0; index < steps; index += 1) await form.locator('[data-step-next]').click();
      expect(posts).toHaveLength(0);
      await form.locator('button[type="submit"]').click();
      await page.waitForURL('**/contact/thanks');
      expect(posts).toHaveLength(1);
      expect(posts[0]).toMatchObject({ name: 'Ada Board', email: 'ada@example.com', lead_source: 'pricing-form' });
      const hits = (await events(page)).filter((event) => event.name === 'Contact Form Submit');
      expect(hits).toHaveLength(1);
      expect(JSON.stringify(hits[0].data)).not.toContain('Ada Board');
      expect(JSON.stringify(hits[0].data)).not.toContain('ada@example.com');
    });
  }

  test('MOCKED Next and Back never submit', async ({ page }) => {
    const posts: Record<string, string>[] = [];
    await mockAccepted(page, posts);
    await page.goto('/contact');
    await page.waitForSelector('#name');
    await page.locator('#name').fill('Ada Board');
    await page.locator('#email').fill('ada@example.com');
    const next = page.locator('[data-step-next]');
    await expect(next).toHaveAttribute('type', 'button');
    await next.click();
    const back = page.getByRole('button', { name: 'Back' });
    await expect(back).toHaveAttribute('type', 'button');
    await back.click();
    await next.click();
    await back.click();
    expect(posts).toHaveLength(0);
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(0);
  });

  test('MOCKED rejection keeps the data, and a later success converts once', async ({ page }) => {
    let mode: 'reject' | 'accept' = 'reject';
    const posts: Record<string, string>[] = [];
    await page.route('https://api.web3forms.com/**', async (route) => {
      posts.push(route.request().postDataJSON());
      if (mode === 'reject') {
        await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":false}' });
        return;
      }
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
    });
    await page.route('**/rest/v1/website_leads', (route) => route.fulfill({ status: 201, body: '' }));
    await page.goto('/pricing');
    const form = page.locator('#proposal-form');
    await form.locator('#name').fill('Ada Board');
    await form.locator('#email').fill('ada@example.com');
    await form.locator('#property_address').fill('1 Example Ave');
    await form.locator('button[type="submit"]').click();
    await expect(form.getByRole('alert')).toContainText(/could not be submitted/i);
    await expect(form.locator('#name')).toHaveValue('Ada Board');
    await expect(form.locator('#email')).toHaveValue('ada@example.com');
    await expect(form.locator('#property_address')).toHaveValue('1 Example Ave');
    expect(page.url()).not.toContain('/contact/thanks');
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(0);

    mode = 'accept';
    await form.locator('button[type="submit"]').click();
    await page.waitForURL('**/contact/thanks');
    expect(posts).toHaveLength(2);
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(1);
  });

  test('MOCKED HTTP 500 and a bad JSON body do not convert', async ({ page }) => {
    await page.route('https://api.web3forms.com/**', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: '{"success":false}' }));
    await page.route('**/rest/v1/website_leads', (route) => route.fulfill({ status: 201, body: '' }));
    await page.goto('/pricing');
    const form = page.locator('#proposal-form');
    await form.locator('#name').fill('Ada Board');
    await form.locator('#email').fill('ada@example.com');
    await form.locator('button[type="submit"]').click();
    await expect(form.getByRole('alert')).toBeVisible();
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(0);

    await page.unroute('https://api.web3forms.com/**');
    await page.route('https://api.web3forms.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/plain', body: 'not-json' }));
    await form.locator('button[type="submit"]').click();
    await expect(form.getByRole('alert')).toBeVisible();
    await expect(form.locator('#name')).toHaveValue('Ada Board');
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(0);
  });

  test('MOCKED double click sends one lead and one conversion', async ({ page }) => {
    const posts: Record<string, string>[] = [];
    let release: () => void = () => {};
    const gate = new Promise<void>((resolve) => { release = resolve; });
    await page.route('https://api.web3forms.com/**', async (route) => {
      posts.push(route.request().postDataJSON());
      await gate;
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
    });
    await page.route('**/rest/v1/website_leads', (route) => route.fulfill({ status: 201, body: '' }));
    await page.goto('/pricing');
    const form = page.locator('#proposal-form');
    await form.locator('#name').fill('Ada Board');
    await form.locator('#email').fill('ada@example.com');
    const submit = form.locator('button[type="submit"]');
    await submit.click();
    await expect(submit).toBeDisabled();
    await submit.click({ force: true });
    expect(posts).toHaveLength(1);
    release();
    await page.waitForURL('**/contact/thanks');
    expect(posts).toHaveLength(1);
    expect(posts[0].submission_id).toBeTruthy();
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(1);
  });

  test('MOCKED honeypot and a direct thank-you visit do not convert', async ({ page }) => {
    const posts: Record<string, string>[] = [];
    await mockAccepted(page, posts);
    await page.goto('/contact');
    await page.waitForSelector('#name');
    await page.locator('#name').fill('Ada Board');
    await page.locator('#email').fill('ada@example.com');
    await page.locator('#botcheck').evaluate((input: HTMLInputElement) => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(input, 'spam-bot');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.locator('button[type="submit"]').click();
    await page.waitForURL('**/contact/thanks');
    expect(posts).toHaveLength(0);
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(0);

    await page.goto('/contact/thanks');
    await page.waitForSelector('html[data-app-ready]');
    expect((await events(page)).filter((event) => event.name === 'Contact Form Submit')).toHaveLength(0);
  });

  test('MOCKED first-touch attribution survives a later page and stays off the lead source', async ({ page }) => {
    const posts: Record<string, string>[] = [];
    await mockAccepted(page, posts);
    await page.goto(
      '/?utm_source=newsletter&utm_medium=email&utm_campaign=spring&utm_term=condo&utm_content=hero&gclid=g-1&gbraid=gb-1&wbraid=wb-1&fbclid=fb-1&msclkid=ms-1',
      { referer: 'https://example.test/board' },
    );
    await page.waitForSelector('html[data-app-ready]');
    await page.evaluate(() => {
      window.history.pushState(null, '', '/pricing');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    const form = page.locator('#proposal-form');
    await expect(form).toBeVisible({ timeout: 15000 });
    await expect(form.locator('input[name="utm_source"]')).toHaveValue('newsletter');
    await expect(form.locator('input[name="utm_medium"]')).toHaveValue('email');
    await expect(form.locator('input[name="utm_campaign"]')).toHaveValue('spring');
    await expect(form.locator('input[name="utm_term"]')).toHaveValue('condo');
    await expect(form.locator('input[name="utm_content"]')).toHaveValue('hero');
    await expect(form.locator('input[name="gclid"]')).toHaveValue('g-1');
    await expect(form.locator('input[name="gbraid"]')).toHaveValue('gb-1');
    await expect(form.locator('input[name="wbraid"]')).toHaveValue('wb-1');
    await expect(form.locator('input[name="fbclid"]')).toHaveValue('fb-1');
    await expect(form.locator('input[name="msclkid"]')).toHaveValue('ms-1');
    await expect(form.locator('input[name="referrer"]')).toHaveValue('https://example.test/board');
    await expect(form.locator('input[name="lead_source"]')).toHaveValue('pricing-form');
    const landing = await form.locator('input[name="landing_page"]').inputValue();
    expect(landing.startsWith('/?utm_source=newsletter')).toBe(true);

    await form.locator('#name').fill('Ada Board');
    await form.locator('#email').fill('ada@example.com');
    await form.locator('button[type="submit"]').click();
    await page.waitForURL('**/contact/thanks');
    expect(posts[0]).toMatchObject({
      lead_source: 'pricing-form',
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'spring',
      utm_term: 'condo',
      utm_content: 'hero',
      gclid: 'g-1',
      referrer: 'https://example.test/board',
    });
    expect(posts[0].landing_page.startsWith('/?utm_source=newsletter')).toBe(true);
    expect(posts[0].lead_source).not.toContain('newsletter');
    const hit = (await events(page)).filter((event) => event.name === 'Contact Form Submit')[0];
    expect(hit.data).toMatchObject({
      source: 'pricing-form',
      page: '/pricing',
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'spring',
      gclid: 'g-1',
    });
    expect(JSON.stringify(hit.data)).not.toContain('ada@example.com');
    expect(JSON.stringify(hit.data)).not.toContain('Ada Board');
  });

  test('MOCKED proposal submit does not request any supabase.co host', async ({ page }) => {
    await page.route('https://api.web3forms.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }));
    await page.goto('/pricing');
    await page.waitForSelector('#proposal-form form');
    await page.waitForLoadState('networkidle');
    const hits: string[] = [];
    let watch = false;
    page.on('request', (req) => {
      if (watch && req.url().includes('supabase.co')) hits.push(req.url());
    });
    const form = page.locator('#proposal-form');
    await form.locator('#name').fill('Ada Board');
    await form.locator('#email').fill('ada@example.com');
    watch = true;
    await form.locator('button[type="submit"]').click();
    await page.waitForURL('**/contact/thanks');
    await page.waitForTimeout(500);
    expect(hits).toEqual([]);
  });
});
