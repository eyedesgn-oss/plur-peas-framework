# Website starter

A runnable reference site using Next.js, React, and the repository's Web Core helpers. All content is fictional. It is not a generator, a CMS, an order system, or a deploy configuration. The catalogue API is read-only and the health endpoint reports process readiness, not a database check.

## Run locally

From this directory, with Node.js 22 or newer and npm:

```sh
npm ci
npm run build
npm start -- --hostname 127.0.0.1 --port 3100
```

With the server running, run `npm run smoke` in a second terminal. The test checks the home, catalogue, product, missing product, catalogue API and health routes. For edits, use `npm run dev -- --hostname 127.0.0.1 --port 3100`.

| URL | Contract |
| --- | --- |
| `/` | Entry page |
| `/catalogue` | Responsive, server-rendered listing |
| `/catalogue/[slug]` | Generated product detail; unknown slugs return 404 |
| `/api/v1/catalogue` | Versioned fixture JSON; writes are not supported |
| `/api/health` | Process readiness JSON |

Canonical URLs use the reserved example domain and demo pages opt out of indexing. Set a real origin and review indexing separately before reusing this starter for production. Do not copy real customer data into the fixtures. This directory has no API keys, database, external calls at runtime, or forms that collect data.

Dependency references: [Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [React versions](https://react.dev/versions), and exact resolution in the npm lockfile.
