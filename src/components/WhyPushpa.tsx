import { motion } from 'motion/react';
import { Award, Factory, Hand, IndianRupee, ShieldCheck, Wrench } from 'lucide-react';

const FEATURES = [
  {
    icon: Wrench,
    title: 'Precision Drop-Forged',
    description:
      'High-carbon steel billets forged in closed impression dies for dense internal grain structure and balanced swing weight.',
  },
  {
    icon: ShieldCheck,
    title: 'Corrosion Resistant',
    description:
      'Signature Pushpa Blue powder-coat and baked enamel finishes shield steel heads against monsoon humidity and garage oils.',
  },
  {
    icon: Hand,
    title: 'Perfect Ergonomic Grip',
    description:
      'Kiln-seasoned hardwood, vibration-damping fiberglass, and slip-guard insulated handles shaped for all-day control.',
  },
  {
    icon: Award,
    title: 'Batch Quality Tested',
    description:
      'Controlled differential hardening (50–56 HRC) paired with weight checks and handle wedge-lock inspection before dispatch.',
  },
  {
    icon: Factory,
    title: 'Proudly Made in Jalandhar',
    description:
      'Manufactured in Punjab’s historic hand-tool cluster since 1990 — combining generational smithing skill with modern tooling.',
  },
  {
    icon: IndianRupee,
    title: 'Factory-Direct Bulk Pricing',
    description:
      'Transparent B2C retail and tiered B2B wholesale pricing with 18% GST tax invoices, UPI/Online checkout, and OEM options.',
  },
];

export function WhyPushpa() {
  return (
    <section
      id="why-pushpa"
      className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0D1526] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
            Why Professionals Choose Pushpa
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
            Engineered to outlast the toughest Indian jobsites
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Every hammer head, plier jaw, and masonry chisel leaves our Jalandhar unit built for repeatable accuracy and honest value.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#1E5BFF]/50 dark:border-slate-800 dark:bg-[#111A2E]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1E5BFF]/10 text-[#1E5BFF] transition-transform duration-200 group-hover:scale-105 dark:bg-[#1E5BFF]/20 dark:text-[#60A5FA]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1220] dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
