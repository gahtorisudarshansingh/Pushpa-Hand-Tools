import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Search, ShoppingCart, Sun, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { TRANSLATIONS, type AudienceMode, type LanguageCode } from '../data/translations';

interface NavbarProps {
  audience: AudienceMode;
  onAudienceChange: (mode: AudienceMode) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  cartCount: number;
  compareCount: number;
  onJumpToQuote: () => void;
}

export function Navbar({
  audience,
  onAudienceChange,
  language,
  onLanguageChange,
  isDark,
  onToggleTheme,
  onOpenSearch,
  onOpenCart,
  cartCount,
  compareCount,
  onJumpToQuote,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#products', label: t.nav.products },
    { href: '#compare', label: compareCount > 0 ? `Compare (${compareCount})` : 'Compare' },
    { href: '#b2b', label: t.nav.b2b },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#0B1220]/94 backdrop-blur-xl border-b border-white/10 shadow-[0_6px_24px_rgba(6,10,20,0.35)]'
            : 'bg-[#0B1220]/65 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Lockup */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:outline-[#1E5BFF]"
            aria-label="Pushpa Hand Tools — Home"
          >
            <img
              src={SITE_CONFIG.crestUrl}
              alt="Pushpa Crest"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span className="font-display text-base font-extrabold tracking-[0.06em] text-white sm:text-lg">
              PUSHPA
            </span>
          </a>

          {/* Zone 2: Clean single-line desktop nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-200 transition-colors hover:text-white underline-offset-8 hover:underline decoration-[#1E5BFF] decoration-2"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Audience Toggle + Search + Cart + Theme + Primary CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label="Select audience mode"
              className="hidden items-center rounded-lg border border-white/15 bg-white/5 p-0.5 sm:flex"
            >
              <button
                type="button"
                onClick={() => onAudienceChange('b2c')}
                aria-pressed={audience === 'b2c'}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  audience === 'b2c'
                    ? 'bg-[#1E5BFF] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.nav.forYou}
              </button>
              <button
                type="button"
                onClick={() => onAudienceChange('b2b')}
                aria-pressed={audience === 'b2b'}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  audience === 'b2b'
                    ? 'bg-[#1E5BFF] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.nav.forBusiness}
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search tools catalogue"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart (${cartCount} items)`}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  data-testid="cart-badge"
                  className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FF6B1A] px-1 text-[10px] font-bold text-white tabular-nums"
                >
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 hover:text-white xl:flex"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onJumpToQuote}
              className="hidden min-h-[40px] shrink-0 whitespace-nowrap rounded-lg bg-[#FF6B1A] px-3.5 py-2 text-xs font-bold text-white shadow-[0_6px_18px_rgba(255,107,26,0.35)] transition-transform duration-150 hover:bg-[#e55a0e] active:scale-[0.98] md:inline-flex md:items-center"
            >
              {t.nav.getQuote}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 flex w-[85vw] max-w-sm flex-col bg-[#0B1220] text-white shadow-2xl border-l border-white/10"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={SITE_CONFIG.crestUrl}
                    alt="Pushpa Crest"
                    className="h-7 w-7 object-contain"
                  />
                  <span className="font-display text-base font-extrabold tracking-wider">
                    PUSHPA
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                <div className="mb-5">
                  <div className="mb-2 text-xs font-medium text-slate-400">Shopping Mode</div>
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-white/5 p-1">
                    <button
                      type="button"
                      onClick={() => onAudienceChange('b2c')}
                      className={`min-h-[44px] rounded-md text-sm font-semibold transition-colors ${
                        audience === 'b2c' ? 'bg-[#1E5BFF] text-white' : 'text-slate-300'
                      }`}
                    >
                      {t.nav.forYou}
                    </button>
                    <button
                      type="button"
                      onClick={() => onAudienceChange('b2b')}
                      className={`min-h-[44px] rounded-md text-sm font-semibold transition-colors ${
                        audience === 'b2b' ? 'bg-[#1E5BFF] text-white' : 'text-slate-300'
                      }`}
                    >
                      {t.nav.forBusiness}
                    </button>
                  </div>
                </div>

                <nav className="flex flex-col divide-y divide-white/10">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[48px] items-center justify-between text-base font-semibold text-slate-100 hover:text-[#60A5FA]"
                    >
                      <span>{link.label}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="mb-2 text-xs font-medium text-slate-400">Language</div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { code: 'en', label: 'English' },
                          { code: 'hi', label: 'हिन्दी' },
                          { code: 'pa', label: 'ਪੰਜਾਬੀ' },
                        ] as const
                      ).map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => onLanguageChange(lang.code)}
                          className={`min-h-[40px] rounded-md border text-xs font-semibold transition-colors ${
                            language === lang.code
                              ? 'border-[#1E5BFF] bg-[#1E5BFF]/20 text-white'
                              : 'border-white/10 text-slate-300 hover:bg-white/5'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="flex min-h-[44px] w-full items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 text-sm font-medium text-slate-200"
                  >
                    <span>Appearance</span>
                    <span className="flex items-center gap-2 text-xs text-slate-400">
                      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                      {isDark ? 'Dark' : 'Light'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="border-t border-white/10 p-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onJumpToQuote();
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#FF6B1A] text-sm font-bold text-white hover:bg-[#e55a0e]"
                >
                  {t.nav.getQuote}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
