import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeText, sanitizeMaybeMarkdown, mergeSeo, createBuildCanonicalUrl } from './index.mjs';

test('normalizes whitespace', () => {
  assert.equal(normalizeText('  hello\n world  '), 'hello world');
});
test('converts simple Markdown metadata to plain text', () => {
  assert.equal(sanitizeMaybeMarkdown('# Title\n**bold** [link](https://example.com)'), 'Title bold link');
});
test('preserves URL strings and handles empty or non-string inputs', () => {
  assert.equal(sanitizeMaybeMarkdown(' https://example.com/a_b '), 'https://example.com/a_b');
  assert.equal(sanitizeMaybeMarkdown('  '), undefined);
  assert.equal(sanitizeMaybeMarkdown(123), undefined);
});
test('merges metadata using image and Open Graph fallbacks', () => {
  const fallback = {metaTitle: 'Old', metaImage: '/default.png', openGraph: {ogTitle: 'Default'}};
  assert.deepEqual(mergeSeo({metaTitle: 'New', metaImage: null}, fallback), {...fallback, metaTitle: 'New'});
});
test('resolves static routes only, including unknown route handling', async () => {
  const canonical = createBuildCanonicalUrl({routes: {home: {kind: 'static'}, item: {kind: 'dynamic'}}, routeKinds: {STATIC: 'static'}, buildUrl: id => `https://example.com/${id}`});
  assert.equal(await canonical('home'), 'https://example.com/home');
  assert.equal(await canonical('item'), null);
  assert.equal(await canonical('unknown'), null);
});
