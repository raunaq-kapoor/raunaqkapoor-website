import { test } from 'node:test';
import assert from 'node:assert/strict';
import { html, links, section } from './helpers.mjs';

const built = () => section('built');
const rows = () => [...built().matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
const footer = () => (html().match(/<footer\b[\s\S]*?<\/footer>/) || [''])[0];

test('section heading', () => {
  assert.match(built(), /<h2[^>]*>Things I've built<\/h2>/);
});

test('three project rows with the right links', () => {
  const r = rows();
  assert.equal(r.length, 3);
  assert.match(r[0], /Nail the Ale/);
  assert.match(r[0], /href="https:\/\/raunaq-kapoor\.github\.io\/nail-the-ale\/"/);
  assert.match(r[1], /FPL Brief/);
  assert.match(r[1], /href="https:\/\/raunaq-kapoor\.github\.io\/fpl-brief\/"/);
  assert.match(r[2], /Equity AI/);
  assert.match(r[2], /In progress/);
  assert.doesNotMatch(r[2], /<a\b/);
});

test('projects list stays light: no images', () => {
  assert.doesNotMatch(built(), /<img\b/);
});

test('footer has year, newsletter and résumé', () => {
  const f = footer();
  assert.match(f, /id="year"/);
  const hrefs = links(f).map((l) => l.href);
  assert.ok(hrefs.includes('https://raunaq-newsletter.beehiiv.com/'));
  assert.ok(hrefs.includes('/RaunaqKapoor_resume.pdf'));
});

test('old dead links are gone', () => {
  assert.doesNotMatch(html(), /Privacy|Built with/);
});
