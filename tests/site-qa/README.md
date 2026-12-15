# Optional website-starter browser QA

Use Node.js 22+ and locally installed Google Chrome. Dependencies live here;
the root framework neither installs nor runs this suite by default.

1. In `examples/website-starter`: run `npm ci`, `npm run build`, then
   `npm start -- --hostname 127.0.0.1 --port 3100`.
2. In `tests/site-qa`: run `npm ci`, then `npm test`.
   Override the local origin with `SITE_QA_URL` if the server uses another port.
   Production or remote test targets are not accepted.

Checks cover the home page, catalogue, one fixture detail, health/catalogue APIs
and a missing product; mobile 390 px and desktop 1920 px, keyboard navigation,
page overflow, noindex/canonical behavior and axe WCAG A/AA rules. Automated checks
are not a complete accessibility audit or a replacement for real-device review.

The optional local payload test budgets the fixture catalogue HTML (80 KiB) and API response (8 KiB). It is not a Core Web Vitals measurement or a production performance audit.
