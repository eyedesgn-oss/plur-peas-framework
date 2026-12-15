import { createBuildCanonicalUrl, mergeSeo } from '../../../packages/web-core/index.mjs';

export const products = Object.freeze([
  { slug: 'field-lamp', name: 'Field Lamp', description: 'A compact lamp for a reading corner.' },
  { slug: 'oak-shelf', name: 'Oak Shelf', description: 'A simple shelf for everyday objects.' },
]);
export const findProduct = (slug) => products.find((item) => item.slug === slug);

const paths = new Map([['home', '/'], ['catalogue', '/catalogue'],
  ...products.map(({slug}) => [slug, '/catalogue/' + slug])]);
const canonical = createBuildCanonicalUrl({
  routes: Object.fromEntries([...paths.keys()].map((id) => [id, { kind: 'static' }])),
  routeKinds: { STATIC: 'static' },
  buildUrl: (id) => new URL(paths.get(id), 'https://example.com').href,
});
export async function pageMetadata(id, primary) {
  const seo = mergeSeo(primary, { title: 'Sample Catalogue', description: 'A synthetic website starter.' });
  return { title: seo.title, description: seo.description,
    alternates: { canonical: await canonical(id) }, robots: { index: false, follow: false } };
}
