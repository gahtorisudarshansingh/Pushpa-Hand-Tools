import { FileSpreadsheet, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppLink } from '../utils/catalogLogic';

interface MobileStickyBarProps {
  onJumpToQuote: () => void;
}

export function MobileStickyBar({ onJumpToQuote }: MobileStickyBarProps) {
  const waHref = buildWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    'Hello Pushpa Hand Tools, I would like to enquire about your hand tools and pricing.',
  );

  return (
    <>
      {/* Slim Mobile Sticky Bottom Action Bar (<= 54px height, thumb-friendly 44px+ targets) */}
      <nav
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 grid h-[54px] grid-cols-3 border-t border-white/15 bg-[#0B1220]/96 text-white backdrop-blur-lg md:hidden"
      >
        <a
          href={`tel:${SITE_CONFIG.phoneHref}`}
          className="flex min-h-[44px] items-center justify-center gap-1.5 border-r border-white/10 text-xs font-semibold text-slate-100 active:bg-white/10"
        >
          <Phone className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 border-r border-white/10 text-xs font-semibold text-slate-100 active:bg-white/10"
        >
          <MessageCircle className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onJumpToQuote}
          className="flex min-h-[44px] items-center justify-center gap-1.5 bg-[#FF6B1A] text-xs font-bold text-white active:bg-[#e55a0e]"
        >
          <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
          <span>Get Quote</span>
        </button>
      </nav>

      {/* Floating WhatsApp Button (Desktop & Tablet only — prevents colliding with mobile sticky bar) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pushpa Hand Tools on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-13 items-center gap-2 rounded-full bg-[#16A34A] px-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(22,163,74,0.4)] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#15803D] md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
