import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeftRight,
  Check,
  FileSpreadsheet,
  MessageCircle,
  ShoppingCart,
  X,
} from 'lucide-react';
import type { Product, ProductSpec } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { formatInr, type CartItemMode } from '../utils/cartLogic';
import { buildWhatsAppLink } from '../utils/catalogLogic';

interface ProductQuickViewModalProps {
  product: Product | null;
  isCompared: boolean;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (product: Product, mode: CartItemMode) => void;
  onClose: () => void;
  onRequestBulkQuote: (productName: string) => void;
}

export function ProductQuickViewModal({
  product,
  isCompared,
  onToggleCompare,
  onAddToCart,
  onClose,
  onRequestBulkQuote,
}: ProductQuickViewModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    setSelectedImage(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const fullSpecs = useMemo<ProductSpec[]>(() => {
    if (!product) return [];
    const seen = new Set<string>();
    const combined: ProductSpec[] = [];

    const addUnique = (label: string, value: string) => {
      const key = label.trim().toLowerCase();
      if (!value || seen.has(key)) return;
      seen.add(key);
      combined.push({ label, value });
    };

    addUnique('SKU Code', product.sku);
    addUnique('Category', product.categoryLabel);
    // Include every single factory spec from the official 75-SKU PDF first
    for (const spec of product.specs) {
      addUnique(spec.label, spec.value);
    }
    // Append canonical metadata if not already listed under the exact same label
    addUnique('Material', product.material);
    addUnique('Weight / Range', product.weightLabel);
    addUnique('Size / Length', product.lengthLabel);
    addUnique('Handle Type', product.handleType);
    addUnique('Colour / Finish', product.colour);
    addUnique('Warranty', product.warranty);
    addUnique('MOQ', product.moq);
    addUnique('UNSPSC Code', product.unspsc);
    addUnique('Country of Origin', product.origin);

    return combined;
  }, [product]);

  if (!product) return null;

  const waUrl = buildWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    `Hello Pushpa Hand Tools, I would like to enquire about ${product.name} (${product.sku}, Weight: ${product.weightLabel}). Please share pricing & dispatch details.`,
  );

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[80] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickview-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#060A14]/75 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#111A2E] md:grid-cols-12"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product specification modal"
            className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-slate-700 shadow-sm transition-colors hover:bg-slate-100 dark:bg-[#1C2A47] dark:text-slate-200 dark:hover:bg-[#25365A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Left: Studio Multi-Angle Gallery */}
          <div className="flex flex-col justify-between bg-[#EEF2F7] p-6 dark:bg-[#16223A] md:col-span-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                <span>{product.sku}</span>
                <span>
                  Angle {selectedImage + 1} / {product.images.length}
                </span>
              </div>
              <div className="flex h-64 items-center justify-center sm:h-72">
                <img
                  src={product.images[selectedImage] ?? product.images[0]}
                  alt={`${product.name} view ${selectedImage + 1}`}
                  referrerPolicy="no-referrer"
                  className="max-h-60 w-auto max-w-[90%] object-contain drop-shadow-[0_16px_26px_rgba(11,18,32,0.25)]"
                />
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`flex h-13 w-13 items-center justify-center rounded-lg border bg-white p-1 transition-colors dark:bg-[#0B1220] ${
                      selectedImage === idx
                        ? 'border-[#1E5BFF] ring-2 ring-[#1E5BFF]/30'
                        : 'border-slate-200 hover:border-slate-400 dark:border-slate-700'
                    }`}
                  >
                    <img src={img} alt="" className="max-h-full max-w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Complete Technical Spec Sheet & Dual Cart CTAs */}
          <div className="flex flex-col justify-between p-6 md:col-span-7">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {product.categoryLabel} · {product.sku} · UNSPSC {product.unspsc}
              </div>
              <h3
                id="quickview-title"
                className="mt-1.5 pr-8 font-display text-2xl font-extrabold text-[#0B1220] dark:text-white"
              >
                {product.name}
              </h3>

              <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs dark:border-slate-800 dark:bg-[#0B1220]">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">B2C Retail (Single)</div>
                  <div className="mt-0.5 font-stat text-2xl font-bold text-[#0B1220] tabular-nums dark:text-white">
                    {formatInr(product.retailPriceInr)}
                  </div>
                </div>
                <div className="border-l border-slate-200 pl-3 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">
                    B2B Wholesale (MOQ {product.b2bMoq})
                  </div>
                  <div className="mt-0.5 font-stat text-2xl font-bold text-[#1E5BFF] tabular-nums dark:text-[#60A5FA]">
                    {formatInr(product.wholesalePriceInr)} / pc
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {product.description}
              </p>

              <ul className="mt-3.5 space-y-1.5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200 sm:text-sm"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5BFF]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <h4 className="text-[11px] font-bold tracking-[0.12em] text-[#1E5BFF] uppercase">
                  Complete Technical Specifications ({fullSpecs.length} Parameters)
                </h4>
                <dl
                  data-testid="quickview-spec-list"
                  className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2"
                >
                  {fullSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col border-b border-slate-100 pb-1.5 dark:border-slate-800/80"
                    >
                      <dt className="text-slate-500 dark:text-slate-400">{spec.label}</dt>
                      <dd className="mt-0.5 font-semibold text-[#0B1220] tabular-nums dark:text-slate-100">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, 'b2c');
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#FF6B1A] px-4 text-xs font-bold text-white transition-colors hover:bg-[#e55a0e] whitespace-nowrap sm:text-sm"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>Add B2C Retail</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, 'b2b');
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1E5BFF] px-4 text-xs font-bold text-white transition-colors hover:bg-[#1545cc] whitespace-nowrap sm:text-sm"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>Add B2B ({product.b2bMoq} pcs)</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => onToggleCompare(product.id)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-slate-700 hover:text-[#1E5BFF] dark:text-slate-300"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isCompared ? 'Remove from Comparison' : 'Add to Comparison'}</span>
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestBulkQuote(`${product.name} (${product.sku})`);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#1E5BFF] hover:underline"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Custom RFQ</span>
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#16A34A] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
