import { test, expect } from '@playwright/test';

test('synthetic payload stays within a basic size budget', async ({ request }) => {
  const page = await request.get('/catalogue');
  expect(page.status()).toBe(200);
  expect((await page.body()).byteLength).toBeLessThan(80 * 1024);
  const api = await request.get('/api/v1/catalogue');
  expect(api.status()).toBe(200);
  expect((await api.body()).byteLength).toBeLessThan(8 * 1024);
});
