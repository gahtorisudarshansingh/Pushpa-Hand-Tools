import { useMemo, useState } from 'react';
import { Check, MessageCircle, ShoppingCart, Sparkles } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { formatInr, type CartItemMode } from '../utils/cartLogic';
import {
  buildWhatsAppLink,
  recommendHammer,
  type GripPreference,
  type PowerLevel,
  type WorkType,
} from '../utils/catalogLogic';

interface B2CBuyingGuideProps {
  onAddToCart: (product: Product, mode: CartItemMode) => void;
  onQuickView: (product: Product) => void;
}

export function B2CBuyingGuide({ onAddToCart, onQuickView }: B2CBuyingGuideProps) {
  const [workType, setWorkType] = useState<WorkType>('carpentry');
  const [powerLevel, setPowerLevel] = useState<PowerLevel>('everyday');
  const [gripPreference, setGripPreference] = useState<GripPreference>('wood');

  const recommendation = useMemo(
    () => recommendHammer(PRODUCTS, { workType, powerLevel, gripPreference }),
    [workType, powerLevel, gripPreference],
  );

  const primary = recommendation.primary;
  const waUrl = buildWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    `Hello Pushpa Hand Tools, the Buying Guide recommended ${primary.name} (${primary.sku}) for my workshop. Please share home delivery / UPI order details.`,
  );

  return (
    <section
      id="buying-guide"
      className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0D1526] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
            Shop for Your Home & Workshop
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
            Which Pushpa hammer do you need?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Answer three quick questions below to find the right head weight, pein geometry, and handle grip for your task — then order directly via UPI/Online cart or WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: 3-Question Selector */}
          <div className="space-y-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111A2E] lg:col-span-7">
            {/* Q1 */}
            <div>
              <div className="text-xs font-bold text-[#1E5BFF]">Question 1 of 3</div>
              <h3 className="mt-1 font-display text-base font-bold text-[#0B1220] dark:text-white">
                What will you use the hammer for most?
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    { id: 'carpentry', label: 'Woodwork & Carpentry' },
                    { id: 'metalwork', label: 'Metalwork & Auto Garage' },
                    { id: 'demolition', label: 'Heavy Masonry & Demolition' },
                    { id: 'home-diy', label: 'General Home Repairs & DIY' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={workType === opt.id}
                    onClick={() => setWorkType(opt.id)}
                    className={`min-h-[44px] rounded-lg border px-4 py-2.5 text-left text-xs font-semibold transition-colors ${
                      workType === opt.id
                        ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2 */}
            <div>
              <div className="text-xs font-bold text-[#1E5BFF]">Question 2 of 3</div>
              <h3 className="mt-1 font-display text-base font-bold text-[#0B1220] dark:text-white">
                How much striking weight do you prefer?
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    { id: 'precision', label: 'Light & Precise (≤500g)' },
                    { id: 'everyday', label: 'Balanced All-Round (0.5–1 kg)' },
                    { id: 'heavy', label: 'Heavy Impact (1 kg–5 kg)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={powerLevel === opt.id}
                    onClick={() => setPowerLevel(opt.id)}
                    className={`min-h-[44px] rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      powerLevel === opt.id
                        ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3 */}
            <div>
              <div className="text-xs font-bold text-[#1E5BFF]">Question 3 of 3</div>
              <h3 className="mt-1 font-display text-base font-bold text-[#0B1220] dark:text-white">
                Which handle feel works best in your hand?
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    { id: 'wood', label: 'Seasoned Hardwood' },
                    { id: 'fiber-steel', label: 'Shock-Absorbing Fiber / Steel' },
                    { id: 'head-only', label: 'Replacement Head Only' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={gripPreference === opt.id}
                    onClick={() => setGripPreference(opt.id)}
                    className={`min-h-[44px] rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      gripPreference === opt.id
                        ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Workshop Care Tip */}
            <div className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <strong className="text-[#0B1220] dark:text-white">Workshop Care Tip:</strong>{' '}
              {recommendation.tip}
            </div>
          </div>

          {/* Right: Live Matched Recommendation Card */}
          <div
            data-testid="buying-guide-result"
            className="flex flex-col justify-between rounded-2xl border border-[#1E5BFF]/30 bg-white p-6 shadow-[0_16px_38px_rgba(30,91,255,0.08)] dark:bg-[#111A2E] lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#1E5BFF]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Recommended Match
                </span>
                <span className="text-slate-500 dark:text-slate-400">{primary.sku}</span>
              </div>

              <div className="mt-4 flex h-44 items-center justify-center rounded-xl bg-[#EEF2F7] p-4 dark:bg-[#16223A]">
                <img
                  src={primary.images[0]}
                  alt={primary.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="max-h-36 w-auto max-w-[85%] object-contain drop-shadow-[0_14px_18px_rgba(11,18,32,0.2)]"
                />
              </div>

              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0B1220] dark:text-white">
                {primary.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {primary.weightLabel} · {primary.lengthLabel} · {primary.handleType} ·{' '}
                <strong className="text-[#0B1220] dark:text-white">
                  {formatInr(primary.retailPriceInr)}
                </strong>
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {recommendation.rationale}
              </p>

              <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {primary.features.slice(0, 2).map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E5BFF]" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onAddToCart(primary, 'b2c')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#FF6B1A] px-4 text-xs font-bold text-white hover:bg-[#e55a0e] whitespace-nowrap"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  <span>Add B2C ({formatInr(primary.retailPriceInr)})</span>
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-[#0B1220] hover:border-[#16A34A] hover:text-[#16A34A] dark:border-slate-700 dark:bg-[#0B1220] dark:text-white whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  <span>WhatsApp Order</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => onQuickView(primary)}
                className="w-full py-1.5 text-center text-xs font-semibold text-[#1E5BFF] hover:underline"
              >
                Inspect full technical specifications →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
