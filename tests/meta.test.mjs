import { test } from 'node:test';
import assert from 'node:assert/strict';
import { html, exists } from './helpers.mjs';

const SITE = 'https://raunaqkapoor.dev/';
const meta = (attr, key) => (html().match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`)) || [])[1];

test('search description is present and short', () => {
  const d = meta('name', 'description');
  assert.ok(d, 'missing description');
  assert.ok(d.length < 160, `${d.length} chars`);
  assert.match(d, /Toronto/);
  assert.doesNotMatch(d, /product leader growing/);
});

test('social preview tags use absolute URLs', () => {
  assert.ok(meta('property', 'og:title'));
  assert.ok(meta('property', 'og:description'));
  assert.equal(meta('property', 'og:url'), SITE);
  assert.equal(meta('property', 'og:image'), `${SITE}og.png`);
  assert.equal(meta('name', 'twitter:card'), 'summary_large_image');
});

test('favicon and preview image exist', () => {
  assert.match(html(), /<link rel="icon"[^>]*href="favicon\.svg"/);
  assert.ok(exists('favicon.svg'));
  assert.ok(exists('og.png'));
});
