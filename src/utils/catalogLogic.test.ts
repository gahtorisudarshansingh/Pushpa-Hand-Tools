import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import { INITIAL_REVIEWS } from '../data/reviews';
import {
  buildWhatsAppLink,
  computeReviewStats,
  filterProducts,
  filterReviewsByType,
  generateQuoteRef,
  recommendHammer,
  validateContactForm,
  validateEmail,
  validateRfqForm,
} from './catalogLogic';

test('Catalogue includes all 75 official SKUs across 8 categories with full specs and images', () => {
  assert.equal(PRODUCTS.length, 75);
  assert.equal(PRODUCT_CATEGORIES.length, 8);

  const totalDeclared = PRODUCT_CATEGORIES.reduce((sum, c) => sum + c.skuTotal, 0);
  assert.equal(totalDeclared, 75);

  for (const cat of PRODUCT_CATEGORIES) {
    const actualCount = PRODUCTS.filter((p) => p.category === cat.id).length;
    assert.equal(actualCount, cat.skuTotal, `Category ${cat.id} count mismatch`);
  }

  for (const p of PRODUCTS) {
    assert.ok(p.specs.length >= 4, `${p.sku} should carry complete technical specs`);
    assert.ok(p.images.length >= 1, `${p.sku} should carry at least one image`);
  }
});

test('filterProducts filters accurately by category, weight, handle, SKU number, and technical specs', () => {
  const all = filterProducts(PRODUCTS, {
    category: 'all',
    weight: 'all',
    handle: 'all',
    query: '',
  });
  assert.equal(all.length, 75);

  const crossPeinWooden = filterProducts(PRODUCTS, {
    category: 'sledge-machinist',
    weight: 'medium',
    handle: 'Wooden',
    query: 'cross pein',
  });
  assert.equal(crossPeinWooden.length, 1);
  assert.equal(crossPeinWooden[0].id, 'wooden-handle-cross-pein-hammer');

  const headsOnly = filterProducts(PRODUCTS, {
    category: 'all',
    weight: 'all',
    handle: 'Head Only',
    query: '',
  });
  assert.equal(headsOnly.length, 9);
  assert.ok(headsOnly.every((p) => p.handleType === 'Head Only'));

  const forgedHeadsCat = filterProducts(PRODUCTS, {
    category: 'forged-heads',
    weight: 'all',
    handle: 'Head Only',
    query: '',
  });
  assert.equal(forgedHeadsCat.length, 6);

  // Search inside technical specifications (hardness, string length, SKU code, tip type)
  const hrcMatches = filterProducts(PRODUCTS, {
    category: 'all',
    weight: 'all',
    handle: 'all',
    query: '50 HRC',
  });
  assert.ok(hrcMatches.length >= 1);

  const plumbStringMatches = filterProducts(PRODUCTS, {
    category: 'plumb-bobs-measuring',
    weight: 'all',
    handle: 'all',
    query: '15 m',
  });
  assert.ok(plumbStringMatches.length >= 4);

  const sku60 = filterProducts(PRODUCTS, {
    category: 'all',
    weight: 'all',
    handle: 'all',
    query: 'SKU #60',
  });
  assert.equal(sku60.length, 1);
  assert.equal(sku60[0].skuNumber, 60);

  const magneticTip = filterProducts(PRODUCTS, {
    category: 'screwdrivers-kits',
    weight: 'all',
    handle: 'all',
    query: 'Magnetic Tip',
  });
  assert.ok(magneticTip.length >= 1);
});

test('recommendHammer selects the best Pushpa hammer for each 3-question profile', () => {
  const carpenter = recommendHammer(PRODUCTS, {
    workType: 'carpentry',
    powerLevel: 'everyday',
    gripPreference: 'wood',
  });
  assert.equal(carpenter.primary.id, 'wooden-handle-cross-pein-hammer');

  const mechanic = recommendHammer(PRODUCTS, {
    workType: 'metalwork',
    powerLevel: 'everyday',
    gripPreference: 'wood',
  });
  assert.equal(mechanic.primary.id, 'ball-pein-hammer-with-wooden-handle');

  const demo = recommendHammer(PRODUCTS, {
    workType: 'demolition',
    powerLevel: 'heavy',
    gripPreference: 'wood',
  });
  assert.equal(demo.primary.id, 'sledge-hammer-with-wooden-handle');

  const oemHead = recommendHammer(PRODUCTS, {
    workType: 'metalwork',
    powerLevel: 'precision',
    gripPreference: 'head-only',
  });
  assert.equal(oemHead.primary.id, 'machinist-hammer-head');
});

test('computeReviewStats calculates accurate average and breakdown percentages', () => {
  const stats = computeReviewStats(INITIAL_REVIEWS);
  assert.equal(stats.total, 8);
  assert.equal(stats.average, 4.8);
  const fiveStar = stats.breakdown.find((b) => b.stars === 5);
  assert.equal(fiveStar?.count, 6);
  assert.equal(fiveStar?.percentage, 75);

  const empty = computeReviewStats([]);
  assert.equal(empty.total, 0);
  assert.equal(empty.average, 0);
});

test('filterReviewsByType segments home users and business buyers cleanly', () => {
  const b2b = filterReviewsByType(INITIAL_REVIEWS, 'business');
  const home = filterReviewsByType(INITIAL_REVIEWS, 'home');
  assert.equal(b2b.length + home.length, INITIAL_REVIEWS.length);
  assert.ok(b2b.every((r) => r.type === 'business'));
  assert.ok(home.every((r) => r.type === 'home'));
});

test('validateRfqForm catches missing fields and invalid GSTIN while allowing valid payloads', () => {
  const invalidErrors = validateRfqForm({
    name: '',
    company: 'A',
    phone: '123',
    gstin: 'BADGST',
    product: '',
    quantity: '0',
    city: '',
    message: '',
  });
  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.company);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.gstin);
  assert.ok(invalidErrors.product);
  assert.ok(invalidErrors.quantity);
  assert.ok(invalidErrors.city);

  const validErrors = validateRfqForm({
    name: 'Rajiv Mehta',
    company: 'Mehta Hardware Mart',
    phone: '+91 98140 12345',
    gstin: '03AGMPD3685J1ZA',
    product: 'Wooden Handle Cross Pein Hammer (SKU #22)',
    quantity: '500',
    city: 'Ludhiana',
    message: 'Need dealer rate card with GST invoice.',
  });
  assert.deepEqual(validErrors, {});
});

test('validateContactForm, validateEmail, buildWhatsAppLink, and generateQuoteRef work deterministically', () => {
  assert.equal(validateEmail('buyer@company.in'), true);
  assert.equal(validateEmail('invalid-email'), false);

  const contactErrors = validateContactForm({
    name: 'A',
    email: 'nope',
    phone: '12',
    subject: 'Test',
    message: 'Hi',
  });
  assert.ok(contactErrors.name);
  assert.ok(contactErrors.email);
  assert.ok(contactErrors.phone);
  assert.ok(contactErrors.message);

  const waUrl = buildWhatsAppLink('+91 84012-33692', 'Hello Pushpa Tools');
  assert.equal(waUrl, 'https://wa.me/918401233692?text=Hello%20Pushpa%20Tools');

  const ref = generateQuoteRef(new Date('2026-12-03T10:00:00Z'));
  assert.match(ref, /^PHT-261203-\d{4}$/);
});
