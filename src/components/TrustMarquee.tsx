import { TRUST_MARQUEE_ITEMS } from '../data/siteConfig';

export function TrustMarquee() {
  const repeated = [...TRUST_MARQUEE_ITEMS, ...TRUST_MARQUEE_ITEMS];

  return (
    <section
      aria-label="Trade credentials and supply network"
      className="overflow-hidden border-y border-slate-200 bg-white py-3.5 dark:border-slate-800 dark:bg-[#0F172A]"
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((label, index) => (
          <div
            key={`${label}-${index}`}
            className="flex shrink-0 items-center gap-10 text-xs font-semibold tracking-[0.08em] text-slate-700 uppercase dark:text-slate-300"
          >
            <span>{label}</span>
            <span aria-hidden="true" className="text-[#1E5BFF]">
              /
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
