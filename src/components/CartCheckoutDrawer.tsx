import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Landmark,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  buildUpiPaymentUri,
  computeCartSummary,
  formatInr,
  FREE_SHIPPING_THRESHOLD_INR,
  validateCheckoutForm,
  type CartItem,
  type CartItemMode,
  type CheckoutErrors,
  type CheckoutFormData,
  type PaymentMethod,
} from '../utils/cartLogic';
import { buildWhatsAppLink, generateQuoteRef } from '../utils/catalogLogic';

interface CartCheckoutDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (product: Product, mode: CartItemMode, nextQty: number) => void;
  onSwitchMode: (product: Product, fromMode: CartItemMode, toMode: CartItemMode) => void;
  onClearCart: () => void;
}

const UPI_APPS = ['GPay', 'PhonePe', 'Paytm', 'BHIM UPI'] as const;
const BANKS = [
  'State Bank of India (SBI)',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Punjab National Bank (PNB)',
];

const INITIAL_CHECKOUT: CheckoutFormData = {
  fullName: '',
  phone: '',
  cityPincode: '',
  companyName: '',
  gstin: '',
  paymentMethod: 'upi',
  upiId: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvv: '',
  netbankingBank: '',
};

interface OrderReceipt {
  orderRef: string;
  paymentMethod: PaymentMethod;
  buyerName: string;
  companyName?: string;
  gstin?: string;
  totalInr: number;
  totalUnits: number;
  hasB2b: boolean;
  summaryLines: string[];
}

export function CartCheckoutDrawer({
  open,
  onClose,
  cart,
  onUpdateQty,
  onSwitchMode,
  onClearCart,
}: CartCheckoutDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [selectedUpiApp, setSelectedUpiApp] = useState<(typeof UPI_APPS)[number]>('GPay');
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_CHECKOUT);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const summary = useMemo(() => computeCartSummary(cart, PRODUCTS), [cart]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (cart.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [cart.length, step]);

  const previewOrderRef = useMemo(() => generateQuoteRef(), [open]);

  const upiDeepLink = useMemo(
    () =>
      buildUpiPaymentUri({
        vpa: SITE_CONFIG.paymentConfig.upiVpa,
        merchantName: SITE_CONFIG.paymentConfig.upiMerchantName,
        amountInr: summary.grandTotal,
        orderRef: previewOrderRef,
      }),
    [summary.grandTotal, previewOrderRef],
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form, summary.hasB2bItems);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const orderRef = generateQuoteRef();
      const summaryLines = summary.lines.map(
        (line) =>
          `${line.product.name} [${line.mode.toUpperCase()}] × ${line.quantity} = ${formatInr(line.lineSubtotal)}`,
      );
      setReceipt({
        orderRef,
        paymentMethod: form.paymentMethod,
        buyerName: form.fullName.trim(),
        companyName: form.companyName.trim() || undefined,
        gstin: form.gstin.trim().toUpperCase() || undefined,
        totalInr: summary.grandTotal,
        totalUnits: summary.totalUnits,
        hasB2b: summary.hasB2bItems,
        summaryLines,
      });
      setSubmitting(false);
      setStep('confirmed');
      onClearCart();
    }, 450);
  };

  const resetAndClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setReceipt(null);
      setForm(INITIAL_CHECKOUT);
      setErrors({});
    }
    onClose();
  };

  const paymentMethodLabel = (method: PaymentMethod) => {
    switch (method) {
      case 'upi':
        return `UPI Instant (${selectedUpiApp})`;
      case 'online-card':
        return 'Online Debit / Credit Card';
      case 'netbanking':
        return `Online NetBanking (${form.netbankingBank})`;
      case 'neft-proforma':
        return 'B2B NEFT / RTGS Proforma Invoice';
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart and Online/UPI Checkout"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#060A14]/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white text-[#0B1220] shadow-2xl dark:bg-[#0D1526] dark:text-slate-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#0B1220] dark:text-white">
                  {step === 'cart'
                    ? 'Your Tool Cart (B2C & B2B)'
                    : step === 'checkout'
                      ? 'Online & UPI Payment'
                      : 'Order Confirmed'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {step === 'cart'
                    ? `${summary.totalUnits} total units · Retail & Wholesale pricing supported`
                    : step === 'checkout'
                      ? 'Encrypted UPI, Card, NetBanking & B2B GST Billing'
                      : 'Preparing dispatch from Jalandhar, Punjab'}
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close cart drawer"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B1220] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {/* STEP 1: CART ITEMS */}
              {step === 'cart' && (
                <>
                  {summary.lines.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <ShoppingBag
                        className="h-12 w-12 text-slate-300 dark:text-slate-600"
                        aria-hidden="true"
                      />
                      <p className="mt-4 font-display text-base font-bold text-[#0B1220] dark:text-white">
                        Your Pushpa cart is empty
                      </p>
                      <p className="mt-1.5 max-w-xs text-sm text-slate-500 dark:text-slate-400">
                        Add single tools for home/workshop (B2C) or MOQ wholesale lots with automatic tier discounts & GST invoice (B2B).
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#1E5BFF] px-5 text-sm font-semibold text-white hover:bg-[#1545cc]"
                      >
                        Browse Hand Tools
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {summary.freeShippingRemaining > 0 && (
                        <div className="rounded-lg border border-[#1E5BFF]/25 bg-[#1E5BFF]/5 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-200">
                          Add{' '}
                          <strong className="tabular-nums">
                            {formatInr(summary.freeShippingRemaining)}
                          </strong>{' '}
                          more in B2C retail tools to unlock free Pan-India shipping (free above{' '}
                          {formatInr(FREE_SHIPPING_THRESHOLD_INR)}).
                        </div>
                      )}

                      {summary.lines.map((line) => (
                        <div
                          key={`${line.product.id}-${line.mode}`}
                          className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#111A2E]"
                        >
                          <div className="flex gap-3.5">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-[#EEF2F7] p-2 dark:bg-[#16223A]">
                              <img
                                src={line.product.images[0]}
                                alt={line.product.name}
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold text-[#1E5BFF] dark:text-[#60A5FA]">
                                    {line.mode === 'b2b'
                                      ? `B2B Wholesale · MOQ ${line.product.b2bMoq} pcs`
                                      : 'B2C Retail · Single Unit'}
                                  </div>
                                  <h3 className="truncate font-display text-sm font-bold text-[#0B1220] dark:text-white">
                                    {line.product.name}
                                  </h3>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(line.product, line.mode, 0)}
                                  aria-label={`Remove ${line.product.name} (${line.mode})`}
                                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-red-600 dark:hover:bg-slate-800"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>

                              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                                <span className="tabular-nums">
                                  {formatInr(line.effectiveUnitPrice)} / pc
                                  {line.discountPercent > 0 && (
                                    <span className="ml-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                                      ({line.discountPercent}% tier rebate)
                                    </span>
                                  )}
                                </span>
                                <span className="font-bold text-[#0B1220] tabular-nums dark:text-white">
                                  {formatInr(line.lineSubtotal)}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Quantity Stepper + Instant B2C/B2B Switch */}
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                            <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-[#0B1220]">
                              <button
                                type="button"
                                onClick={() => {
                                  const stepSize = line.mode === 'b2b' ? 25 : 1;
                                  const next = line.quantity - stepSize;
                                  if (line.mode === 'b2b' && next < line.product.b2bMoq) {
                                    onUpdateQty(line.product, line.mode, 0);
                                  } else {
                                    onUpdateQty(line.product, line.mode, next);
                                  }
                                }}
                                aria-label={`Decrease quantity for ${line.product.name}`}
                                className="flex h-9 w-9 items-center justify-center text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="min-w-[44px] text-center text-xs font-bold tabular-nums">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const stepSize = line.mode === 'b2b' ? 25 : 1;
                                  onUpdateQty(line.product, line.mode, line.quantity + stepSize);
                                }}
                                aria-label={`Increase quantity for ${line.product.name}`}
                                className="flex h-9 w-9 items-center justify-center text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs dark:border-slate-700 dark:bg-[#0B1220]">
                              <button
                                type="button"
                                onClick={() => onSwitchMode(line.product, line.mode, 'b2c')}
                                className={`inline-flex min-h-[32px] items-center gap-1 rounded-md px-2.5 font-semibold transition-colors ${
                                  line.mode === 'b2c'
                                    ? 'bg-[#0B1220] text-white dark:bg-[#1E5BFF]'
                                    : 'text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                <User className="h-3 w-3" aria-hidden="true" />
                                <span>B2C</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onSwitchMode(line.product, line.mode, 'b2b')}
                                className={`inline-flex min-h-[32px] items-center gap-1 rounded-md px-2.5 font-semibold transition-colors ${
                                  line.mode === 'b2b'
                                    ? 'bg-[#0B1220] text-white dark:bg-[#1E5BFF]'
                                    : 'text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                <Building2 className="h-3 w-3" aria-hidden="true" />
                                <span>B2B</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Cost Breakdown */}
                      <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-[#111A2E]">
                        <dl className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <dt className="text-slate-500 dark:text-slate-400">
                              Items Subtotal ({summary.totalUnits} pcs)
                            </dt>
                            <dd className="font-semibold tabular-nums">
                              {formatInr(summary.subtotal)}
                            </dd>
                          </div>
                          {summary.volumeSavings > 0 && (
                            <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                              <dt>B2B Volume Tier Savings</dt>
                              <dd className="font-semibold tabular-nums">
                                −{formatInr(summary.volumeSavings)}
                              </dd>
                            </div>
                          )}
                          {summary.hasB2bItems && (
                            <div className="flex justify-between">
                              <dt className="text-slate-500 dark:text-slate-400">
                                GST (18% Tax Invoice on B2B Lot)
                              </dt>
                              <dd className="font-semibold tabular-nums">
                                {formatInr(summary.gstAmount)}
                              </dd>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <dt className="text-slate-500 dark:text-slate-400">
                              {summary.hasB2bItems
                                ? 'B2B Transport Dispatch'
                                : 'Pan-India Courier Shipping'}
                            </dt>
                            <dd className="font-semibold tabular-nums">
                              {summary.hasB2bItems
                                ? 'Freight on LR'
                                : summary.shippingFee === 0
                                  ? 'FREE'
                                  : formatInr(summary.shippingFee)}
                            </dd>
                          </div>
                          <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-extrabold text-[#0B1220] dark:border-slate-800 dark:text-white">
                            <dt>Payable Total</dt>
                            <dd className="tabular-nums">{formatInr(summary.grandTotal)}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* STEP 2: ONLINE & UPI PAYMENT CHECKOUT */}
              {step === 'checkout' && (
                <form id="pushpa-checkout-form" onSubmit={handlePlaceOrder} noValidate className="space-y-5">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs dark:border-slate-800 dark:bg-[#111A2E]">
                    <span>
                      Order Total ({summary.totalUnits} units ·{' '}
                      {summary.hasB2bItems ? 'Includes B2B GST Lot' : 'B2C Retail'})
                    </span>
                    <strong className="text-base font-extrabold text-[#1E5BFF] tabular-nums dark:text-[#60A5FA]">
                      {formatInr(summary.grandTotal)}
                    </strong>
                  </div>

                  {/* Buyer Details */}
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                      1. Buyer & Dispatch Details
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="chk-name" className="mb-1 block text-xs font-semibold">
                          Full Name *
                        </label>
                        <input
                          id="chk-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="e.g. Rajesh Kumar"
                          className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#111A2E]"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="chk-phone" className="mb-1 block text-xs font-semibold">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="chk-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98140 XXXXX"
                          className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#111A2E]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="chk-city" className="mb-1 block text-xs font-semibold">
                        Delivery Address, City & PIN Code *
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        value={form.cityPincode}
                        onChange={(e) => setForm({ ...form, cityPincode: e.target.value })}
                        placeholder="e.g. Industrial Area Phase 2, Ludhiana 141003"
                        className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#111A2E]"
                      />
                      {errors.cityPincode && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                          {errors.cityPincode}
                        </p>
                      )}
                    </div>

                    {summary.hasB2bItems && (
                      <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#1E5BFF]/25 bg-[#1E5BFF]/5 p-3.5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="chk-company" className="mb-1 block text-xs font-semibold">
                            Company / Firm Name (B2B) *
                          </label>
                          <input
                            id="chk-company"
                            type="text"
                            value={form.companyName}
                            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                            placeholder="e.g. Punjab Hardware Traders"
                            className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                          />
                          {errors.companyName && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                              {errors.companyName}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="chk-gstin" className="mb-1 block text-xs font-semibold">
                            GSTIN (For Tax Invoice)
                          </label>
                          <input
                            id="chk-gstin"
                            type="text"
                            value={form.gstin}
                            onChange={(e) =>
                              setForm({ ...form, gstin: e.target.value.toUpperCase() })
                            }
                            placeholder="03AGMPD3685J1ZA"
                            className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm uppercase dark:border-slate-700 dark:bg-[#0B1220]"
                          />
                          {errors.gstin && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                              {errors.gstin}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Payment Structure: UPI & Online Options */}
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                      2. Select Payment Structure (UPI & Online)
                    </h3>

                    <div
                      role="radiogroup"
                      aria-label="Payment method"
                      className="grid grid-cols-2 gap-2"
                    >
                      {(
                        [
                          {
                            id: 'upi',
                            label: 'UPI Instant',
                            sub: 'GPay · PhonePe · Paytm',
                            icon: Smartphone,
                          },
                          {
                            id: 'online-card',
                            label: 'Online Card',
                            sub: 'Visa · RuPay · Master',
                            icon: CreditCard,
                          },
                          {
                            id: 'netbanking',
                            label: 'NetBanking',
                            sub: 'All Indian Banks',
                            icon: Landmark,
                          },
                          {
                            id: 'neft-proforma',
                            label: 'NEFT / RTGS',
                            sub: 'B2B Bank Transfer',
                            icon: Building2,
                          },
                        ] as const
                      ).map((opt) => {
                        const Icon = opt.icon;
                        const active = form.paymentMethod === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setForm({ ...form, paymentMethod: opt.id })}
                            className={`flex min-h-[60px] flex-col items-start justify-center rounded-xl border p-3 text-left transition-colors ${
                              active
                                ? 'border-[#1E5BFF] bg-[#1E5BFF]/10 text-[#0B1220] dark:text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#111A2E] dark:text-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold">
                              <Icon className="h-4 w-4 text-[#1E5BFF]" aria-hidden="true" />
                              <span>{opt.label}</span>
                            </div>
                            <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              {opt.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* UPI Details Box */}
                    {form.paymentMethod === 'upi' && (
                      <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#111A2E]">
                        <div className="flex flex-wrap gap-1.5">
                          {UPI_APPS.map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setSelectedUpiApp(app)}
                              className={`min-h-[34px] rounded-md border px-3 text-xs font-semibold transition-colors ${
                                selectedUpiApp === app
                                  ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white'
                                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-300'
                              }`}
                            >
                              {app}
                            </button>
                          ))}
                        </div>

                        <div>
                          <label htmlFor="chk-upi" className="mb-1 block text-xs font-semibold">
                            Your UPI ID (VPA) *
                          </label>
                          <input
                            id="chk-upi"
                            type="text"
                            value={form.upiId}
                            onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                            placeholder="e.g. yourname@okhdfcbank or 9876543210@ybl"
                            className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                          />
                          {errors.upiId && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                              {errors.upiId}
                            </p>
                          )}
                        </div>

                        {/* Merchant UPI VPA + Scan/Open Pay Intent */}
                        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-700 dark:bg-[#0B1220]">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B1220] text-white dark:bg-[#1E5BFF]">
                              <QrCode className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <div>
                              <div className="font-semibold text-[#0B1220] dark:text-white">
                                Merchant UPI: {SITE_CONFIG.paymentConfig.upiVpa}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                Zero UPI fee · Instant GST receipt
                              </div>
                            </div>
                          </div>
                          <a
                            href={upiDeepLink}
                            className="shrink-0 whitespace-nowrap rounded-md border border-[#1E5BFF] px-2.5 py-1.5 font-semibold text-[#1E5BFF] hover:bg-[#1E5BFF] hover:text-white"
                          >
                            Open UPI App
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Online Card Details */}
                    {form.paymentMethod === 'online-card' && (
                      <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#111A2E]">
                        <div>
                          <label htmlFor="chk-card" className="mb-1 block text-xs font-semibold">
                            Card Number (Debit / Credit / Corporate) *
                          </label>
                          <input
                            id="chk-card"
                            type="text"
                            inputMode="numeric"
                            maxLength={19}
                            value={form.cardNumber}
                            onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                            placeholder="4532 XXXX XXXX 1234"
                            className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm tabular-nums dark:border-slate-700 dark:bg-[#0B1220]"
                          />
                          {errors.cardNumber && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                              {errors.cardNumber}
                            </p>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="chk-exp" className="mb-1 block text-xs font-semibold">
                              Expiry (MM/YY) *
                            </label>
                            <input
                              id="chk-exp"
                              type="text"
                              maxLength={5}
                              value={form.cardExpiry}
                              onChange={(e) => setForm({ ...form, cardExpiry: e.target.value })}
                              placeholder="09/28"
                              className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm tabular-nums dark:border-slate-700 dark:bg-[#0B1220]"
                            />
                            {errors.cardExpiry && (
                              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                {errors.cardExpiry}
                              </p>
                            )}
                          </div>
                          <div>
                            <label htmlFor="chk-cvv" className="mb-1 block text-xs font-semibold">
                              CVV *
                            </label>
                            <input
                              id="chk-cvv"
                              type="password"
                              inputMode="numeric"
                              maxLength={4}
                              value={form.cardCvv}
                              onChange={(e) => setForm({ ...form, cardCvv: e.target.value })}
                              placeholder="•••"
                              className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm tabular-nums dark:border-slate-700 dark:bg-[#0B1220]"
                            />
                            {errors.cardCvv && (
                              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                {errors.cardCvv}
                              </p>
                            )}
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Demo checkout validation — wire live Razorpay/Cashfree tokenization before processing real cards.
                        </p>
                      </div>
                    )}

                    {/* Online NetBanking */}
                    {form.paymentMethod === 'netbanking' && (
                      <div className="space-y-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#111A2E]">
                        <label htmlFor="chk-bank" className="block text-xs font-semibold">
                          Choose Your Bank *
                        </label>
                        <select
                          id="chk-bank"
                          value={form.netbankingBank}
                          onChange={(e) => setForm({ ...form, netbankingBank: e.target.value })}
                          className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                        >
                          <option value="">Select bank...</option>
                          {BANKS.map((bank) => (
                            <option key={bank} value={bank}>
                              {bank}
                            </option>
                          ))}
                        </select>
                        {errors.netbankingBank && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                            {errors.netbankingBank}
                          </p>
                        )}
                      </div>
                    )}

                    {/* B2B NEFT / RTGS Proforma */}
                    {form.paymentMethod === 'neft-proforma' && (
                      <div className="space-y-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#111A2E] dark:text-slate-300">
                        <p className="font-bold text-[#0B1220] dark:text-white">
                          Direct NEFT / RTGS Trade Account
                        </p>
                        <p>Beneficiary: {SITE_CONFIG.paymentConfig.bankDetails.accountName}</p>
                        <p>GSTIN: {SITE_CONFIG.gstin}</p>
                        <p>Bank: {SITE_CONFIG.paymentConfig.bankDetails.bankName}</p>
                        <p>A/C: {SITE_CONFIG.paymentConfig.bankDetails.accountNumber} · IFSC: {SITE_CONFIG.paymentConfig.bankDetails.ifsc}</p>
                      </div>
                    )}
                  </div>
                </form>
              )}

              {/* STEP 3: ORDER CONFIRMATION RECEIPT */}
              {step === 'confirmed' && receipt && (
                <div className="space-y-5 py-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
                    <CheckCircle2
                      className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-display text-xl font-extrabold text-[#0B1220] dark:text-white">
                      Order #{receipt.orderRef} Confirmed
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Thank you, {receipt.buyerName}. Our Jalandhar dispatch desk is preparing your order.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs dark:border-slate-800 dark:bg-[#111A2E]">
                    <dl className="space-y-2">
                      <div className="flex justify-between">
                        <dt className="text-slate-500">Order Reference</dt>
                        <dd className="font-bold tabular-nums">{receipt.orderRef}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-500">Payment Mode</dt>
                        <dd className="font-semibold">{paymentMethodLabel(receipt.paymentMethod)}</dd>
                      </div>
                      {receipt.companyName && (
                        <div className="flex justify-between">
                          <dt className="text-slate-500">B2B Entity</dt>
                          <dd className="font-semibold">
                            {receipt.companyName} {receipt.gstin ? `(${receipt.gstin})` : ''}
                          </dd>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold dark:border-slate-800">
                        <dt>Total Payable</dt>
                        <dd className="tabular-nums">{formatInr(receipt.totalInr)}</dd>
                      </div>
                    </dl>
                  </div>

                  <a
                    href={buildWhatsAppLink(
                      SITE_CONFIG.whatsappNumber,
                      `Order Confirmation #${receipt.orderRef}\nBuyer: ${receipt.buyerName}${
                        receipt.companyName ? ` (${receipt.companyName})` : ''
                      }\nPayment: ${paymentMethodLabel(receipt.paymentMethod)}\nItems:\n${receipt.summaryLines.join(
                        '\n',
                      )}\nTotal: ${formatInr(receipt.totalInr)}`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 text-sm font-bold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Order Copy on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            {step === 'cart' && summary.lines.length > 0 && (
              <div className="border-t border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1526]">
                <div className="mb-3 flex items-center justify-center gap-4 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#1E5BFF]" aria-hidden="true" />
                    UPI & Online Ready
                  </span>
                  <span>·</span>
                  <span>GST Invoice Included</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#FF6B1A] px-5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(255,107,26,0.32)] transition-colors hover:bg-[#e55a0e]"
                >
                  Proceed to UPI & Online Payment ({formatInr(summary.grandTotal)})
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="flex gap-2.5 border-t border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1526]">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="min-h-[48px] rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="pushpa-checkout-form"
                  disabled={submitting}
                  className="flex min-h-[48px] flex-1 items-center justify-center rounded-lg bg-[#1E5BFF] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1545cc] disabled:opacity-60"
                >
                  {submitting
                    ? 'Verifying Payment...'
                    : `Confirm & Pay ${formatInr(summary.grandTotal)}`}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
