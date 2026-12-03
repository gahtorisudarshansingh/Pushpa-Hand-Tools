import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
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

test('filterProducts filters accurately by category, weight, handle, and search query', () => {
  const all = filterProducts(PRODUCTS, {
    category: 'all',
    weight: 'all',
    handle: 'all',
    query: '',
  });
  assert.equal(all.length, PRODUCTS.length);

  const crossPeinWooden = filterProducts(PRODUCTS, {
    category: 'cross-pein',
    weight: 'medium',
    handle: 'Wooden',
    query: 'blue',
  });
  assert.equal(crossPeinWooden.length, 1);
  assert.equal(crossPeinWooden[0].id, 'pushpa-cross-pein-1kg');

  const headsOnly = filterProducts(PRODUCTS, {
    category: 'all',
    weight: 'all',
    handle: 'Head Only',
    query: '',
  });
  assert.ok(headsOnly.length >= 2);
  assert.ok(headsOnly.every((p) => p.handleType === 'Head Only'));
});

test('recommendHammer selects the best Pushpa hammer for each 3-question profile', () => {
  const carpenter = recommendHammer(PRODUCTS, {
    workType: 'carpentry',
    powerLevel: 'everyday',
    gripPreference: 'wood',
  });
  assert.equal(carpenter.primary.id, 'pushpa-cross-pein-1kg');

  const mechanic = recommendHammer(PRODUCTS, {
    workType: 'metalwork',
    powerLevel: 'everyday',
    gripPreference: 'wood',
  });
  assert.equal(mechanic.primary.id, 'pushpa-ball-peen-wooden');

  const demo = recommendHammer(PRODUCTS, {
    workType: 'demolition',
    powerLevel: 'heavy',
    gripPreference: 'wood',
  });
  assert.equal(demo.primary.id, 'pushpa-sledge-hammer-1kg');

  const oemHead = recommendHammer(PRODUCTS, {
    workType: 'metalwork',
    powerLevel: 'precision',
    gripPreference: 'head-only',
  });
  assert.equal(oemHead.primary.id, 'pushpa-machinist-head');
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
    product: 'Pushpa 1 kg Cross Pein Hammer',
    quantity: '250',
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
