import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_CATEGORIES, type ProductCategoryId } from '../data/products';

interface CategoryGridProps {
  onSelectCategory: (categoryId: ProductCategoryId) => void;
}

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  return (
    <section
      id="categories"
      className="bg-[#F6F8FB] py-16 dark:bg-[#0B1220] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
            Complete 75-SKU Factory Directory
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
            75 verified SKUs across eight industrial tool lines
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Every hammer, forged head, plumb bob, wrench, chisel, screwdriver set, and agricultural implement we forge in Jalandhar — click any category to inspect all SKUs and full factory specs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_CATEGORIES.map((category, index) => (
            <motion.button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white text-left transition-transform duration-200 hover:-translate-y-1 hover:border-[#1E5BFF]/50 hover:shadow-[0_14px_30px_rgba(11,18,32,0.08)] dark:border-slate-800 dark:bg-[#111A2E] dark:hover:border-[#1E5BFF]/60"
            >
              {/* Clean Studio Tool Pedestal */}
              <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-[#EEF2F7] p-5 dark:bg-[#16223A]">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="max-h-36 w-auto max-w-[85%] object-contain drop-shadow-[0_12px_18px_rgba(11,18,32,0.18)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Typography & Unboxed Metadata */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{category.highlight}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E5BFF]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0B1220] dark:text-white">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {category.tagline}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {category.skuCount}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
