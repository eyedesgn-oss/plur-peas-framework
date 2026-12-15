import { defineConfig } from '@playwright/test';

const baseURL = process.env.SITE_QA_URL || 'http://127.0.0.1:3100';
const target = new URL(baseURL);
if (target.protocol !== 'http:' || target.hostname !== '127.0.0.1' || target.pathname !== '/' ||
    target.search || target.hash || target.username || target.password) {
  throw new Error('SITE_QA_URL must be a local HTTP origin on 127.0.0.1');
}

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.mjs',
  workers: 1,
  use: { baseURL: target.origin, channel: 'chrome', headless: true },
  projects: [
    { name: 'mobile-390', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'desktop-1920', use: { viewport: { width: 1920, height: 1080 } } },
  ],
});
