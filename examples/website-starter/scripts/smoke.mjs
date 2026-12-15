import assert from 'node:assert/strict';
const origin = process.env.SMOKE_ORIGIN || 'http://127.0.0.1:3100';
const fetchPath = (path, method = 'GET') => fetch(new URL(path, origin), { method, signal: AbortSignal.timeout(10000) });

for (const [path, title] of [['/', 'Sample Catalogue'], ['/catalogue', 'Products'], ['/catalogue/field-lamp', 'Field Lamp']]) {
  const response = await fetchPath(path);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('<h1>' + title + '</h1>'));
  assert.ok(html.includes('rel="canonical"'));
  assert.ok(html.includes('noindex'));
}
assert.equal((await fetchPath('/catalogue/missing')).status, 404);
const response = await fetchPath('/api/v1/catalogue');
assert.equal(response.status, 200);
const catalogue = await response.json();
assert.equal(catalogue.version, '1');
assert.deepEqual(catalogue.products.map((item) => item.slug), ['field-lamp', 'oak-shelf']);
assert.equal((await fetchPath('/api/v1/catalogue', 'POST')).status, 405);
const health = await fetchPath('/api/health');
assert.equal(health.status, 200);
assert.deepEqual(await health.json(), { status: 'ok' });
console.log('PASS: 3 HTML routes, missing-item 404, read-only catalogue API, health API');
