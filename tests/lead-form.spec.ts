import { test, expect } from '@playwright/test';

// The three-step proposal form is embedded on the money pages and posts the
// same fields to the same endpoint as /contact, with a fixed lead source.
const pages: [string, string][] = [
  ['/', 'home-form'],
  ['/pricing', 'pricing-form'],
  ['/services/condominium-management', 'service-condominium-management'],
  ['/services/hoa-management', 'service-hoa-management'],
];

for (const [path, source] of pages) {
  test(`proposal form on ${path} sends lead_source ${source}`, async ({ page }) => {
    let posted: Record<string, string> | null = null;
    await page.route('https://api.web3forms.com/**', (route) => {
      posted = route.request().postDataJSON();
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' });
    });
    await page.route('**/api/**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const section = page.locator('#proposal-form');
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator('form')).toBeVisible({ timeout: 15000 });
    await expect(section.getByText('Step 1 of 3')).toBeVisible();
    await expect(section.locator('#name')).toBeVisible();
    await expect(section.locator('#email')).toBeVisible();
    await section.locator('#name').fill('Test Board');
    await section.locator('#email').fill('test@example.com');
    await section.locator('[data-step-next]').click();
    await section.locator('[data-step-next]').click();
    await section.locator('button[type=submit]').click();
    await page.waitForURL('**/contact/thanks');
    expect(posted?.lead_source).toBe(source);
  });
}

test('homepage shows proof figures in the hero, above the fold on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const proof = page.getByRole('list', { name: 'At a glance' });
  await expect(proof).toBeVisible();
  const box = await proof.boundingBox();
  expect(box && box.y + box.height).toBeLessThanOrEqual(844);
});
