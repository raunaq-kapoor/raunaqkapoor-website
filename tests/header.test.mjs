import { test } from 'node:test';
import assert from 'node:assert/strict';
import { html, links, exists, section } from './helpers.mjs';

const HEADLINE = 'I grow e-commerce businesses people trust, and build small AI tools on weekends.';
const HEADER_LINKS = [
  ['Newsletter', 'https://raunaq-newsletter.beehiiv.com/'],
  ['Instagram', 'https://www.instagram.com/raunaqkapoor_/'],
  ['LinkedIn', 'https://www.linkedin.com/in/raunaq-kapoor/'],
  ['GitHub', 'https://github.com/raunaq-kapoor'],
  ['Résumé', 'RaunaqKapoor_resume.pdf'],
];

test('page title and name', () => {
  assert.match(html(), /<title>Raunaq Kapoor<\/title>/);
  assert.match(html(), /<h1[^>]*>Raunaq Kapoor<\/h1>/);
});

test('headline appears verbatim', () => {
  assert.ok(html().includes(HEADLINE));
});

test('social links sit in a top bar above the header, in order', () => {
  const h = html();
  assert.ok(h.indexOf('id="social"') > -1 && h.indexOf('id="social"') < h.indexOf('id="top"'), 'top bar should come before the header');
  const bar = links(section('social'));
  assert.deepEqual(bar.map((l) => l.href), HEADER_LINKS.map(([, href]) => href));
  bar.forEach((l, i) => {
    const [label] = HEADER_LINKS[i];
    const name = l.text || (l.attrs.match(/aria-label="([^"]*)"/) || [])[1];
    assert.equal(name, label, `${l.href} should be named ${label}`);
  });
});

test('every social link except Résumé is an icon with a hidden SVG and a tooltip', () => {
  const bar = [...section('social').matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
  assert.equal(bar.length, 5);
  for (const [, attrs, inner] of bar) {
    if (attrs.includes('RaunaqKapoor_resume.pdf')) {
      assert.doesNotMatch(inner, /<svg/);
      continue;
    }
    assert.match(inner, /<svg[^>]*aria-hidden="true"/, attrs);
    assert.match(attrs, /title="[^"]+"/, attrs);
  }
});

test('the header itself no longer carries the links', () => {
  assert.equal(links(section('top')).length, 0);
});

test('profile photo has alt text', () => {
  assert.match(html(), /<img[^>]*src="profile\.jpg"[^>]*alt="[^"]+"/);
});

test('linked files exist', () => {
  assert.ok(exists('RaunaqKapoor_resume.pdf'));
  assert.ok(exists('profile.jpg'));
});

test('no dead # links', () => {
  assert.deepEqual(links().filter((l) => l.href === '#'), []);
});

test('external links open in a new tab safely', () => {
  for (const l of links().filter((l) => l.href?.startsWith('http'))) {
    assert.match(l.attrs, /target="_blank"/, l.href);
    assert.match(l.attrs, /rel="[^"]*noopener/, l.href);
  }
});

test('no root-relative URLs, so the page works under a sub-path too', () => {
  const urls = [...html().matchAll(/(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  assert.deepEqual(urls.filter((u) => u.startsWith('/') && !u.startsWith('//')), []);
});

test('résumé is a plain link, not a highlighted button', () => {
  assert.doesNotMatch(html(), /class="cv"/);
});
