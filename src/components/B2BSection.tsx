import { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Download,
  FileCheck2,
  Globe2,
  MessageCircle,
  Package,
  Smartphone,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { HERO_MEDIA, SITE_CONFIG } from '../data/siteConfig';
import {
  buildWhatsAppLink,
  generateQuoteRef,
  validateRfqForm,
  type FormErrors,
  type RfqFormData,
} from '../utils/catalogLogic';
import { downloadProductCatalogue } from '../utils/catalogueDownload';

interface B2BSectionProps {
  prefilledProduct: string;
}

const EMPTY_RFQ: RfqFormData = {
  name: '',
  company: '',
  phone: '',
  gstin: '',
  product: 'Wooden Handle Cross Pein Hammer (SKU #22)',
  quantity: '500',
  city: '',
  message: '',
};

export function B2BSection({ prefilledProduct }: B2BSectionProps) {
  const [form, setForm] = useState<RfqFormData>(EMPTY_RFQ);
  const [errors, setErrors] = useState<FormErrors<RfqFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<RfqFormData | null>(null);

  useEffect(() => {
    if (prefilledProduct) {
      setForm((prev) => ({ ...prev, product: prefilledProduct }));
      setSubmittedRef(null);
    }
  }, [prefilledProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateRfqForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const ref = generateQuoteRef();
      setSubmittedRef(ref);
      setSubmittedSnapshot({ ...form });
      setSubmitting(false);
    }, 350);
  };

  const b2bBenefits = [
    {
      icon: Building2,
      title: 'Dealer & Distributor Enrolment',
      desc: 'Protected wholesale margins, retail carton displays, and dependable stock replenishment from Jalandhar.',
    },
    {
      icon: Package,
      title: 'OEM & Private Labelling',
      desc: 'Custom die-stamping on forged heads, signature handle colours, and export-ready private cartons for 500+ pcs.',
    },
    {
      icon: FileCheck2,
      title: '100% GST Tax Invoice',
      desc: `Billed under registered GSTIN ${SITE_CONFIG.gstin} with HSN codes and E-Way bills for full Input Tax Credit.`,
    },
    {
      icon: Globe2,
      title: 'Export Documentation (IEC)',
      desc: `Active IEC (${SITE_CONFIG.iecCode}) with proven corridors to Nepal, Uganda, and regional hardware importers.`,
    },
  ];

  return (
    <section
      id="b2b"
      className="border-t border-slate-200 bg-[#F6F8FB] py-16 dark:border-slate-800 dark:bg-[#0B1220] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Catalogue Download */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
              B2B · Wholesale · Dealers · OEM · Exports
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
              Direct-from-factory supply built for Indian trade & global buyers
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Trusted on L&T-SuFin, TradeIndia, and IndiaMART. Order dealer lots, EPC project quantities, or container-load OEM hammer heads with transparent GST billing and UPI/Online/NEFT settlement.
            </p>
          </div>

          <button
            type="button"
            onClick={downloadProductCatalogue}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B1220] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1E5BFF] dark:bg-[#1E5BFF] dark:hover:bg-[#1545cc] whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Official 75-SKU PDF Catalogue</span>
          </button>
        </div>

        {/* 4 B2B Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {b2bBenefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]"
              >
                <Icon className="h-5 w-5 text-[#1E5BFF]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#0B1220] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trade Corridors Visual + MOQ Tiered Pricing Table + Payment Modes */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: MOQ Table + Payment Structure + Export Map */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111A2E]">
              <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
                <h3 className="font-display text-base font-bold text-[#0B1220] dark:text-white">
                  MOQ & Tiered Wholesale Structure
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Mixed sizes allowed per hammer category · Formal rate card issued within 4 business hours
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F8FAFC] text-slate-600 dark:border-slate-800 dark:bg-[#0D1526] dark:text-slate-300">
                      <th className="px-4 py-3 font-semibold">Buyer Tier</th>
                      <th className="px-4 py-3 font-semibold">MOQ</th>
                      <th className="px-4 py-3 font-semibold">Pricing Benefit</th>
                      <th className="px-4 py-3 font-semibold">Dispatch</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {SITE_CONFIG.b2bTiers.map((row) => (
                      <tr key={row.tier}>
                        <td className="px-4 py-3 font-bold text-[#0B1220] dark:text-white">
                          <div>{row.tier}</div>
                          <div className="font-normal text-slate-500 dark:text-slate-400">
                            {row.branding}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                          {row.moq}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#1E5BFF] dark:text-[#60A5FA]">
                          {row.discount}
                        </td>
                        <td className="px-4 py-3 tabular-nums text-slate-600 dark:text-slate-300">
                          {row.dispatch}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Online & UPI Payment Structure Callout */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E] sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1E5BFF]/10 text-[#1E5BFF]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                    Instant UPI Payments
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Pay directly via GPay, PhonePe, Paytm, or BHIM UPI ({SITE_CONFIG.paymentConfig.upiVpa}) with zero gateway surcharge for retail & trial lots.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF6B1A]/10 text-[#FF6B1A]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                    Online Cards, NetBanking & NEFT
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Accepts Corporate Debit/Credit Cards, Indian NetBanking, and NEFT/RTGS against GST Proforma Invoices ({SITE_CONFIG.gstin}).
                  </p>
                </div>
              </div>
            </div>

            {/* Pan-India & Export Corridors Map */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1220] dark:border-slate-800">
              <img
                src={HERO_MEDIA.tradeCorridorsMap}
                alt="Pushpa Hand Tools dispatch network from Jalandhar across India, Nepal, and Uganda"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover opacity-90 sm:h-64"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060A14]/95 via-[#060A14]/65 to-transparent p-5 text-white">
                <div className="text-xs font-semibold text-[#93C5FD]">
                  Pan-India Freight & International Export Corridors
                </div>
                <p className="mt-1 text-sm font-semibold">
                  Regular shipments from Jalandhar to 22+ Indian states plus export markets in Nepal & Uganda (IEC: {SITE_CONFIG.iecCode}).
                </p>
              </div>
            </div>
          </div>

          {/* Right: Validated RFQ Form */}
          <div
            id="rfq-form"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111A2E] lg:col-span-5"
          >
            <h3 className="font-display text-xl font-extrabold text-[#0B1220] dark:text-white">
              Request a Bulk Quote (RFQ)
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Share your required SKUs & volume — receive a GST quotation directly from our Jalandhar sales desk.
            </p>

            {submittedRef && submittedSnapshot ? (
              <div
                data-testid="rfq-success"
                className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/75 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0B1220] dark:text-white">
                      RFQ #{submittedRef} Received
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Thank you, <strong>{submittedSnapshot.name}</strong> ({submittedSnapshot.company}). We have logged your request for{' '}
                      <strong>{submittedSnapshot.quantity} pcs</strong> of{' '}
                      <strong>{submittedSnapshot.product}</strong> for delivery to{' '}
                      <strong>{submittedSnapshot.city}</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href={buildWhatsAppLink(
                      SITE_CONFIG.whatsappNumber,
                      `Bulk RFQ #${submittedRef}\nName: ${submittedSnapshot.name}\nCompany: ${submittedSnapshot.company}\nGSTIN: ${
                        submittedSnapshot.gstin || 'N/A'
                      }\nProduct: ${submittedSnapshot.product}\nQty: ${submittedSnapshot.quantity}\nCity: ${submittedSnapshot.city}\nNotes: ${
                        submittedSnapshot.message || 'Please send best wholesale rate with GST.'
                      }`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 text-xs font-bold text-white hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Fast-Track This RFQ on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm(EMPTY_RFQ);
                    }}
                    className="min-h-[40px] rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-white dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Submit Another Quote Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-name" className="mb-1 block text-xs font-semibold">
                      Your Name *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Gurpreet Singh"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rfq-company" className="mb-1 block text-xs font-semibold">
                      Company / Shop Name *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="e.g. Bharat Hardware & Tools"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.company}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-phone" className="mb-1 block text-xs font-semibold">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rfq-gstin" className="mb-1 block text-xs font-semibold">
                      GSTIN (Optional)
                    </label>
                    <input
                      id="rfq-gstin"
                      type="text"
                      value={form.gstin}
                      onChange={(e) => setForm({ ...form, gstin: e.target.value.toUpperCase() })}
                      placeholder="15-digit GSTIN"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm uppercase dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                    {errors.gstin && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.gstin}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-product" className="mb-1 block text-xs font-semibold">
                    Product / Tool Line *
                  </label>
                  <input
                    id="rfq-product"
                    list="pushpa-sku-list"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    placeholder="Select or type product..."
                    className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                  />
                  <datalist id="pushpa-sku-list">
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={`${p.name} (${p.sku})`} />
                    ))}
                    <option value="Mixed Dealer Assortment (Hammers + Pliers + Masonry)" />
                    <option value="OEM / Private-Label Hammer Heads Export Lot" />
                  </datalist>
                  {errors.product && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.product}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-qty" className="mb-1 block text-xs font-semibold">
                      Quantity (Pieces) *
                    </label>
                    <input
                      id="rfq-qty"
                      type="number"
                      min={1}
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g. 200"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm tabular-nums dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                    {errors.quantity && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.quantity}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rfq-city" className="mb-1 block text-xs font-semibold">
                      Delivery City / Country *
                    </label>
                    <input
                      id="rfq-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="e.g. Pune / Kathmandu"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.city}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-message" className="mb-1 block text-xs font-semibold">
                    Custom Specs, OEM Branding or Notes
                  </label>
                  <textarea
                    id="rfq-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Mention weight mix, handle type (wood/fiber), custom stamping, or freight preference..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#FF6B1A] px-5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(255,107,26,0.3)] transition-colors hover:bg-[#e55a0e] disabled:opacity-60"
                >
                  {submitting ? 'Generating Quote Reference...' : 'Submit Bulk Quote Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
