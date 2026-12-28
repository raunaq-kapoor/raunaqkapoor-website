import { test } from 'node:test';
import assert from 'node:assert/strict';
import { section } from './helpers.mjs';

const work = () => section('work');

test('five timeline entries in order', () => {
  const entries = [...work().matchAll(/<article class="entry[^"]*">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
  assert.equal(entries.length, 5);
  const orgs = ['eBay', 'University of Notre Dame', 'Amazon', 'Mu Sigma', 'Manipal Institute of Technology'];
  orgs.forEach((org, i) => assert.match(entries[i], new RegExp(`<h3[^>]*>[\\s\\S]*${org}`), org));
});

test('date ranges present', () => {
  for (const d of ['2023 – now', '2021 – 2023', '2018 – 2021', '2015 – 2018', '2011 – 2015']) {
    assert.ok(work().includes(d), d);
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
  for (const o of outcomes) assert.ok(work().includes(`<li>${o}</li>`), o);
});

test('eBay sentence states the business scale', () => {
  assert.ok(work().includes('$2B+ luxury, fashion and collectibles'));
});
