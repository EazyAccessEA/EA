// Owner's ruling, 3 Dec 2026: agree what the shop needs first, then give the price.
// The home and offer pages carry no figures, and each paid offer says its price is agreed in writing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../public/${p}`, import.meta.url), 'utf8');
const offers = readdirSync(new URL('../public/services/', import.meta.url)).filter((f) => f.endsWith('.html'));

test('no price figure on the home or offer pages, descriptions included', () => {
  for (const page of ['index.html', 'how-we-work.html', ...offers.map((f) => `services/${f}`)]) {
    assert.deepEqual(read(page).match(/(£|&pound;|&#163;)\s?\d[\d,]*/g) ?? [], [], page);
  }
});

test('each paid offer says its price is agreed in writing', () => {
  for (const f of ['shop-fix', 'moving-your-shop', 'shop-care']) {
    assert.match(read(`services/${f}.html`), /<dt>Price<\/dt><dd>[^<]*agreed in writing/, f);
  }
});

test('every door on the home page opens a page that exists', () => {
  const doors = [...read('index.html').matchAll(/class="door[^"]*" href="\/([^"#]+)/g)].map((m) => m[1]);
  assert.equal(doors.length, 4);
  for (const d of doors) assert.ok(existsSync(new URL(`../public/${d}.html`, import.meta.url)), d);
});

// Owner's rulings, 5 Dec 2026: both audits are free, and we never claim a shop's page costs it orders or sales,
// because there's no proof. So the free audit page promises no prices for fixes and no lost-sales estimate.
test('the free audit page names no fix prices and claims no lost sales', () => {
  const page = read('services/shop-audit.html');
  for (const claim of [/fixed price/i, /costing/i, /cost(s)? you/i, /sales we think/i]) {
    assert.doesNotMatch(page, claim);
  }
});

test('the home page and the audit and fix pages never say a shop is costing itself orders', () => {
  for (const page of ['index.html', 'services/shop-audit.html', 'services/shop-fix.html']) {
    assert.doesNotMatch(read(page), /costing|cost(s)? you/i, page);
  }
});
