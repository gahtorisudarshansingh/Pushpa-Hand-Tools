import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { FORGING_STEPS, HERITAGE_TIMELINE, HERO_MEDIA, SITE_CONFIG } from '../data/siteConfig';

function AnimatedStatNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, target, prefersReduced]);

  return (
    <span ref={ref} className="font-stat text-5xl font-bold tracking-tight text-white tabular-nums sm:text-6xl">
      {display.toLocaleString('en-IN')}
      <span className="text-[#FF6B1A]">{suffix}</span>
    </span>
  );
}

export function CraftedHeritage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="heritage"
      className="bg-[#0B1220] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story Split: Copy & Timeline + Authentic Forge Photography */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#60A5FA] uppercase">
                Crafted in Jalandhar · India’s Hand-Tool Capital
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Three decades of heat, steel, and honest Punjab engineering
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                From our manufacturing unit in Raja Garden, Basti Danishmandan, Pushpa Hand Tools has grown from a specialist hammer forge in 1990 into a multi-category industrial supplier serving workshops across India, Nepal, and Uganda.
              </p>
            </div>

            {/* Clean Editorial Timeline */}
            <ol className="mt-8 space-y-5 border-t border-white/10 pt-8">
              {HERITAGE_TIMELINE.map((milestone) => (
                <li key={milestone.year} className="grid grid-cols-12 gap-4">
                  <div className="col-span-3 font-stat text-2xl font-bold tracking-wide text-[#FF6B1A] tabular-nums">
                    {milestone.year}
                  </div>
                  <div className="col-span-9">
                    <h3 className="font-display text-base font-bold text-white">
                      {milestone.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {milestone.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Forge Photography Pair */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111A2E]">
              <img
                src={HERO_MEDIA.forgeFurnace}
                alt="Red-hot carbon steel billet heated in a forging furnace prior to drop-forging"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover sm:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060A14]/90 via-[#060A14]/45 to-transparent p-5">
                <div className="text-xs font-semibold text-[#93C5FD]">1,100 °C Drop Forging</div>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Dense grain alignment for chip-resistant faces
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111A2E]">
              <img
                src={HERO_MEDIA.forgeAnvil}
                alt="Master toolsmith shaping forged steel on an industrial anvil with flying sparks"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover sm:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060A14]/90 via-[#060A14]/45 to-transparent p-5">
                <div className="text-xs font-semibold text-[#93C5FD]">Jalandhar Craftsmanship</div>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Every lot balanced, tempered & batch inspected
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 6-Step Horizontal Forging Process Stepper */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-[#111A2E]/90 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#60A5FA] uppercase">
                Six-Stage Manufacturing Process
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                From raw carbon steel to jobsite-ready tools
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Select a stage to inspect metallurgical & QA controls
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Forging process steps"
            className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-6"
          >
            {FORGING_STEPS.map((stage, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStep(idx)}
                  className={`min-w-[155px] shrink-0 snap-start rounded-xl border p-3.5 text-left transition-colors lg:min-w-0 ${
                    isActive
                      ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white shadow-[0_8px_22px_rgba(30,91,255,0.35)]'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  <div
                    className={`font-stat text-xl font-bold tabular-nums ${
                      isActive ? 'text-white' : 'text-[#FF6B1A]'
                    }`}
                  >
                    {stage.step}
                  </div>
                  <div className="mt-1 font-display text-xs font-bold leading-snug">
                    {stage.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <motion.div
            key={FORGING_STEPS[activeStep].step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center"
          >
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#93C5FD]">
                Stage {FORGING_STEPS[activeStep].step} · {FORGING_STEPS[activeStep].spec}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                {FORGING_STEPS[activeStep].summary}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveStep((prev) => (prev - 1 + FORGING_STEPS.length) % FORGING_STEPS.length)
                }
                className="min-h-[40px] rounded-lg border border-white/15 px-3.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveStep((prev) => (prev + 1) % FORGING_STEPS.length)}
                className="min-h-[40px] rounded-lg bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                Next Stage
              </button>
            </div>
          </motion.div>
        </div>

        {/* Animated Stats Counters Bar */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-12 lg:grid-cols-4">
          {SITE_CONFIG.stats.map((stat) => (
            <div key={stat.id} className="flex flex-col">
              <AnimatedStatNumber target={stat.value} suffix={stat.suffix} />
              <div className="mt-2 font-display text-sm font-bold text-white">{stat.label}</div>
              <div className="mt-0.5 text-xs text-slate-400">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
