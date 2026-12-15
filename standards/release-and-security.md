# Release, Security and Operational Gate

## Test or client preview

Before opening external access, identify the exact candidate, environment, owner, authorized audience and applicable checks. Verify build, critical routes, asset integrity, safe configuration, access controls, forms and server-side authorization. Use synthetic data, isolate credentials, disable live payment, and establish rollback or a way to close access. Do not expose debug endpoints or confidential artifacts. A noindex header does not replace authentication. After approval, verify the real preview URL and version.

## Production checklist

| Area | Acceptance evidence |
| --- | --- |
| Domain and HTTPS | DNS resolution, certificates, redirect behavior, no mixed content, authorized domain ownership |
| Release and recovery | Reproducible build, dependency lock, revision, isolated staging, verified backup/restore and rollback |
| SEO | Real response statuses, crawl directives, sitemap, canonicals, titles, headings, social preview and verified search-console configuration |
| User experience | Target browsers and widths, navigation, keyboard, forms, content and error states |
| Security and privacy | Server-side authorization, input validation, session protection, rate limits, secret handling, data minimization and dependency review |
| Integrations | Verified environment-specific API, email, CMS and form behavior; no unintended live calls |
| Commerce | Authorized sandbox tests, server-derived amount, verified payment state, duplicate-event handling, single fulfillment and reconciliation |
| Performance and reliability | Measured agreed flows, resource budget, logging, operational ownership and explicit load-test limits |
| Publication | Owner approval, identified artifact, actual external URL checks and documented release result |

Record PASS, FAIL, BLOCKED, NOT RUN or NOT APPLICABLE (with reason), owner, date, revision and evidence for each applicable check. Do not use a local build or scanner as proof of end-to-end security.

## Security companion

Document project boundaries and data flow, isolate payment testing, and verify release checks. This procedure does not provide a monitoring service. Do not perform load campaigns or live tests without explicit scope, limits and stop conditions. Never publish client data, access identifiers, secrets or internal infrastructure maps in reusable documentation.
