import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

const pages = ['/', '/catalogue', '/catalogue/field-lamp'];

for (const path of pages) {
  test(`${path}: page, indexing guard, responsive layout and accessibility`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /\bnoindex\b/i);
    const canonical = await page.locator('head link[rel="canonical"]').getAttribute('href');
    expect(new URL(canonical, page.url()).pathname).toBe(path);
    const dimensions = await page.evaluate(() => ({
      layout: document.documentElement.clientWidth, content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.layout).toBeLessThanOrEqual(page.viewportSize().width + 1);
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.layout + 1);

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(axe.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(n => n.target) })))
      .toEqual([]);
  });
}

test('keyboard can reach a catalogue detail link', async ({ page }) => {
  await page.goto('/catalogue');
  const link = page.locator('main a[href="/catalogue/field-lamp"]').first();
  await expect(link).toBeVisible();
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    if (await link.evaluate(el => el === document.activeElement)) break;
  }
  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/catalogue\/field-lamp$/);
});

test('API contracts and unknown page status', async ({ request }) => {
  const health = await request.get('/api/health');
  expect(health.status()).toBe(200);
  expect(await health.json()).toMatchObject({ status: 'ok' });
  const catalogue = await request.get('/api/v1/catalogue');
  expect(catalogue.status()).toBe(200);
  const { version, products } = await catalogue.json();
  expect(version).toBe('1');
  expect(products).toEqual(expect.arrayContaining([
    expect.objectContaining({ slug: 'field-lamp', name: expect.any(String), description: expect.any(String) }),
  ]));
  expect((await request.get('/catalogue/not-a-fixture')).status()).toBe(404);
});
