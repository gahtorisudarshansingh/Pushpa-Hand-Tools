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

const crossPein = PRODUCTS[0]; // retail 295, wholesale 145, moq 50
const sledge = PRODUCTS[2]; // retail 340, wholesale 165, moq 50

test('Dual B2C and B2B cart keeps retail and wholesale lines separate and calculates GST + rebates', () => {
  let cart = addItemToCart([], crossPein, 'b2c', 2);
  let summary = computeCartSummary(cart, PRODUCTS);
  assert.equal(summary.b2cUnits, 2);
  assert.equal(summary.subtotal, 590);
  assert.equal(summary.shippingFee, 99); // under ₹999
  assert.equal(summary.gstAmount, 0); // B2C GST-inclusive
  assert.equal(summary.grandTotal, 689);

  // Add B2B lot of 200 pcs (triggers 10% tier discount + 18% GST)
  cart = addItemToCart(cart, crossPein, 'b2b', 200);
  assert.equal(cart.length, 2);
  summary = computeCartSummary(cart, PRODUCTS);
  assert.equal(summary.b2bUnits, 200);
  assert.equal(summary.hasB2bItems, true);
  // 145 * 0.9 = 130.5 -> rounded 131 * 200 = 26200
  const b2bLine = summary.lines.find((l) => l.mode === 'b2b');
  assert.equal(b2bLine?.discountPercent, 10);
  assert.equal(b2bLine?.effectiveUnitPrice, 131);
  assert.equal(summary.gstAmount, Math.round(26200 * 0.18));
  assert.equal(summary.shippingFee, 0);
});

test('updateCartItemQuantity enforces B2B MOQ and switchCartItemMode converts cleanly', () => {
  let cart = addItemToCart([], sledge, 'b2b');
  assert.equal(cart[0].quantity, sledge.b2bMoq);

  // Attempting to lower below MOQ clamps to MOQ
  cart = updateCartItemQuantity(cart, sledge, 'b2b', 10);
  assert.equal(cart[0].quantity, sledge.b2bMoq);

  // Switching to B2C resets to 1 unit retail
  cart = switchCartItemMode(cart, sledge, 'b2b', 'b2c');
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
