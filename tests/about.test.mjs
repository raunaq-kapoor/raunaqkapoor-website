import { test } from 'node:test';
import assert from 'node:assert/strict';
import { html, section } from './helpers.mjs';

const about = () => section('about');

test('about comes right after the header, before work', () => {
  const h = html();
  assert.match(about(), /<h2[^>]*>About<\/h2>/);
  assert.ok(h.indexOf('</header>') < h.indexOf('id="about"'));
  assert.ok(h.indexOf('id="about"') < h.indexOf('id="work"'));
});

test('about text verbatim', () => {
  const text = about().replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const s of [
    'I grew up in Kanpur and Gurgaon in north India, and I\'ve been moving ever since: Manipal, Bengaluru, South Bend, Austin, New York, and now Toronto. Eight cities in 33 years. I\'ve got quite good at unpacking.',
    'I\'m a big cricket fan and an even bigger Arsenal fan. In cricket it\'s India and the Delhi Capitals. In football it\'s Arsenal, through the good seasons and the long ones.',
  ]) assert.ok(text.includes(s), s);
});

test('about stays personal: no London, no side projects', () => {
  assert.doesNotMatch(about(), /London|Nail the Ale|FPL|Equity AI/);
});
