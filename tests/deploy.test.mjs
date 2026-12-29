import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const wf = new URL('../.github/workflows/pages.yml', import.meta.url);

test('GitHub Pages workflow tests then deploys public/ from main', () => {
  assert.ok(existsSync(wf), 'missing .github/workflows/pages.yml');
  const y = readFileSync(wf, 'utf8');
  assert.match(y, /branches:\s*\[\s*main\s*\]/);
  assert.match(y, /npm test/);
  assert.match(y, /actions\/upload-pages-artifact@v\d+[\s\S]*path:\s*public/);
  assert.match(y, /actions\/deploy-pages@v\d+/);
});

test('Vercel config is gone', () => {
  assert.ok(!existsSync(new URL('../vercel.json', import.meta.url)));
});
