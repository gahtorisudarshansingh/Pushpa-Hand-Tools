import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  MessageCircle,
  ShoppingCart,
} from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { HERO_MEDIA, SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS, type AudienceMode, type LanguageCode } from '../data/translations';
import { formatInr, type CartItemMode } from '../utils/cartLogic';
import { buildWhatsAppLink } from '../utils/catalogLogic';
import { downloadProductCatalogue } from '../utils/catalogueDownload';

interface HeroSectionProps {
  audience: AudienceMode;
  onAudienceChange: (mode: AudienceMode) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, mode: CartItemMode) => void;
  onJumpToQuote: (productName?: string) => void;
}

const HERO_SPOTLIGHT_PRODUCTS: Product[] = [
  PRODUCTS.find((p) => p.id === 'wooden-handle-cross-pein-hammer'),
  PRODUCTS.find((p) => p.id === 'ball-pein-hammer-with-wooden-handle'),
  PRODUCTS.find((p) => p.id === 'sledge-hammer-with-wooden-handle'),
].filter((p): p is Product => Boolean(p));

const SHORT_SPOTLIGHT_LABELS: Record<string, string> = {
  'wooden-handle-cross-pein-hammer': 'Cross Pein',
  'ball-pein-hammer-with-wooden-handle': 'Ball Peen',
  'sledge-hammer-with-wooden-handle': 'Sledge',
};

const AUTO_CYCLE_MS = 6000;

const SPARKS = [
  { left: '12%', bottom: '18%', x: '26px', y: '-115px', dur: '3.1s', delay: '0.1s' },
  { left: '26%', bottom: '12%', x: '-18px', y: '-130px', dur: '3.5s', delay: '0.9s' },
  { left: '44%', bottom: '18%', x: '34px', y: '-98px', dur: '2.7s', delay: '1.5s' },
  { left: '64%', bottom: '14%', x: '-22px', y: '-124px', dur: '3.2s', delay: '0.5s' },
  { left: '82%', bottom: '20%', x: '18px', y: '-108px', dur: '2.9s', delay: '1.8s' },
];

export function HeroSection({
  audience,
  onAudienceChange,
  language,
  onLanguageChange,
  onQuickView,
  onAddToCart,
  onJumpToQuote,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeAngle, setActiveAngle] = useState(0);
  const [stageHovered, setStageHovered] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 750], [0, prefersReduced ? 0 : 85]);

  // GPU pointer-tracked spotlight & subtle 3D stage tilt
  const rawMouseX = useMotionValue(50);
  const rawMouseY = useMotionValue(42);
  const smoothX = useSpring(rawMouseX, { stiffness: 140, damping: 24 });
  const smoothY = useSpring(rawMouseY, { stiffness: 140, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(30, 91, 255, 0.22), transparent 62%)`;

  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const rotateX = useSpring(tiltXRaw, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(tiltYRaw, { stiffness: 180, damping: 22 });

  const t = TRANSLATIONS[language];
  const isB2B = audience === 'b2b';

  const activeTool = HERO_SPOTLIGHT_PRODUCTS[activeIndex] ?? PRODUCTS[0];
  const stageAngles = activeTool.images.slice(0, 4);

  useEffect(() => {
    setActiveAngle(0);
  }, [activeTool.id]);

  useEffect(() => {
    if (prefersReduced || stageHovered || HERO_SPOTLIGHT_PRODUCTS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SPOTLIGHT_PRODUCTS.length);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced, stageHovered]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    rawMouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    rawMouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltXRaw.set(py * -7);
    tiltYRaw.set(px * 9);
  };

  const handleStagePointerLeave = () => {
    setStageHovered(false);
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  const stepTool = (delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + HERO_SPOTLIGHT_PRODUCTS.length) % HERO_SPOTLIGHT_PRODUCTS.length,
    );
  };

  const waHref = buildWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    `Hello Pushpa Hand Tools, I am interested in ${activeTool.name} (${activeTool.sku}). Please share availability and pricing.`,
  );

  // Split headline gracefully so second sentence receives brushed metallic sheen
  const rawHeadline = isB2B ? t.hero.b2bHeadline : t.hero.b2cHeadline;
  const headlineParts = rawHeadline.split(/(?<=\.|।)\s+/);
  const headlineFirst = headlineParts[0] ?? rawHeadline;
  const headlineSecond = headlineParts.slice(1).join(' ');

  return (
    <section
      id="home"
      onPointerMove={handleHeroPointerMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#060B16] pt-16 text-white"
    >
      {/* Layered Cinematic Forge Video + Engineering Drafting Grid + Pointer Specular */}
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
          className="h-full w-full object-cover opacity-30 saturate-[0.85]"
        >
          <source src={HERO_MEDIA.videoWebm} type="video/webm" />
          <source src={HERO_MEDIA.videoMp4} type="video/mp4" />
        </video>

        {/* Deep obsidian gradient scrim for guaranteed WCAG AA contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060B16]/92 via-[#070E1E]/78 to-[#060B16]" />

        {/* Architectural drafting grid softly masked toward center-right */}
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.28) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 75% 65% at 62% 44%, black 25%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 65% at 62% 44%, black 25%, transparent 100%)',
          }}
        />

        {/* Ambient cobalt + warm forge horizon light */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 76% 36%, rgba(30, 91, 255, 0.34), transparent 50%), radial-gradient(circle at 18% 82%, rgba(255, 107, 26, 0.2), transparent 45%)',
          }}
        />

        {/* Subtle interactive pointer spotlight on desktop */}
        {!prefersReduced && (
          <motion.div
            className="hidden lg:block absolute inset-0"
            style={{ background: spotlightBg }}
          />
        )}

        {/* Anvil ember particles */}
        {!prefersReduced &&
          SPARKS.map((s, idx) => (
            <span
              key={idx}
              className="spark-dot hidden sm:block absolute h-1 w-1 rounded-full bg-[#FFB454] shadow-[0_0_8px_#FF6B1A]"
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

      {/* Main Asymmetric Split Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-14">
        {/* Left Column: Editorial Command Typography, Dual CTAs & Proof Numbers */}
        <div className="lg:col-span-6">
          {/* Mobile Audience Switcher + Clean Unboxed Heritage Kicker */}
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Audience mode switcher"
              className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 sm:hidden"
            >
              <button
                type="button"
                onClick={() => onAudienceChange('b2c')}
                aria-pressed={!isB2B}
                className={`min-h-[38px] rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  !isB2B ? 'bg-[#1E5BFF] text-white' : 'text-slate-300'
                }`}
              >
                {t.nav.forYou}
              </button>
              <button
                type="button"
                onClick={() => onAudienceChange('b2b')}
                aria-pressed={isB2B}
                className={`min-h-[38px] rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isB2B ? 'bg-[#1E5BFF] text-white' : 'text-slate-300'
                }`}
              >
                {t.nav.forBusiness}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.06em] text-[#93C5FD]">
              <span>{isB2B ? t.hero.b2bEyebrow : t.hero.b2cEyebrow}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-slate-300 tabular-nums">75 Official SKUs</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${audience}-${language}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.85rem]">
                <span className="block">{headlineFirst}</span>
                {headlineSecond && (
                  <span className="mt-1 block bg-gradient-to-r from-white via-[#CFE0FF] to-[#7CA7FF] bg-clip-text text-transparent">
                    {headlineSecond}
                  </span>
                )}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/95 sm:text-[1.0625rem]">
                {isB2B ? t.hero.b2bSubtext : t.hero.b2cSubtext}
              </p>

              {/* Focused Primary & Secondary Action Pair */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {isB2B ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpToQuote()}
                      className="inline-flex min-h-[50px] items-center gap-2.5 rounded-lg bg-[#FF6B1A] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_32px_rgba(255,107,26,0.36)] transition-all duration-150 hover:bg-[#e55a0e] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{t.hero.b2bPrimaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={downloadProductCatalogue}
                      className="inline-flex min-h-[50px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white/40 hover:bg-white/10 whitespace-nowrap"
                    >
                      <Download className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                      <span>75-SKU Spec Guide</span>
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href="#products"
                      className="inline-flex min-h-[50px] items-center gap-2.5 rounded-lg bg-[#FF6B1A] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_32px_rgba(255,107,26,0.36)] transition-all duration-150 hover:bg-[#e55a0e] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{t.hero.b2cPrimaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white/40 hover:bg-white/10 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                      <span>{t.hero.b2cSecondaryCta}</span>
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Architectural Engineering Metrics Row (Clean Hairline Dividers, Tabular Figures) */}
          <dl className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-white/12 pt-6 sm:gap-4">
            <div>
              <dt className="text-[11px] font-medium whitespace-nowrap text-slate-400">
                Factory Range
              </dt>
              <dd className="mt-1 font-stat text-xl font-bold tracking-wide whitespace-nowrap text-white tabular-nums sm:text-3xl">
                75 SKUs
              </dd>
            </div>
            <div className="border-l border-white/12 pl-3 sm:pl-4">
              <dt className="text-[11px] font-medium whitespace-nowrap text-slate-400">
                Forged Face
              </dt>
              <dd className="mt-1 font-stat text-xl font-bold tracking-wide whitespace-nowrap text-white tabular-nums sm:text-3xl">
                50–56 HRC
              </dd>
            </div>
            <div className="border-l border-white/12 pl-3 sm:pl-4">
              <dt className="text-[11px] font-medium whitespace-nowrap text-slate-400">
                Jalandhar Forge
              </dt>
              <dd className="mt-1 font-stat text-xl font-bold tracking-wide whitespace-nowrap text-white tabular-nums sm:text-3xl">
                Est. 1990
              </dd>
            </div>
          </dl>

          {/* Compact Multi-Language Copy Selector (EN / HI / PA) */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>Language:</span>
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

        {/* Right Column: Interactive 3D-Tilt Precision Inspection Stage */}
        <div className="lg:col-span-6" style={{ perspective: '1100px' }}>
          <motion.div
            ref={stageRef}
            onPointerEnter={() => setStageHovered(true)}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            style={prefersReduced ? undefined : { rotateX, rotateY }}
            className="relative overflow-hidden rounded-2xl border border-white/14 bg-gradient-to-b from-[#111E38]/95 via-[#0B1529]/95 to-[#081020]/98 p-5 shadow-[0_32px_80px_rgba(0,0,0,0.62)] backdrop-blur-md sm:p-6"
          >
            {/* Top Engineering Header Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5 text-xs">
              <div className="flex items-center gap-2 text-slate-300 tabular-nums">
                <span className="font-bold text-[#93C5FD]">{activeTool.sku}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>{activeTool.origin}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepTool(-1)}
                  aria-label="Previous flagship tool"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepTool(1)}
                  aria-label="Next flagship tool"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Central Precision Studio Stage with Subtle Corner Reticles */}
            <div className="relative my-4 flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#0A1324]/90 px-6 sm:h-76">
              {/* Architectural Corner Calibration Marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-white/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-white/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-white/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-white/25"
              />

              {/* Controlled Cobalt Studio Rim Light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#1E5BFF]/22 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 h-7 w-44 rounded-full bg-black/55 blur-xl"
              />

              <AnimatePresence mode="wait">
                <motion.img
                  key={`${activeTool.id}-${activeAngle}`}
                  src={stageAngles[activeAngle] ?? activeTool.images[0]}
                  alt={`${activeTool.name} — angle ${activeAngle + 1}`}
                  referrerPolicy="no-referrer"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.93, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 max-h-56 w-auto max-w-[88%] object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.7)] sm:max-h-64"
                />
              </AnimatePresence>

              {/* Multi-Angle Studio Thumbnail Switcher */}
              {stageAngles.length > 1 && (
                <div
                  role="group"
                  aria-label="Inspect product angles"
                  className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-lg border border-white/12 bg-[#060B16]/85 p-1 backdrop-blur-md"
                >
                  {stageAngles.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setActiveAngle(idx)}
                      aria-label={`View angle ${idx + 1} of ${activeTool.name}`}
                      aria-pressed={activeAngle === idx}
                      className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-md border bg-white/95 p-0.5 transition-all ${
                        activeAngle === idx
                          ? 'border-[#1E5BFF] ring-2 ring-[#1E5BFF]/50 scale-105'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="max-h-full max-w-full object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Active Tool Title + Audience-Reactive Pricing & Quick Actions */}
            <div className="space-y-3">
              <div>
                <h2 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                  {activeTool.name}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  {activeTool.material} · {activeTool.colour}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onQuickView(activeTool)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/18 bg-white/[0.04] px-3.5 text-xs font-semibold text-white transition-colors hover:border-[#1E5BFF] hover:bg-[#1E5BFF]/20 whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full Specs</span>
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(activeTool, isB2B ? 'b2b' : 'b2c')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1E5BFF] px-4 text-xs font-bold text-white transition-colors hover:bg-[#1545cc] whitespace-nowrap"
                >
                  <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isB2B ? `Add B2B (${activeTool.b2bMoq})` : 'Add to Cart'}</span>
                </button>
              </div>
            </div>

            {/* Live Technical Spec Strip (3 Hairline Columns) */}
            <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-white/10 py-3 text-xs tabular-nums">
              <div>
                <dt className="text-[11px] text-slate-400">Weight</dt>
                <dd className="mt-0.5 truncate font-semibold text-white">
                  {activeTool.weightLabel}
                </dd>
              </div>
              <div className="border-l border-white/10 pl-3">
                <dt className="text-[11px] text-slate-400">Length / Handle</dt>
                <dd className="mt-0.5 truncate font-semibold text-white">
                  {activeTool.lengthLabel}
                </dd>
              </div>
              <div className="border-l border-white/10 pl-3">
                <dt className="text-[11px] text-slate-400">
                  {isB2B ? `Wholesale (MOQ ${activeTool.b2bMoq})` : 'Retail Estimate'}
                </dt>
                <dd className="mt-0.5 truncate font-bold text-[#93C5FD]">
                  {isB2B
                    ? `${formatInr(activeTool.wholesalePriceInr)} / pc`
                    : `${formatInr(activeTool.retailPriceInr)}`}
                </dd>
              </div>
            </dl>

            {/* Flagship Selector Tabs with Animated Auto-Advance Rail */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {HERO_SPOTLIGHT_PRODUCTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const shortLabel = SHORT_SPOTLIGHT_LABELS[item.id] ?? item.name;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`relative overflow-hidden rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-[#1E5BFF]/70 bg-[#1E5BFF]/18 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[10px] font-semibold text-slate-400 tabular-nums">
                      <span>{item.sku}</span>
                      <span>{item.images.length} photos</span>
                    </div>
                    <div className="mt-0.5 truncate text-xs font-bold">{shortLabel}</div>

                    {/* GPU Compositor Progress Bar for Active Slide */}
                    {isActive && (
                      <motion.span
                        key={`${activeTool.id}-${stageHovered ? 'paused' : 'running'}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: stageHovered || prefersReduced ? 1 : 1 }}
                        transition={
                          stageHovered || prefersReduced
                            ? { duration: 0.2 }
                            : { duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }
                        }
                        style={{ transformOrigin: 'left center' }}
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-[#FF6B1A]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Architectural Proof Bar + Scroll Indicator */}
      <div className="relative z-10 border-t border-white/10 bg-[#040812]/85 backdrop-blur-md">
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
            className="hidden items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white md:inline-flex whitespace-nowrap"
            aria-label="Explore all 8 tool categories"
          >
            <span>Explore 8 Categories</span>
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
