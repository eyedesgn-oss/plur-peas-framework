import { sanitizeMaybeMarkdown, mergeSeo, createBuildCanonicalUrl } from '../packages/web-core/index.mjs';

const seo = mergeSeo({metaTitle: sanitizeMaybeMarkdown('**Example site**')}, {metaImage: '/preview.png'});
const canonical = createBuildCanonicalUrl({
  routes: {home: {kind: 'static'}},
  routeKinds: {STATIC: 'static'},
  buildUrl: () => 'https://example.com/',
});

console.log({seo, canonical: await canonical('home')});
