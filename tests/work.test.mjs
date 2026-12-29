import { test } from 'node:test';
import assert from 'node:assert/strict';
import { html, section, exists } from './helpers.mjs';

const entries = (id) => [...section(id).matchAll(/<article class="entry[^"]*">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
const orgsIn = (id, orgs) => {
  const e = entries(id);
  assert.equal(e.length, orgs.length, `${id} entry count`);
  orgs.forEach((org, i) => assert.match(e[i], new RegExp(`<h3[^>]*>[\\s\\S]*${org}`), org));
};

test('work section: three jobs in order', () => {
  assert.match(section('work'), /<h2[^>]*>Work<\/h2>/);
  orgsIn('work', ['eBay', 'Amazon', 'Mu Sigma']);
});

test('education section: two schools in order, after work', () => {
  assert.match(section('education'), /<h2[^>]*>Education<\/h2>/);
  orgsIn('education', ['University of Notre Dame', 'Manipal Institute of Technology']);
  assert.ok(html().indexOf('id="work"') < html().indexOf('id="education"'));
});

test('date ranges present', () => {
  for (const [id, d] of [['work', '2023 – now'], ['work', '2018 – 2021'], ['work', '2015 – 2018'], ['education', '2021 – 2023'], ['education', '2011 – 2015']]) {
    assert.ok(section(id).includes(d), `${id}: ${d}`);
  }
});

test('outcome lines verbatim', () => {
  const outcomes = [
    '$300M in GMV growth from expanding Authenticity Guarantee into new categories and into the UK and Germany',
    '60% faster delivery for buyers with a new pre-authentication and consignment model',
    '$500K+ lower operating costs from an LLM-first approach to authentication',
    '$2.2M saved, and 24% fewer refund contacts, by launching instant refunds for cancellations before shipping',
    '4% higher Prime retention from re-engagement campaigns for lapsed members',
    'A go-to-market strategy that helped a pharma launch grow from $8M to $50M in sales in two years',
    'Designed the order defect rate Walmart.com used to flag non-compliant sellers',
  ];
  for (const o of outcomes) assert.ok(section('work').includes(`<li>${o}</li>`), o);
});

test('eBay sentence states the business scale', () => {
  assert.ok(section('work').includes('$2B+ luxury, fashion and collectibles'));
});

test('each timeline entry shows its organisation logo, stored on the site', () => {
  const expected = [
    ['work', 'logos/ebay.png'], ['work', 'logos/amazon.png'], ['work', 'logos/mu-sigma.png'],
    ['education', 'logos/notre-dame.png'], ['education', 'logos/manipal.png'],
  ];
  const all = [...entries('work'), ...entries('education')];
  expected.forEach(([, src], i) => {
    assert.match(all[i], new RegExp(`<img class="logo" src="${src}" alt="" width="28" height="28"`), src);
    assert.ok(exists(src), `${src} missing`);
  });
  assert.doesNotMatch(html(), /class="mark"/);
});
