import { Car, Flame, Globe2, Hammer, HardHat, Sprout, TrainFront } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../data/siteConfig';

const ICONS = {
  construction: HardHat,
  automotive: Car,
  fabrication: Flame,
  railways: TrainFront,
  carpentry: Hammer,
  agriculture: Sprout,
  export: Globe2,
} as const;

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="border-t border-slate-200 bg-[#F6F8FB] py-16 dark:border-slate-800 dark:bg-[#0B1220] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
            Industries & Sectors Served
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
            Built for seven demanding trades across India & abroad
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES_SERVED.map((sector) => {
            const Icon = ICONS[sector.id as keyof typeof ICONS] ?? Hammer;
            return (
              <div
                key={sector.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#1E5BFF]/50 dark:border-slate-800 dark:bg-[#111A2E]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1220] text-white dark:bg-[#1E5BFF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0B1220] dark:text-white">
                    {sector.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {sector.benefit}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  Key tools: {sector.tools}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
