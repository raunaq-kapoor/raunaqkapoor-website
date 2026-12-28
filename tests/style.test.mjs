import { test } from 'node:test';
import assert from 'node:assert/strict';
import { css, html, exists } from './helpers.mjs';

const token = (name) => (css().match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`)) || [])[1];

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
// Body of the first @media block whose query matches `query`.
const mediaBlock = (query) => {
  const s = css();
  const i = s.indexOf(query);
  if (i < 0) return '';
  let depth = 0;
  for (let j = s.indexOf('{', i); j < s.length; j++) {
    if (s[j] === '{') depth++;
    if (s[j] === '}' && --depth === 0) return s.slice(i, j);
  }
  return '';
};

test('colour tokens match the spec', () => {
  assert.equal(token('paper'), '#f6f1e9');
  assert.equal(token('ink'), '#1a1714');
  assert.equal(token('text'), '#2a2622');
  assert.equal(token('accent'), '#b4441f');
  assert.equal(token('rule'), '#d8cfc3');
  assert.ok(token('muted'));
});

test('muted and accent text are readable on paper (WCAG AA 4.5:1)', () => {
  assert.ok(contrast(token('muted'), token('paper')) >= 4.5, `muted ${contrast(token('muted'), token('paper'))}`);
  assert.ok(contrast(token('accent'), token('paper')) >= 4.5, `accent ${contrast(token('accent'), token('paper'))}`);
});

test('font stacks fall back gracefully', () => {
  assert.ok(css().includes("'Fraunces', Georgia, serif"));
  assert.ok(css().includes("'Instrument Sans', system-ui, sans-serif"));
});

test('content is only hidden before the fade when JS is running', () => {
  const hidden = [...css().replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{[^}]*opacity:\s*0\s*[;}]/g)].map((m) => m[1].trim());
  assert.ok(hidden.length > 0, 'expected a hidden .reveal rule');
  for (const sel of hidden) {
    for (const part of sel.split(',')) assert.match(part.trim(), /^\.js\s+\.reveal/, part);
  }
  assert.ok(exists('main.js'));
});

test('reduced motion turns the fade off', () => {
  const block = mediaBlock('@media (prefers-reduced-motion: reduce)');
  assert.match(block, /\.reveal/);
  assert.match(block, /transition:\s*none/);
  assert.match(block, /opacity:\s*1/);
});

test('phone layout exists', () => {
  assert.ok(mediaBlock('@media (max-width: 700px)'));
});

test('header, entries and project rows are marked to reveal', () => {
  const count = (re) => (html().match(re) || []).length;
  assert.equal(count(/<header[^>]*class="[^"]*\breveal\b/g), 1);
  assert.equal(count(/<article class="entry reveal"/g), 5);
  assert.equal(count(/<li class="reveal"/g), 3);
});

test('project rows anchor the stretched link without relying on :has()', () => {
  const rules = [...css().matchAll(/([^{}]+)\{([^}]*)\}/g)]
    .filter(([, sel, body]) => /(^|,)\s*\.projects li\s*$/.test(sel.trim()) && /position:\s*relative/.test(body));
  assert.ok(rules.length > 0, 'expected `.projects li { position: relative }` outside :has()');
});

test('printing shows every section, scrolled to or not', () => {
  const block = mediaBlock('@media print');
  assert.match(block, /\.reveal/);
  assert.match(block, /opacity:\s*1/);
});

test('js class is set before first paint, not by the deferred script', () => {
  const head = html().split('</head>')[0];
  assert.match(head, /<script>document\.documentElement\.classList\.add\('js'\)<\/script>/);
  assert.ok(head.indexOf("classList.add('js')") < head.indexOf('style.css'), 'inline script should come before the stylesheet');
});
