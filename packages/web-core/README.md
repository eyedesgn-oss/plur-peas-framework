# Web Core

Dependency-free metadata and routing helpers.

- normalizeText: collapses whitespace.
- stripMarkdown / sanitizeMaybeMarkdown: convert common formatting to metadata text; preserve URL-shaped strings. Not an HTML sanitizer, URL validator or security boundary.
- mergeSeo: shallow metadata merge with nullish image and Open Graph fallback.
- createBuildCanonicalUrl: resolves canonical URLs for static route IDs; returns null for dynamic or missing routes. The caller must supply a trusted route registry and URL builder.

Run from the repository root with Node.js 22 or newer:

```sh
npm test
```

See [example](../../examples/web-core.mjs). No network, secrets or third-party packages are required. The module does not claim full Markdown parsing, dynamic canonical resolution or an SEO audit.
