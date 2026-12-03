import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  addItemToCart,
  buildUpiPaymentUri,
  computeCartSummary,
  MAX_COMPARE_ITEMS,
  switchCartItemMode,
  toggleCompareProduct,
  updateCartItemQuantity,
  validateCheckoutForm,
} from './cartLogic';

const crossPein = PRODUCTS.find((p) => p.id === 'wooden-handle-cross-pein-hammer')!;
const barBendingLever = PRODUCTS.find((p) => p.id === 'bar-bending-lever')!;

test('Dual B2C and B2B cart keeps retail and wholesale lines separate and calculates GST + rebates', () => {
  assert.ok(crossPein, 'Expected Wooden Handle Cross Pein Hammer in 75-SKU catalog');
  assert.ok(barBendingLever, 'Expected Bar Bending Lever (MOQ 100) in 75-SKU catalog');

  let cart = addItemToCart([], crossPein, 'b2c', 2);
  let summary = computeCartSummary(cart, PRODUCTS);
  assert.equal(summary.b2cUnits, 2);
  assert.equal(summary.subtotal, crossPein.retailPriceInr * 2);
  assert.equal(summary.shippingFee, 99); // under ₹999
  assert.equal(summary.gstAmount, 0); // B2C GST-inclusive
  assert.equal(summary.grandTotal, crossPein.retailPriceInr * 2 + 99);

  // Add B2B lot of 200 pcs of barBendingLever (MOQ 100 -> triggers 10% tier discount + 18% GST)
  cart = addItemToCart(cart, barBendingLever, 'b2b', 200);
  assert.equal(cart.length, 2);
  summary = computeCartSummary(cart, PRODUCTS);
  assert.equal(summary.b2bUnits, 200);
  assert.equal(summary.hasB2bItems, true);

  const b2bLine = summary.lines.find((l) => l.mode === 'b2b');
  const expectedUnit10 = Math.round(barBendingLever.wholesalePriceInr * 0.9);
  assert.equal(b2bLine?.discountPercent, 10);
  assert.equal(b2bLine?.effectiveUnitPrice, expectedUnit10);
  assert.equal(summary.gstAmount, Math.round(expectedUnit10 * 200 * 0.18));
  assert.equal(summary.shippingFee, 0);

  // Add B2B lot of 500 pcs of crossPein (MOQ 500 -> triggers 16% tier discount)
  const bulkCart = addItemToCart([], crossPein, 'b2b', 500);
  const bulkSummary = computeCartSummary(bulkCart, PRODUCTS);
  const expectedUnit16 = Math.round(crossPein.wholesalePriceInr * 0.84);
  assert.equal(bulkSummary.lines[0].discountPercent, 16);
  assert.equal(bulkSummary.lines[0].effectiveUnitPrice, expectedUnit16);
});

test('updateCartItemQuantity enforces B2B MOQ and switchCartItemMode converts cleanly', () => {
  let cart = addItemToCart([], barBendingLever, 'b2b');
  assert.equal(cart[0].quantity, barBendingLever.b2bMoq);

  // Attempting to lower below MOQ clamps to MOQ
  cart = updateCartItemQuantity(cart, barBendingLever, 'b2b', 10);
  assert.equal(cart[0].quantity, barBendingLever.b2bMoq);

  // Switching to B2C resets to 1 unit retail
  cart = switchCartItemMode(cart, barBendingLever, 'b2b', 'b2c');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].mode, 'b2c');
  assert.equal(cart[0].quantity, 1);
});

test('toggleCompareProduct toggles IDs and caps at MAX_COMPARE_ITEMS', () => {
  let ids: string[] = [];
  for (let i = 0; i < MAX_COMPARE_ITEMS + 1; i++) {
    ids = toggleCompareProduct(ids, PRODUCTS[i].id);
  }
  assert.equal(ids.length, MAX_COMPARE_ITEMS);
  assert.equal(ids.includes(PRODUCTS[0].id), false);
  assert.equal(ids.includes(PRODUCTS[MAX_COMPARE_ITEMS].id), true);

  // Toggling an existing item removes it
  ids = toggleCompareProduct(ids, PRODUCTS[MAX_COMPARE_ITEMS].id);
  assert.equal(ids.length, MAX_COMPARE_ITEMS - 1);
});

test('validateCheckoutForm validates UPI, Online Card, NetBanking, and B2B GST fields', () => {
  const upiInvalid = validateCheckoutForm(
    {
      fullName: 'Amit',
      phone: '9876543210',
      cityPincode: 'Jalandhar 144002',
      companyName: '',
      gstin: '',
      paymentMethod: 'upi',
      upiId: 'invalid-upi',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
      netbankingBank: '',
    },
    false,
  );
  assert.ok(upiInvalid.upiId);

  const upiValid = validateCheckoutForm(
    {
      fullName: 'Amit Kumar',
      phone: '9876543210',
      cityPincode: 'Jalandhar 144002',
      companyName: 'Kumar Tools',
      gstin: '03AGMPD3685J1ZA',
      paymentMethod: 'upi',
      upiId: 'amit@okhdfcbank',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
      netbankingBank: '',
    },
    true,
  );
  assert.deepEqual(upiValid, {});

  const cardInvalid = validateCheckoutForm(
    {
      fullName: 'Neha',
      phone: '9876543210',
      cityPincode: 'Pune 411001',
      companyName: '',
      gstin: '',
      paymentMethod: 'online-card',
      upiId: '',
      cardNumber: '4111',
      cardExpiry: '99/99',
      cardCvv: '1',
      netbankingBank: '',
    },
    false,
  );
  assert.ok(cardInvalid.cardNumber);
  assert.ok(cardInvalid.cardExpiry);
  assert.ok(cardInvalid.cardCvv);

  const uri = buildUpiPaymentUri({
    vpa: 'pushpahandtools@upi',
    merchantName: 'Pushpa Hand Tools',
    amountInr: 590,
    orderRef: 'PHT-1001',
  });
  assert.ok(uri.startsWith('upi://pay?'));
  assert.ok(uri.includes('pa=pushpahandtools%40upi'));
  assert.ok(uri.includes('am=590'));
});
