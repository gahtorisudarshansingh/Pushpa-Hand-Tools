import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown, Download, MessageCircle } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { HERO_MEDIA, SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS, type AudienceMode, type LanguageCode } from '../data/translations';
import { buildWhatsAppLink } from '../utils/catalogLogic';
import { downloadProductCatalogue } from '../utils/catalogueDownload';

interface HeroSectionProps {
  audience: AudienceMode;
  onAudienceChange: (mode: AudienceMode) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onQuickView: (product: Product) => void;
  onJumpToQuote: (productName?: string) => void;
}

const HERO_SPOTLIGHT_PRODUCTS = PRODUCTS.filter((p) => p.heroHighlight);

const SPARKS = [
  { left: '14%', bottom: '18%', x: '26px', y: '-110px', dur: '2.9s', delay: '0.1s' },
  { left: '28%', bottom: '14%', x: '-18px', y: '-130px', dur: '3.4s', delay: '0.8s' },
  { left: '46%', bottom: '20%', x: '34px', y: '-95px', dur: '2.5s', delay: '1.4s' },
  { left: '62%', bottom: '12%', x: '-22px', y: '-120px', dur: '3.1s', delay: '0.4s' },
  { left: '78%', bottom: '22%', x: '18px', y: '-105px', dur: '2.7s', delay: '1.9s' },
  { left: '86%', bottom: '16%', x: '-30px', y: '-85px', dur: '3.2s', delay: '1.1s' },
];

export function HeroSection({
  audience,
  onAudienceChange,
  language,
  onLanguageChange,
  onQuickView,
  onJumpToQuote,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, prefersReduced ? 0 : 90]);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SPOTLIGHT_PRODUCTS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const activeTool = HERO_SPOTLIGHT_PRODUCTS[activeIndex] ?? PRODUCTS[0];
  const waHref = buildWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    `Hello Pushpa Hand Tools, I am interested in ${activeTool.name} (${activeTool.sku}). Please share availability and pricing.`,
  );

  const isB2B = audience === 'b2b';

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0B1220] pt-16 text-white"
    >
      {/* Ambient Forge Video + Metallic Grid Backdrop (Parallax on Desktop) */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-12 -bottom-12 overflow-hidden"
        aria-hidden="true"
      >
        <video
          autoPlay={!prefersReduced}
          muted
          loop
          playsInline
          poster={HERO_MEDIA.poster}
          className="h-full w-full object-cover opacity-35"
        >
          <source src={HERO_MEDIA.videoWebm} type="video/webm" />
          <source src={HERO_MEDIA.videoMp4} type="video/mp4" />
        </video>
        {/* Brushed steel radial glow + dark readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/90 via-[#0B1220]/75 to-[#0B1220]" />
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 38%, rgba(30, 91, 255, 0.35), transparent 52%), radial-gradient(circle at 22% 80%, rgba(255, 107, 26, 0.22), transparent 46%)',
          }}
        />
        {/* Subtle anvil spark particles */}
        {!prefersReduced &&
          SPARKS.map((s, idx) => (
            <span
              key={idx}
              className="spark-dot hidden sm:block absolute h-1.5 w-1.5 rounded-full bg-[#FFB454] shadow-[0_0_10px_#FF6B1A]"
              style={
                {
                  left: s.left,
                  bottom: s.bottom,
                  '--spark-x': s.x,
                  '--spark-y': s.y,
                  '--spark-dur': s.dur,
                  '--spark-delay': s.delay,
                } as React.CSSProperties
              }
            />
          ))}
      </motion.div>

      {/* Main Split Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left: Audience-Aware Copy & Dual CTAs */}
        <div className="lg:col-span-7">
          {/* Mobile Audience Switch + Subtle Language Switcher */}
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Audience mode switcher"
              className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 sm:hidden"
            >
              <button
                type="button"
                onClick={() => onAudienceChange('b2c')}
                aria-pressed={!isB2B}
                className={`min-h-[38px] rounded-md px-3.5 text-xs font-semibold transition-colors ${
                  !isB2B ? 'bg-[#1E5BFF] text-white' : 'text-slate-300'
                }`}
              >
                {t.nav.forYou}
              </button>
              <button
                type="button"
                onClick={() => onAudienceChange('b2b')}
                aria-pressed={isB2B}
                className={`min-h-[38px] rounded-md px-3.5 text-xs font-semibold transition-colors ${
                  isB2B ? 'bg-[#1E5BFF] text-white' : 'text-slate-300'
                }`}
              >
                {t.nav.forBusiness}
              </button>
            </div>

            <p className="text-xs font-semibold tracking-[0.12em] text-[#93C5FD] uppercase">
              {isB2B ? t.hero.b2bEyebrow : t.hero.b2cEyebrow}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${audience}-${language}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
                {isB2B ? t.hero.b2bHeadline : t.hero.b2cHeadline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {isB2B ? t.hero.b2bSubtext : t.hero.b2cSubtext}
              </p>

              {/* Dual Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {isB2B ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpToQuote()}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#FF6B1A] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(255,107,26,0.38)] transition-transform duration-150 hover:bg-[#e55a0e] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{t.hero.b2bPrimaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={downloadProductCatalogue}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 whitespace-nowrap"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{t.hero.b2bSecondaryCta}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href="#products"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#FF6B1A] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(255,107,26,0.38)] transition-transform duration-150 hover:bg-[#e55a0e] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{t.hero.b2cPrimaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.hero.b2cSecondaryCta}</span>
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Compact Language Switcher (English / Hindi / Punjabi) */}
          <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>View copy in:</span>
            {(
              [
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'pa', label: 'ਪੰਜਾਬੀ' },
              ] as const
            ).map((lang, idx) => (
              <span key={lang.code} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <button
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`font-semibold transition-colors ${
                    language === lang.code
                      ? 'text-white underline decoration-[#1E5BFF] decoration-2 underline-offset-4'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang.label}
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Right: Metallic Hammer Showcase Stage */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#15223B]/90 to-[#0D1628]/95 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{activeTool.sku}</span>
              <span>{activeTool.origin}</span>
            </div>

            <div className="relative my-4 flex h-64 items-center justify-center sm:h-72">
              <div
                aria-hidden="true"
                className="absolute h-48 w-48 rounded-full bg-[#1E5BFF]/20 blur-3xl"
              />
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTool.id}
                  src={activeTool.images[0]}
                  alt={`${activeTool.name} — ${activeTool.colour}`}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.92, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95, rotate: 4 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 max-h-60 w-auto max-w-[90%] object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.65)]"
                />
              </AnimatePresence>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">{activeTool.name}</h2>
                  <p className="mt-1 text-xs text-slate-300">
                    {activeTool.weightLabel} · {activeTool.lengthLabel} · {activeTool.handleType}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickView(activeTool)}
                  className="shrink-0 whitespace-nowrap rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#1E5BFF] hover:bg-[#1E5BFF]/20"
                >
                  Inspect Specs
                </button>
              </div>

              {/* Flagship Tool Selector Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {HERO_SPOTLIGHT_PRODUCTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={idx === activeIndex}
                    className={`min-h-[38px] truncate rounded-md border px-2.5 text-xs font-semibold transition-colors ${
                      idx === activeIndex
                        ? 'border-[#1E5BFF] bg-[#1E5BFF] text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.categoryLabel.replace(' Hammer', '')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Hero Trust Strip + Scroll Indicator */}
      <div className="relative z-10 border-t border-white/10 bg-[#070C17]/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 py-4 pl-4 pr-4 sm:flex-row sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-44">
          <div className="grid w-full grid-cols-2 gap-x-6 gap-y-2 text-xs font-medium text-slate-200 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-6">
            {t.trustStrip.map((item, idx) => (
              <div key={item} className="flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                    /
                  </span>
                )}
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href="#categories"
            className="hidden items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white md:inline-flex"
            aria-label="Scroll to product categories"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
