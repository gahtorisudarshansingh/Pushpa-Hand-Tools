import { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftRight,
  Check,
  Eye,
  MessageCircle,
  RotateCcw,
  ShoppingCart,
  SlidersHorizontal,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type HandleType,
  type Product,
  type ProductCategoryId,
  type WeightBucket,
} from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import type { AudienceMode } from '../data/translations';
import { formatInr, type CartItemMode } from '../utils/cartLogic';
import { buildWhatsAppLink, filterProducts } from '../utils/catalogLogic';

interface ProductCatalogProps {
  audience: AudienceMode;
  selectedCategory: ProductCategoryId | 'all';
  onCategoryChange: (cat: ProductCategoryId | 'all') => void;
  selectedWeight: WeightBucket | 'all';
  onWeightChange: (weight: WeightBucket | 'all') => void;
  selectedHandle: HandleType | 'all';
  onHandleChange: (handle: HandleType | 'all') => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
  onAddToCart: (product: Product, mode: CartItemMode) => void;
  onQuickView: (product: Product) => void;
  onRequestBulkQuote: (productName: string) => void;
}

export function ProductCatalog({
  audience,
  selectedCategory,
  onCategoryChange,
  selectedWeight,
  onWeightChange,
  selectedHandle,
  onHandleChange,
  searchQuery,
  onSearchQueryChange,
  compareIds,
  onToggleCompare,
  onAddToCart,
  onQuickView,
  onRequestBulkQuote,
}: ProductCatalogProps) {
  const filtered = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category: selectedCategory,
        weight: selectedWeight,
        handle: selectedHandle,
        query: searchQuery,
      }),
    [selectedCategory, selectedWeight, selectedHandle, searchQuery],
  );

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedWeight !== 'all' ||
    selectedHandle !== 'all' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    onCategoryChange('all');
    onWeightChange('all');
    onHandleChange('all');
    onSearchQueryChange('');
  };

  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0D1526] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
              {audience === 'b2b' ? 'Wholesale & OEM Catalogue' : 'Featured Hand Tools'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
              {audience === 'b2b'
                ? 'Factory-direct tools built for trade volume'
                : 'Precision-forged tools ready for every job'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Showing <span className="font-bold text-[#0B1220] dark:text-white">{filtered.length}</span>{' '}
              of {PRODUCTS.length} featured SKUs
            </span>
            {compareIds.length > 0 && (
              <a
                href="#compare"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E5BFF] hover:underline"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Comparison ({compareIds.length})</span>
              </a>
            )}
          </div>
        </div>

        {/* Horizontal Scroll-Snap Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="no-scrollbar mt-8 flex snap-x snap-mandatory items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`min-h-[42px] shrink-0 snap-start whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#0B1220] text-white dark:bg-[#1E5BFF]'
                : 'bg-[#F1F5F9] text-slate-700 hover:bg-slate-200 dark:bg-[#16223A] dark:text-slate-300 dark:hover:bg-[#1E2E4D]'
            }`}
          >
            All Tools
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`min-h-[42px] shrink-0 snap-start whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#0B1220] text-white dark:bg-[#1E5BFF]'
                  : 'bg-[#F1F5F9] text-slate-700 hover:bg-slate-200 dark:bg-[#16223A] dark:text-slate-300 dark:hover:bg-[#1E2E4D]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Weight, Handle & Keyword Filter Bar */}
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#F6F8FB] p-3.5 dark:border-slate-800 dark:bg-[#111A2E] sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <SlidersHorizontal className="h-4 w-4 text-[#1E5BFF]" aria-hidden="true" />
            <span>Refine:</span>
          </div>

          <label className="flex items-center gap-2 text-xs">
            <span className="sr-only">Filter by weight</span>
            <select
              aria-label="Filter by weight"
              value={selectedWeight}
              onChange={(e) => onWeightChange(e.target.value as WeightBucket | 'all')}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0B1220] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100"
            >
              <option value="all">All Weights</option>
              <option value="light">Light (≤ 550g)</option>
              <option value="medium">Standard (0.5 – 1 kg)</option>
              <option value="heavy">Heavy Duty (1 kg – 5 kg)</option>
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs">
            <span className="sr-only">Filter by handle type</span>
            <select
              aria-label="Filter by handle type"
              value={selectedHandle}
              onChange={(e) => onHandleChange(e.target.value as HandleType | 'all')}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0B1220] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100"
            >
              <option value="all">All Handle Types</option>
              <option value="Wooden">Seasoned Wooden</option>
              <option value="Fiber / Steel">Fiber / Steel Shaft</option>
              <option value="Head Only">Hammer Head Only</option>
              <option value="Insulated / Forged">Insulated / Solid Forged</option>
            </select>
          </label>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            placeholder="Filter by SKU, tool name, colour..."
            aria-label="Filter products by keyword"
            className="min-h-[40px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-[#0B1220] placeholder:text-slate-400 dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100 sm:min-w-[200px]"
          />

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-[#1E5BFF] hover:bg-[#1E5BFF]/10 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Product Grid / Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-[#F6F8FB] p-12 text-center dark:border-slate-700 dark:bg-[#111A2E]">
            <p className="font-display text-lg font-bold text-[#0B1220] dark:text-white">
              No tools match that filter combination
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Try clearing your filters, or ask our Jalandhar sales desk for custom OEM sizes & weights.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#1E5BFF] px-5 text-sm font-semibold text-white hover:bg-[#1545cc]"
            >
              Show All Featured Tools
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((product) => {
              const isCompared = compareIds.includes(product.id);
              const waUrl = buildWhatsAppLink(
                SITE_CONFIG.whatsappNumber,
                `Hello Pushpa Hand Tools, I'd like to enquire about ${product.name} (${product.sku}, ${product.weightLabel}).`,
              );

              return (
                <motion.article
                  key={product.id}
                  layout="position"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-[0_18px_36px_rgba(11,18,32,0.09)] dark:border-slate-800 dark:bg-[#111A2E]"
                >
                  {/* Studio Image Container */}
                  <div className="relative flex h-56 items-center justify-center bg-[#EEF2F7] p-6 dark:bg-[#16223A]">
                    <img
                      src={product.images[0]}
                      alt={`${product.name} — ${product.colour}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-44 w-auto max-w-[85%] object-contain drop-shadow-[0_14px_20px_rgba(11,18,32,0.2)] transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(product.id)}
                        aria-pressed={isCompared}
                        aria-label={`${isCompared ? 'Remove' : 'Add'} ${product.name} ${isCompared ? 'from' : 'to'} comparison`}
                        className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold shadow-sm transition-colors ${
                          isCompared
                            ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white'
                            : 'border-slate-200/80 bg-white/95 text-[#0B1220] hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220]/90 dark:text-slate-100'
                        }`}
                      >
                        {isCompared ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{isCompared ? 'Compared' : 'Compare'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`Quick view specs for ${product.name}`}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200/80 bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#0B1220] shadow-sm transition-colors hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220]/90 dark:text-slate-100"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Specs</span>
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {product.categoryLabel} · {product.weightLabel} · {product.handleType}
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#0B1220] dark:text-white">
                        <button
                          type="button"
                          onClick={() => onQuickView(product)}
                          className="text-left transition-colors hover:text-[#1E5BFF]"
                        >
                          {product.name}
                        </button>
                      </h3>

                      {/* Clear Dual B2C / B2B Price Line */}
                      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                        <span className="font-bold text-[#0B1220] tabular-nums dark:text-white">
                          B2C {formatInr(product.retailPriceInr)}
                        </span>
                        <span className="font-bold text-[#1E5BFF] tabular-nums dark:text-[#60A5FA]">
                          B2B {formatInr(product.wholesalePriceInr)}/pc (MOQ {product.b2bMoq})
                        </span>
                      </div>

                      <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        {product.features.slice(0, 2).map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#1E5BFF]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dual B2C + B2B Add to Cart Row */}
                    <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onAddToCart(product, 'b2c')}
                          className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors active:scale-[0.98] whitespace-nowrap ${
                            audience === 'b2c'
                              ? 'bg-[#FF6B1A] text-white hover:bg-[#e55a0e]'
                              : 'border border-slate-300 bg-white text-[#0B1220] hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100'
                          }`}
                        >
                          <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add B2C</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(product, 'b2b')}
                          className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors active:scale-[0.98] whitespace-nowrap ${
                            audience === 'b2b'
                              ? 'bg-[#FF6B1A] text-white hover:bg-[#e55a0e]'
                              : 'bg-[#1E5BFF] text-white hover:bg-[#1545cc]'
                          }`}
                        >
                          <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add B2B ({product.b2bMoq})</span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-slate-600 transition-colors hover:text-[#16A34A] dark:text-slate-400"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                          <span>WhatsApp Enquire</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onRequestBulkQuote(`${product.name} (${product.sku})`)}
                          className="font-semibold text-[#1E5BFF] hover:underline dark:text-[#60A5FA]"
                        >
                          Custom RFQ →
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
          *Indicative retail & bulk prices shown for online/UPI ordering and budgeting. B2B lots automatically apply 10% rebate at 150+ pcs and 16% rebate at 500+ pcs with 18% GST invoice.
        </p>
      </div>
    </section>
  );
}
