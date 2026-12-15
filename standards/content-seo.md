# Content, SEO and Discoverability

## Content integrity

Use verified business facts, product specifications and approved copy. Maintain one meaningful primary heading and a logical heading hierarchy; technical notation, numerical values, units and links must survive typography processing. Ensure meaningful content is present in rendered HTML, not hidden solely for crawlers.

## Metadata and URL contract

- Provide descriptive title, meta description, canonical URL, Open Graph metadata and appropriate image alternatives.
- Establish stable URL and redirect rules. An in-page anchor is not an independent indexed page.
- Keep robots directives, sitemap, canonical URLs, redirect targets, response status and language metadata consistent.
- Use structured data only where the actual content supports it. Validate the markup; do not guarantee rich results.
- Keep private pages protected by real authentication; noindex is not a security control.
- On permitted launch, verify public URLs, metadata previews, crawlability, and search-console evidence. Do not claim indexing, rankings, GEO or AEO results without evidence.

## Reusable engineering

See the [web-core module](../packages/web-core/README.md) for metadata text normalization, metadata fallback and static canonical route resolution. These are building blocks, not a full SEO auditor.
