/**
 * Pure business logic for:
 * - Dual B2C (Retail) & B2B (Wholesale Bulk) Shopping Cart calculations
 * - Automatic B2B volume tier rebates + 18% GST Invoice breakdown
 * - Product Comparison slot management (max 4 tools)
 * - UPI & Online Payment (Card / NetBanking / NEFT) validation & UPI deep links
 */

import type { Product } from '../data/products';
import type { AudienceMode } from '../data/translations';

export type CartItemMode = AudienceMode; // 'b2c' | 'b2b'

export interface CartItem {
  productId: string;
  mode: CartItemMode;
  quantity: number;
}

export interface PricedCartLine {
  product: Product;
  mode: CartItemMode;
  quantity: number;
  baseUnitPrice: number;
  discountPercent: number;
  effectiveUnitPrice: number;
  lineSubtotal: number;
}

export interface CartSummary {
  lines: PricedCartLine[];
  totalUnits: number;
  b2cUnits: number;
  b2bUnits: number;
  hasB2bItems: boolean;
  subtotal: number;
  volumeSavings: number;
  shippingFee: number;
  gstAmount: number;
  grandTotal: number;
  freeShippingRemaining: number;
}

export const FREE_SHIPPING_THRESHOLD_INR = 999;
export const B2C_SHIPPING_FEE_INR = 99;
export const GST_RATE = 0.18;

/**
 * Returns automatic B2B volume rebate percentage based on line quantity.
 */
export function getB2bVolumeDiscountPercent(quantity: number): number {
  if (quantity >= 500) return 16;
  if (quantity >= 150) return 10;
  return 0;
}

/**
 * Adds or increments an item in the dual-mode cart.
 * Separate entries are preserved for the same SKU if added in both B2C and B2B modes.
 */
export function addItemToCart(
  cart: CartItem[],
  product: Product,
  mode: CartItemMode,
  customQty?: number,
): CartItem[] {
  const stepQty = customQty ?? (mode === 'b2b' ? product.b2bMoq : 1);
  const existingIndex = cart.findIndex(
    (item) => item.productId === product.id && item.mode === mode,
  );

  if (existingIndex === -1) {
    return [...cart, { productId: product.id, mode, quantity: Math.max(1, stepQty) }];
  }

  return cart.map((item, idx) =>
    idx === existingIndex ? { ...item, quantity: item.quantity + Math.max(1, stepQty) } : item,
  );
}

/**
 * Updates quantity for a cart line; removes item if quantity <= 0.
 * In B2B mode, prevents dropping below MOQ unless explicitly removing (qty <= 0).
 */
export function updateCartItemQuantity(
  cart: CartItem[],
  product: Product,
  mode: CartItemMode,
  nextQty: number,
): CartItem[] {
  if (nextQty <= 0) {
    return cart.filter((item) => !(item.productId === product.id && item.mode === mode));
  }
  const enforcedQty = mode === 'b2b' ? Math.max(product.b2bMoq, nextQty) : Math.max(1, nextQty);
  return cart.map((item) =>
    item.productId === product.id && item.mode === mode
      ? { ...item, quantity: enforcedQty }
      : item,
  );
}

export function switchCartItemMode(
  cart: CartItem[],
  product: Product,
  fromMode: CartItemMode,
  toMode: CartItemMode,
): CartItem[] {
  if (fromMode === toMode) return cart;
  const withoutOld = cart.filter(
    (item) => !(item.productId === product.id && item.mode === fromMode),
  );
  return addItemToCart(withoutOld, product, toMode);
}

export function computeCartSummary(cart: CartItem[], products: Product[]): CartSummary {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const lines: PricedCartLine[] = [];

  let b2cSubtotal = 0;
  let b2bSubtotal = 0;
  let volumeSavings = 0;
  let b2cUnits = 0;
  let b2bUnits = 0;

  for (const item of cart) {
    const product = productMap.get(item.productId);
    if (!product) continue;

    if (item.mode === 'b2b') {
      const baseUnitPrice = product.wholesalePriceInr;
      const discountPercent = getB2bVolumeDiscountPercent(item.quantity);
      const effectiveUnitPrice = Math.round(baseUnitPrice * (1 - discountPercent / 100));
      const lineSubtotal = effectiveUnitPrice * item.quantity;
      volumeSavings += (baseUnitPrice - effectiveUnitPrice) * item.quantity;
      b2bSubtotal += lineSubtotal;
      b2bUnits += item.quantity;
      lines.push({
        product,
        mode: 'b2b',
        quantity: item.quantity,
        baseUnitPrice,
        discountPercent,
        effectiveUnitPrice,
        lineSubtotal,
      });
    } else {
      const baseUnitPrice = product.retailPriceInr;
      const lineSubtotal = baseUnitPrice * item.quantity;
      b2cSubtotal += lineSubtotal;
      b2cUnits += item.quantity;
      lines.push({
        product,
        mode: 'b2c',
        quantity: item.quantity,
        baseUnitPrice,
        discountPercent: 0,
        effectiveUnitPrice: baseUnitPrice,
        lineSubtotal,
      });
    }
  }

  const subtotal = b2cSubtotal + b2bSubtotal;
  const hasB2bItems = b2bUnits > 0;

  // B2C retail prices are GST-inclusive; B2B wholesale prices add 18% GST tax invoice line.
  const gstAmount = hasB2bItems ? Math.round(b2bSubtotal * GST_RATE) : 0;

  // Shipping: Free on B2C >= ₹999 or on B2B freight-to-pay / dispatch
  const shippingFee =
    subtotal === 0
      ? 0
      : hasB2bItems
        ? 0 // B2B dispatched via transport carrier (freight settled on LR / quote)
        : b2cSubtotal >= FREE_SHIPPING_THRESHOLD_INR
          ? 0
          : B2C_SHIPPING_FEE_INR;

  const freeShippingRemaining =
    !hasB2bItems && b2cSubtotal > 0 && b2cSubtotal < FREE_SHIPPING_THRESHOLD_INR
      ? FREE_SHIPPING_THRESHOLD_INR - b2cSubtotal
      : 0;

  return {
    lines,
    totalUnits: b2cUnits + b2bUnits,
    b2cUnits,
    b2bUnits,
    hasB2bItems,
    subtotal,
    volumeSavings,
    shippingFee,
    gstAmount,
    grandTotal: subtotal + gstAmount + shippingFee,
    freeShippingRemaining,
  };
}

// --- Product Comparison List Management ---
export const MAX_COMPARE_ITEMS = 4;

export function toggleCompareProduct(currentIds: string[], productId: string): string[] {
  if (currentIds.includes(productId)) {
    return currentIds.filter((id) => id !== productId);
  }
  if (currentIds.length >= MAX_COMPARE_ITEMS) {
    return [...currentIds.slice(1), productId];
  }
  return [...currentIds, productId];
}

// --- Online & UPI Payment Validation ---
export type PaymentMethod = 'upi' | 'online-card' | 'netbanking' | 'neft-proforma';

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  cityPincode: string;
  companyName: string;
  gstin: string;
  paymentMethod: PaymentMethod;
  upiId: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  netbankingBank: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutFormData, string>>;

const UPI_REGEX = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/;
const PHONE_REGEX = /^[+\d][\d\s-]{8,15}$/;
const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const EXPIRY_REGEX = /^(0[1-9]|1[0-2])\/\d{2}$/;

export function validateCheckoutForm(
  data: CheckoutFormData,
  requireB2bFields: boolean,
): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Enter the recipient or buyer full name.';
  }
  if (!PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit mobile / WhatsApp number.';
  }
  if (data.cityPincode.trim().length < 4) {
    errors.cityPincode = 'Enter delivery city and 6-digit PIN code.';
  }

  if (requireB2bFields && data.companyName.trim().length < 2) {
    errors.companyName = 'Company / firm name is required for B2B GST billing.';
  }
  if (data.gstin.trim() !== '' && !GSTIN_REGEX.test(data.gstin.trim().toUpperCase())) {
    errors.gstin = 'Enter a valid 15-character GSTIN (e.g. 03AGMPD3685J1ZA).';
  }

  if (data.paymentMethod === 'upi') {
    if (!UPI_REGEX.test(data.upiId.trim())) {
      errors.upiId = 'Enter a valid UPI ID (e.g. name@okaxis, 9876543210@ybl).';
    }
  } else if (data.paymentMethod === 'online-card') {
    const digits = data.cardNumber.replace(/\D/g, '');
    if (digits.length < 15 || digits.length > 16) {
      errors.cardNumber = 'Enter a valid 16-digit Debit or Credit Card number.';
    }
    if (!EXPIRY_REGEX.test(data.cardExpiry.trim())) {
      errors.cardExpiry = 'Use MM/YY format (e.g. 09/28).';
    }
    if (!/^\d{3,4}$/.test(data.cardCvv.trim())) {
      errors.cardCvv = 'Enter a 3 or 4 digit CVV.';
    }
  } else if (data.paymentMethod === 'netbanking') {
    if (!data.netbankingBank.trim()) {
      errors.netbankingBank = 'Select your bank for Online NetBanking.';
    }
  }

  return errors;
}

export function buildUpiPaymentUri(params: {
  vpa: string;
  merchantName: string;
  amountInr: number;
  orderRef: string;
}): string {
  const query = new URLSearchParams({
    pa: params.vpa,
    pn: params.merchantName,
    am: String(Math.max(1, Math.round(params.amountInr))),
    cu: 'INR',
    tn: `Pushpa Order ${params.orderRef}`,
  });
  return `upi://pay?${query.toString()}`;
}

export function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}
