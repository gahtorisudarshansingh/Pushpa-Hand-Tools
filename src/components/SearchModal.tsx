import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, ShoppingCart, X } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { formatInr, type CartItemMode } from '../utils/cartLogic';
import { filterProducts } from '../utils/catalogLogic';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, mode: CartItemMode) => void;
}

export function SearchModal({ open, onClose, onQuickView, onAddToCart }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const allMatches = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category: 'all',
        weight: 'all',
        handle: 'all',
        query,
      }),
    [query],
  );

  const results = useMemo(() => allMatches.slice(0, 15), [allMatches]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-start justify-center p-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search Pushpa Hand Tools catalogue"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#060A14]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#111A2E]"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search all ${PRODUCTS.length} SKUs by name, SKU #01–#75, spec (e.g. 50 HRC, plumb bob, karni)...`}
                aria-label="Search tools"
                className="min-h-[40px] flex-1 bg-transparent text-sm text-[#0B1220] placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
              <span className="hidden text-xs font-semibold text-slate-400 tabular-nums sm:inline">
                {allMatches.length} / {PRODUCTS.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {results.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No tools found for “{query}”. Try “SKU #22”, “Cross Pein”, “Plumb Bob”, “Gurmala”, or “50 HRC”.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {results.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl p-2.5 hover:bg-slate-50 dark:hover:bg-[#16223A]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onQuickView(item);
                        }}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#EEF2F7] p-1.5 dark:bg-[#0B1220]">
                          <img
                            src={item.images[0]}
                            alt=""
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-display text-sm font-bold text-[#0B1220] dark:text-white">
                            <span className="mr-1.5 text-xs font-semibold text-[#1E5BFF] tabular-nums">
                              {item.sku}
                            </span>
                            {item.name}
                          </div>
                          <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {item.categoryLabel} · {item.weightLabel} · MOQ {item.b2bMoq} · B2C{' '}
                            {formatInr(item.retailPriceInr)}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart(item, 'b2c');
                          onClose();
                        }}
                        aria-label={`Add ${item.name} to B2C cart`}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg bg-[#1E5BFF] px-3 text-xs font-semibold text-white hover:bg-[#1545cc]"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
