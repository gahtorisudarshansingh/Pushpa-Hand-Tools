import { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS, type Product } from '../data/products';
import { formatInr, MAX_COMPARE_ITEMS, type CartItemMode } from '../utils/cartLogic';

interface ProductComparisonProps {
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
  onClearCompare: () => void;
  onAddToCart: (product: Product, mode: CartItemMode) => void;
  onQuickView: (product: Product) => void;
}

interface SpecRow {
  key: string;
  label: string;
  getValue: (p: Product) => string;
}

const CORE_SPEC_ROWS: SpecRow[] = [
  { key: 'sku', label: 'SKU Code', getValue: (p) => p.sku },
  { key: 'category', label: 'Category', getValue: (p) => p.categoryLabel },
  { key: 'weight', label: 'Weight / Range', getValue: (p) => p.weightLabel },
  { key: 'length', label: 'Handle Length / Size', getValue: (p) => p.lengthLabel },
  { key: 'handleType', label: 'Handle Type', getValue: (p) => p.handleType },
  { key: 'material', label: 'Material & Forging', getValue: (p) => p.material },
  { key: 'colour', label: 'Colour / Finish', getValue: (p) => p.colour },
  { key: 'warranty', label: 'Warranty', getValue: (p) => p.warranty },
  { key: 'moq', label: 'B2B MOQ', getValue: (p) => p.moq },
  { key: 'origin', label: 'Origin', getValue: (p) => p.origin },
  { key: 'unspsc', label: 'UNSPSC Code', getValue: (p) => p.unspsc },
  {
    key: 'retail',
    label: 'B2C Retail Price',
    getValue: (p) => `${formatInr(p.retailPriceInr)} / unit`,
  },
  {
    key: 'wholesale',
    label: 'B2B Wholesale Rate',
    getValue: (p) => `${formatInr(p.wholesalePriceInr)} / pc (+18% GST)`,
  },
];

const CORE_LABELS_LOWER = new Set([
  'sku code',
  'category',
  'weight',
  'head weight',
  'weight / range',
  'handle length',
  'handle length / size',
  'handle type',
  'material',
  'material & forging',
  'colour',
  'color',
  'colour / finish',
  'warranty',
  'moq',
  'minimum order quantity',
  'origin',
  'country of origin',
  'unspsc code',
  'brand',
  'brand name',
]);

export function ProductComparison({
  compareIds,
  onToggleCompare,
  onClearCompare,
  onAddToCart,
  onQuickView,
}: ProductComparisonProps) {
  const [highlightDiffOnly, setHighlightDiffOnly] = useState(false);
  const [selectedToAdd, setSelectedToAdd] = useState('');

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [compareIds],
  );

  const groupedAvailable = useMemo(
    () =>
      PRODUCT_CATEGORIES.map((cat) => ({
        category: cat,
        items: PRODUCTS.filter((p) => p.category === cat.id && !compareIds.includes(p.id)),
      })).filter((group) => group.items.length > 0),
    [compareIds],
  );

  // Dynamically append additional PDF technical specs present across compared SKUs
  const allSpecRows = useMemo<SpecRow[]>(() => {
    const extraLabels: string[] = [];
    const seen = new Set<string>(CORE_LABELS_LOWER);

    for (const prod of comparedProducts) {
      for (const spec of prod.specs) {
        const key = spec.label.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          extraLabels.push(spec.label);
        }
      }
    }

    const extraRows: SpecRow[] = extraLabels.map((label) => ({
      key: `extra-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      label,
      getValue: (p: Product) => {
        const match = p.specs.find(
          (s) => s.label.trim().toLowerCase() === label.trim().toLowerCase(),
        );
        return match ? match.value : '—';
      },
    }));

    return [...CORE_SPEC_ROWS, ...extraRows];
  }, [comparedProducts]);

  const handleAddFromDropdown = () => {
    if (!selectedToAdd) return;
    onToggleCompare(selectedToAdd);
    setSelectedToAdd('');
  };

  return (
    <section
      id="compare"
      className="border-t border-slate-200 bg-[#F6F8FB] py-16 dark:border-slate-800 dark:bg-[#0B1220] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Inventory Selector Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
              Side-by-Side 75-SKU Technical Comparison
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
              Compare Pushpa tools head-to-head
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Select up to {MAX_COMPARE_ITEMS} tools from all {PRODUCTS.length} Pushpa SKUs to inspect weight, handle length, forged steel grade, hardness, warranty, MOQ, and B2C vs B2B pricing side by side.
            </p>
          </div>

          {/* Add Tool From Categorized 75-SKU Inventory Control */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <label htmlFor="compare-inventory-select" className="sr-only">
                Select tool from 75-SKU inventory to compare
              </label>
              <select
                id="compare-inventory-select"
                value={selectedToAdd}
                onChange={(e) => setSelectedToAdd(e.target.value)}
                disabled={groupedAvailable.length === 0}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-9 text-sm text-[#0B1220] dark:border-slate-700 dark:bg-[#111A2E] dark:text-slate-100 sm:w-88"
              >
                <option value="">
                  {compareIds.length >= MAX_COMPARE_ITEMS
                    ? 'Replace oldest slot from 75 SKUs...'
                    : 'Add from all 75 SKUs...'}
                </option>
                {groupedAvailable.map(({ category, items }) => (
                  <optgroup key={category.id} label={`${category.name} (${category.skuTotal})`}>
                    {items.map((item) => (
                      <option key={item.id} value={item.id}>
                        [{item.sku}] {item.name} — {item.weightLabel}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddFromDropdown}
                disabled={!selectedToAdd}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-[#1E5BFF] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1545cc] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Comparison Toolbar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-3 dark:border-slate-800">
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1220] tabular-nums dark:text-white">
              <ArrowLeftRight className="h-4 w-4 text-[#1E5BFF]" aria-hidden="true" />
              {comparedProducts.length} / {MAX_COMPARE_ITEMS} tools selected
            </span>
            <label className="inline-flex cursor-pointer items-center gap-2 select-none">
              <input
                type="checkbox"
                checked={highlightDiffOnly}
                onChange={(e) => setHighlightDiffOnly(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#1E5BFF] focus:ring-[#1E5BFF]"
              />
              <span>Highlight differences</span>
            </label>
          </div>

          <div className="flex items-center gap-3">
            {comparedProducts.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Comparison</span>
              </button>
            )}
          </div>
        </div>

        {/* Comparative Table */}
        {comparedProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-[#111A2E]">
            <p className="font-display text-lg font-bold text-[#0B1220] dark:text-white">
              No tools selected for comparison yet
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Click “Compare” on any of the 75 SKUs above, or pick tools using the categorized inventory dropdown.
            </p>
            <button
              type="button"
              onClick={() => {
                onToggleCompare('wooden-handle-cross-pein-hammer');
                onToggleCompare('ball-pein-hammer-with-wooden-handle');
                onToggleCompare('sledge-hammer-with-wooden-handle');
              }}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E5BFF] px-5 text-sm font-semibold text-white hover:bg-[#1545cc]"
            >
              Load Flagship Hammer Comparison
            </button>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111A2E]">
            <table
              data-testid="comparison-table"
              className="w-full min-w-[680px] border-collapse text-left text-sm"
            >
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th
                    scope="col"
                    className="w-52 bg-[#F8FAFC] p-5 align-bottom text-xs font-semibold tracking-wider text-slate-500 uppercase dark:bg-[#0D1526] dark:text-slate-400"
                  >
                    Specification
                  </th>
                  {comparedProducts.map((product) => (
                    <th
                      key={product.id}
                      scope="col"
                      className="min-w-[210px] border-l border-slate-200 p-5 align-top dark:border-slate-800"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1E5BFF] tabular-nums dark:text-[#60A5FA]">
                          {product.sku}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleCompare(product.id)}
                          aria-label={`Remove ${product.name} from comparison`}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-white"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="mt-2 flex h-32 w-full items-center justify-center rounded-xl bg-[#EEF2F7] p-3 transition-transform hover:scale-[1.02] dark:bg-[#16223A]"
                        aria-label={`Inspect ${product.name}`}
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="max-h-24 w-auto max-w-[85%] object-contain drop-shadow-[0_10px_14px_rgba(11,18,32,0.18)]"
                        />
                      </button>

                      <div className="mt-3 font-display text-sm font-bold leading-snug text-[#0B1220] dark:text-white">
                        {product.name}
                      </div>

                      {/* Dual B2C & B2B Add to Cart Buttons */}
                      <div className="mt-3 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => onAddToCart(product, 'b2c')}
                          className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-md border border-slate-300 bg-white px-2 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-100 whitespace-nowrap"
                        >
                          <ShoppingCart className="h-3 w-3" aria-hidden="true" />
                          <span>B2C</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(product, 'b2b')}
                          className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-md bg-[#1E5BFF] px-2 text-xs font-semibold text-white transition-colors hover:bg-[#1545cc] whitespace-nowrap"
                        >
                          <ShoppingCart className="h-3 w-3" aria-hidden="true" />
                          <span>B2B ({product.b2bMoq})</span>
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {allSpecRows.map((row) => {
                  const values = comparedProducts.map((p) => row.getValue(p));
                  const allEqual = values.every((v) => v === values[0]);
                  const isDiffRow = comparedProducts.length > 1 && !allEqual;

                  return (
                    <tr
                      key={row.key}
                      className={
                        highlightDiffOnly && isDiffRow
                          ? 'bg-[#1E5BFF]/[0.06] dark:bg-[#1E5BFF]/15'
                          : 'odd:bg-white even:bg-[#FAFBFD] dark:odd:bg-[#111A2E] dark:even:bg-[#0F172A]'
                      }
                    >
                      <th
                        scope="row"
                        className="p-4 text-xs font-semibold text-slate-600 dark:text-slate-300"
                      >
                        <div className="flex items-center gap-1.5">
                          <span>{row.label}</span>
                          {highlightDiffOnly && !isDiffRow && comparedProducts.length > 1 && (
                            <Check className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          )}
                        </div>
                      </th>
                      {comparedProducts.map((product, idx) => (
                        <td
                          key={`${row.key}-${product.id}`}
                          className={`border-l border-slate-200 p-4 text-xs leading-relaxed tabular-nums dark:border-slate-800 ${
                            row.key === 'retail' || row.key === 'wholesale'
                              ? 'font-bold text-[#0B1220] dark:text-white'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {values[idx]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
