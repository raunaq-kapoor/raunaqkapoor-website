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

test('header links in order with exact hrefs', () => {
  const header = links(section('top'));
  const hrefs = header.map((l) => l.href);
  let last = -1;
  for (const [label, href] of HEADER_LINKS) {
    const i = hrefs.indexOf(href);
    assert.ok(i > last, `${label} (${href}) missing or out of order`);
    assert.ok(header[i].text.startsWith(label), `${href} should be labelled ${label}`);
    last = i;
  }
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
  assert.doesNotMatch(section('top'), /class="cv"/);
});
