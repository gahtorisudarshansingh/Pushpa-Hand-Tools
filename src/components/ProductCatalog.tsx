import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftRight,
  Camera,
  Check,
  Download,
  Eye,
  LayoutGrid,
  MessageCircle,
  RotateCcw,
  ShoppingCart,
  SlidersHorizontal,
  Table2,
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
import { downloadProductCatalogue } from '../utils/catalogueDownload';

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

const INITIAL_GRID_COUNT = 18;
const GRID_STEP = 18;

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
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [visibleCount, setVisibleCount] = useState(INITIAL_GRID_COUNT);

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

  useEffect(() => {
    setVisibleCount(INITIAL_GRID_COUNT);
  }, [selectedCategory, selectedWeight, selectedHandle, searchQuery]);

  const displayedProducts = useMemo(() => {
    if (viewMode === 'table' || hasActiveFilters) return filtered;
    return filtered.slice(0, visibleCount);
  }, [filtered, hasActiveFilters, viewMode, visibleCount]);

  const remainingCount = Math.max(0, filtered.length - displayedProducts.length);

  const resetFilters = () => {
    onCategoryChange('all');
    onWeightChange('all');
    onHandleChange('all');
    onSearchQueryChange('');
    setVisibleCount(INITIAL_GRID_COUNT);
  };

  return (
    <section
      id="products"
      className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0D1526] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
              {audience === 'b2b'
                ? 'Complete 75-SKU Wholesale & OEM Catalogue'
                : 'Complete 75-SKU Factory Catalogue'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
              {audience === 'b2b'
                ? 'All 75 factory-forged SKUs with full technical specs'
                : 'Every Pushpa hand tool — all 75 SKUs & full specs'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600 tabular-nums dark:text-slate-400">
            <span data-testid="catalog-sku-count" className="text-xs sm:text-sm">
              Showing{' '}
              <span className="font-bold text-[#0B1220] dark:text-white">
                {displayedProducts.length}
              </span>{' '}
              {displayedProducts.length !== filtered.length && (
                <>
                  of <span className="font-bold text-[#0B1220] dark:text-white">{filtered.length}</span>{' '}
                  matched ·{' '}
                </>
              )}
              {displayedProducts.length === filtered.length && (
                <>
                  of <span className="font-bold text-[#0B1220] dark:text-white">{PRODUCTS.length}</span>{' '}
                </>
              )}
              SKUs
            </span>

            {/* Grid vs 75-SKU Spec Table Toggle */}
            <div
              role="group"
              aria-label="Catalogue view mode"
              className="inline-flex rounded-lg border border-slate-200 bg-[#F1F5F9] p-0.5 dark:border-slate-700 dark:bg-[#16223A]"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#0B1220] shadow-xs dark:bg-[#1E5BFF] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Card Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'table'
                    ? 'bg-white text-[#0B1220] shadow-xs dark:bg-[#1E5BFF] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>75-SKU Spec Table</span>
              </button>
            </div>

            <button
              type="button"
              onClick={downloadProductCatalogue}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-[#0B1220] transition-colors hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#111A2E] dark:text-slate-100 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-[#1E5BFF]" aria-hidden="true" />
              <span>Official 75-SKU PDF</span>
            </button>

            {compareIds.length > 0 && (
              <a
                href="#compare"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E5BFF] hover:underline whitespace-nowrap"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compare ({compareIds.length})</span>
              </a>
            )}
          </div>
        </div>

        {/* Horizontal Scroll-Snap Category Tabs with Exact SKU Counts */}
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
            className={`min-h-[42px] shrink-0 snap-start whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors tabular-nums ${
              selectedCategory === 'all'
                ? 'bg-[#0B1220] text-white dark:bg-[#1E5BFF]'
                : 'bg-[#F1F5F9] text-slate-700 hover:bg-slate-200 dark:bg-[#16223A] dark:text-slate-300 dark:hover:bg-[#1E2E4D]'
            }`}
          >
            All Tools ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`min-h-[42px] shrink-0 snap-start whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors tabular-nums ${
                selectedCategory === cat.id
                  ? 'bg-[#0B1220] text-white dark:bg-[#1E5BFF]'
                  : 'bg-[#F1F5F9] text-slate-700 hover:bg-slate-200 dark:bg-[#16223A] dark:text-slate-300 dark:hover:bg-[#1E2E4D]'
              }`}
            >
              {cat.shortName} ({cat.skuTotal})
            </button>
          ))}
        </div>

        {/* Weight, Handle & Keyword/Spec Filter Bar */}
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
              <option value="heavy">Heavy Duty (1 kg – 5 kg+)</option>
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
            placeholder="Search SKU #01–#75, tool, material, hardness, MOQ..."
            aria-label="Filter products by keyword or specification"
            className="min-h-[40px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-[#0B1220] placeholder:text-slate-400 dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100 sm:min-w-[220px]"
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

        {/* Empty State / Card Grid / 75-SKU Spec Table */}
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
              Show All 75 SKUs
            </button>
          </div>
        ) : viewMode === 'table' ? (
          /* Master 75-SKU Technical Specification Table */
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#111A2E]">
            <table
              data-testid="sku-spec-table"
              className="w-full min-w-[1060px] border-collapse text-left text-xs"
            >
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-[#0B1220] dark:text-slate-400">
                  <th scope="col" className="px-4 py-3.5">SKU</th>
                  <th scope="col" className="px-4 py-3.5">Product & Photo</th>
                  <th scope="col" className="px-4 py-3.5">Category</th>
                  <th scope="col" className="px-4 py-3.5">Material & Build</th>
                  <th scope="col" className="px-4 py-3.5">Weight & Size</th>
                  <th scope="col" className="px-4 py-3.5">Complete Specifications</th>
                  <th scope="col" className="px-4 py-3.5">MOQ & Warranty</th>
                  <th scope="col" className="px-4 py-3.5">B2C / B2B Rate</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {displayedProducts.map((product) => {
                  const isCompared = compareIds.includes(product.id);
                  return (
                    <tr
                      key={product.id}
                      data-testid="sku-spec-row"
                      className="transition-colors hover:bg-[#F8FAFC] dark:hover:bg-[#16223A]/60"
                    >
                      <td className="px-4 py-3.5 align-top font-bold whitespace-nowrap text-[#1E5BFF] tabular-nums dark:text-[#60A5FA]">
                        {product.sku}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => onQuickView(product)}
                            aria-label={`View specs for ${product.name}`}
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#EEF2F7] p-1 dark:border-slate-700 dark:bg-[#16223A]"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain"
                            />
                          </button>
                          <div className="min-w-[160px]">
                            <button
                              type="button"
                              onClick={() => onQuickView(product)}
                              className="text-left font-display text-xs font-bold leading-snug text-[#0B1220] hover:text-[#1E5BFF] dark:text-white"
                            >
                              {product.name}
                            </button>
                            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              {product.colour} · {product.images.length} photo
                              {product.images.length === 1 ? '' : 's'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top text-slate-600 dark:text-slate-300">
                        <div>{product.categoryLabel}</div>
                        <div className="mt-0.5 text-[11px] text-slate-400">{product.handleType}</div>
                      </td>
                      <td className="max-w-[170px] px-4 py-3.5 align-top text-slate-700 dark:text-slate-200">
                        {product.material}
                      </td>
                      <td className="px-4 py-3.5 align-top whitespace-nowrap tabular-nums text-slate-700 dark:text-slate-200">
                        <div className="font-semibold">{product.weightLabel}</div>
                        <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {product.lengthLabel}
                        </div>
                      </td>
                      <td className="max-w-[290px] px-4 py-3.5 align-top">
                        <dl className="space-y-0.5 text-[11px] leading-snug">
                          {product.specs.map((spec) => (
                            <div key={`${product.id}-${spec.label}`} className="flex gap-1.5">
                              <dt className="shrink-0 font-semibold text-slate-500 dark:text-slate-400">
                                {spec.label}:
                              </dt>
                              <dd className="text-slate-800 dark:text-slate-200">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </td>
                      <td className="px-4 py-3.5 align-top whitespace-nowrap tabular-nums">
                        <div className="font-semibold text-[#0B1220] dark:text-white">
                          {product.moq}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {product.warranty}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top whitespace-nowrap tabular-nums">
                        <div className="font-bold text-[#0B1220] dark:text-white">
                          B2C {formatInr(product.retailPriceInr)}
                        </div>
                        <div className="mt-0.5 font-semibold text-[#1E5BFF] dark:text-[#60A5FA]">
                          B2B {formatInr(product.wholesalePriceInr)}/pc
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top text-right">
                        <div className="flex flex-col items-end gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onQuickView(product)}
                              className="inline-flex min-h-[30px] items-center gap-1 rounded-md border border-slate-300 bg-white px-2 text-[11px] font-semibold text-[#0B1220] hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100 whitespace-nowrap"
                            >
                              <Eye className="h-3 w-3" aria-hidden="true" />
                              <span>Specs</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleCompare(product.id)}
                              aria-pressed={isCompared}
                              className={`inline-flex min-h-[30px] items-center gap-1 rounded-md border px-2 text-[11px] font-semibold whitespace-nowrap ${
                                isCompared
                                  ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white'
                                  : 'border-slate-300 bg-white text-[#0B1220] hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100'
                              }`}
                            >
                              {isCompared ? (
                                <Check className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>{isCompared ? 'Added' : 'Compare'}</span>
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onAddToCart(product, 'b2c')}
                              className="inline-flex min-h-[30px] items-center rounded-md bg-[#FF6B1A] px-2.5 text-[11px] font-bold text-white hover:bg-[#e55a0e] whitespace-nowrap"
                            >
                              + B2C
                            </button>
                            <button
                              type="button"
                              onClick={() => onAddToCart(product, 'b2b')}
                              className="inline-flex min-h-[30px] items-center rounded-md bg-[#1E5BFF] px-2.5 text-[11px] font-bold text-white hover:bg-[#1545cc] whitespace-nowrap"
                            >
                              + B2B ({product.b2bMoq})
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* Card Grid View */
          <>
            <div
              data-testid="product-grid"
              className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {displayedProducts.map((product) => {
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
                          aria-label={`Full technical specs for ${product.name}`}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200/80 bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#0B1220] shadow-sm transition-colors hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220]/90 dark:text-slate-100"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Full Specs</span>
                        </button>
                      </div>

                      {/* Bottom SKU & Photo Count Strip */}
                      <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-semibold">
                        <span className="rounded bg-[#0B1220]/85 px-2 py-0.5 text-white tabular-nums">
                          {product.sku}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-white/90 px-2 py-0.5 text-slate-700 tabular-nums dark:bg-[#0B1220]/85 dark:text-slate-200">
                          <Camera className="h-3 w-3 text-[#1E5BFF]" aria-hidden="true" />
                          {product.images.length} photo{product.images.length === 1 ? '' : 's'}
                        </span>
                      </div>
                    </div>

                    {/* Product Info & Key Technical Specifications */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {product.categoryLabel} · {product.weightLabel}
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

                        {/* Inline Official Technical Specs Preview */}
                        <dl className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="shrink-0 text-slate-500 dark:text-slate-400">Material</dt>
                            <dd className="truncate text-right font-medium text-[#0B1220] dark:text-slate-200">
                              {product.material}
                            </dd>
                          </div>
                          {product.specs.slice(0, 3).map((spec) => (
                            <div
                              key={`${product.id}-${spec.label}`}
                              className="flex items-baseline justify-between gap-2"
                            >
                              <dt className="shrink-0 text-slate-500 dark:text-slate-400">
                                {spec.label}
                              </dt>
                              <dd className="truncate text-right font-medium text-[#0B1220] tabular-nums dark:text-slate-200">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="shrink-0 text-slate-500 dark:text-slate-400">Warranty</dt>
                            <dd className="truncate text-right font-medium text-[#0B1220] dark:text-slate-200">
                              {product.warranty}
                            </dd>
                          </div>
                        </dl>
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
                            <span>WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => onQuickView(product)}
                            className="font-semibold text-slate-700 hover:text-[#1E5BFF] dark:text-slate-300"
                          >
                            All {product.specs.length} Specs →
                          </button>
                          <button
                            type="button"
                            onClick={() => onRequestBulkQuote(`${product.name} (${product.sku})`)}
                            className="font-semibold text-[#1E5BFF] hover:underline dark:text-[#60A5FA]"
                          >
                            RFQ
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Load More / Show All 75 SKUs Controls */}
            {remainingCount > 0 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + GRID_STEP)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#0B1220] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1E5BFF] dark:bg-[#1E5BFF] dark:hover:bg-[#1545cc]"
                >
                  Load More (+{Math.min(GRID_STEP, remainingCount)} SKUs)
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filtered.length)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-bold text-[#0B1220] transition-colors hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#111A2E] dark:text-white"
                >
                  Show All {filtered.length} SKUs
                </button>
              </div>
            )}
          </>
        )}

        <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
          *All 75 SKUs and factory technical specifications match Pushpa Hand Tools Jalandhar’s official 2026 technical guide. B2B lots automatically apply 10% rebate at 150+ pcs and 16% rebate at 500+ pcs with 18% GST invoice.
        </p>
      </div>
    </section>
  );
}
