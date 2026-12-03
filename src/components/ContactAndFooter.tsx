import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, type ProductCategoryId } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  buildWhatsAppLink,
  validateContactForm,
  validateEmail,
  type ContactFormData,
  type FormErrors,
} from '../utils/catalogLogic';

interface ContactAndFooterProps {
  onSelectCategory: (cat: ProductCategoryId) => void;
  onJumpToQuote: () => void;
}

const EMPTY_CONTACT: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: 'Product Enquiry',
  message: '',
};

export function ContactAndFooter({ onSelectCategory, onJumpToQuote }: ContactAndFooterProps) {
  const [contactForm, setContactForm] = useState<ContactFormData>(EMPTY_CONTACT);
  const [contactErrors, setContactErrors] = useState<FormErrors<ContactFormData>>({});
  const [contactSent, setContactSent] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<'idle' | 'error' | 'done'>('idle');

  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const waGeneral = buildWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    'Hello Pushpa Hand Tools, I would like to speak with your Jalandhar sales team.',
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContactForm(contactForm);
    setContactErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setContactSent(true);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      setNewsletterState('error');
      return;
    }
    setNewsletterState('done');
    setNewsletterEmail('');
  };

  return (
    <>
      {/* Final High-Contrast CTA Banner */}
      <section className="bg-gradient-to-r from-[#0B1220] via-[#122042] to-[#0B1220] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
              Direct Jalandhar Manufacturing · Since {SITE_CONFIG.foundingYear}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to build with Pushpa?
            </h2>
            <p className="mt-2.5 text-base text-slate-300">
              Order single workshop tools with instant UPI/Online checkout, or request a GST wholesale rate card for your dealership or project site.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.phoneHref}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Sales</span>
            </a>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#16A34A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#15803D] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
            <button
              type="button"
              onClick={onJumpToQuote}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#FF6B1A] px-6 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,107,26,0.38)] transition-colors hover:bg-[#e55a0e] whitespace-nowrap"
            >
              Get Bulk Quote
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0D1526] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
              Contact & Factory Unit
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
              Connect with our Jalandhar manufacturing unit
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Direct Contact Info + Jalandhar Map */}
            <div className="space-y-6 lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-[#111A2E]">
                  <Phone className="h-5 w-5 text-[#1E5BFF]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-sm font-bold text-[#0B1220] dark:text-white">
                    Phone & WhatsApp
                  </h3>
                  <a
                    href={`tel:${SITE_CONFIG.phoneHref}`}
                    className="mt-1 block text-sm font-semibold text-[#1E5BFF] hover:underline"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Sales Desk · Rajesh & Chirag Dhawan
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-[#111A2E]">
                  <Mail className="h-5 w-5 text-[#1E5BFF]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-sm font-bold text-[#0B1220] dark:text-white">
                    Email & Trade IDs
                  </h3>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-1 block text-sm font-semibold text-[#1E5BFF] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    GSTIN: {SITE_CONFIG.gstin} · IEC: {SITE_CONFIG.iecCode}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-[#111A2E]">
                  <MapPin className="h-5 w-5 text-[#1E5BFF]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-sm font-bold text-[#0B1220] dark:text-white">
                    Factory Address
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-[#111A2E]">
                  <Clock className="h-5 w-5 text-[#1E5BFF]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-sm font-bold text-[#0B1220] dark:text-white">
                    Business Hours
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {SITE_CONFIG.businessHours}
                  </p>
                </div>
              </div>

              {/* Embedded Map of Jalandhar, Punjab */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#EEF2F7] dark:border-slate-800 dark:bg-[#111A2E]">
                <iframe
                  title="Pushpa Hand Tools Location — Basti Danishmandan, Jalandhar, Punjab"
                  src={SITE_CONFIG.address.mapEmbedUrl}
                  loading="lazy"
                  className="h-60 w-full border-0"
                />
                <div className="flex items-center justify-between px-4 py-3 text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    Raja Garden Colony, Basti Danishmandan, Jalandhar 144002
                  </span>
                  <a
                    href={SITE_CONFIG.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#1E5BFF] hover:underline whitespace-nowrap"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: General Contact Form */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111A2E] lg:col-span-6">
              <h3 className="font-display text-xl font-extrabold text-[#0B1220] dark:text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Questions about product specs, sample kits, dealership territories, or export shipments? Write to us directly.
              </p>

              {contactSent ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/75 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <h4 className="mt-3 font-display text-lg font-bold text-[#0B1220] dark:text-white">
                    Message Received
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Thank you, {contactForm.name}. Our Jalandhar team will reply within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSent(false);
                      setContactForm(EMPTY_CONTACT);
                    }}
                    className="mt-4 min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-[#0B1220] dark:border-slate-700 dark:bg-[#0B1220] dark:text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cnt-name" className="mb-1 block text-xs font-semibold">
                        Full Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Your name"
                        className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                      />
                      {contactErrors.name && (
                        <p className="mt-1 text-xs text-red-600">{contactErrors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="cnt-email" className="mb-1 block text-xs font-semibold">
                        Email Address *
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="you@company.in"
                        className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                      />
                      {contactErrors.email && (
                        <p className="mt-1 text-xs text-red-600">{contactErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cnt-phone" className="mb-1 block text-xs font-semibold">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                      />
                      {contactErrors.phone && (
                        <p className="mt-1 text-xs text-red-600">{contactErrors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="cnt-subject" className="mb-1 block text-xs font-semibold">
                        Enquiry Topic
                      </label>
                      <select
                        id="cnt-subject"
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, subject: e.target.value })
                        }
                        className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                      >
                        <option>Product Enquiry</option>
                        <option>Dealer / Distributor Enrolment</option>
                        <option>OEM & Private Labelling</option>
                        <option>Export Order (Nepal / Uganda / Global)</option>
                        <option>Sample Kit Request</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cnt-msg" className="mb-1 block text-xs font-semibold">
                      Message *
                    </label>
                    <textarea
                      id="cnt-msg"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Tell us about the tools, weights, or trade requirements you need..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                    {contactErrors.message && (
                      <p className="mt-1 text-xs text-red-600">{contactErrors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="min-h-[48px] w-full rounded-lg bg-[#1E5BFF] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1545cc]"
                  >
                    Send Message to Sales Desk
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Big Organized Industrial Footer */}
      <footer className="border-t border-white/10 bg-[#070C17] pb-24 pt-16 text-slate-300 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Column 1: Brand & Trade Presence */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <img
                  src={SITE_CONFIG.crestUrl}
                  alt="Pushpa Crest"
                  width={38}
                  height={38}
                  className="h-9 w-9 object-contain"
                />
                <div>
                  <div className="font-display text-lg font-extrabold tracking-wider text-white">
                    PUSHPA HAND TOOLS
                  </div>
                  <div className="text-xs text-slate-400">
                    {SITE_CONFIG.taglinePrimary}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Manufacturer & wholesale supplier of drop-forged Cross Pein, Ball Peen, Sledge, Machinist & Claw hammers plus industrial hand tools from Jalandhar, Punjab since {SITE_CONFIG.foundingYear}.
              </p>

              <div className="mt-4 space-y-1 text-xs text-slate-400">
                <div>GSTIN: {SITE_CONFIG.gstin} · IEC: {SITE_CONFIG.iecCode}</div>
                <div>UPI: {SITE_CONFIG.paymentConfig.upiVpa}</div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="text-slate-400">Also available on:</span>
                <a
                  href={SITE_CONFIG.tradePlatforms.ltSufin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#60A5FA] hover:underline"
                >
                  L&amp;T-SuFin
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href={SITE_CONFIG.tradePlatforms.tradeIndia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#60A5FA] hover:underline"
                >
                  TradeIndia
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href={SITE_CONFIG.tradePlatforms.indiaMart}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#60A5FA] hover:underline"
                >
                  IndiaMART
                </a>
              </div>

              {/* PWA Install App Button */}
              {!isInstalled && (isInstallable || isIOS) && (
                <div className="mt-5">
                  {isInstallable ? (
                    <button
                      type="button"
                      onClick={install}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white hover:bg-white/15"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Install Pushpa Catalogue App</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowIosGuide(true)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white hover:bg-white/15"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Install on iPhone / iPad</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: '#home', label: 'Home' },
                  { href: '#products', label: 'Catalogue' },
                  { href: '#compare', label: 'Compare Tools' },
                  { href: '#why-pushpa', label: 'Why Pushpa' },
                  { href: '#heritage', label: 'Jalandhar Forge' },
                  { href: '#b2b', label: 'B2B & Dealers' },
                  { href: '#reviews', label: 'Reviews' },
                  { href: '#faq', label: 'FAQ' },
                ].map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-slate-400 transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Product Lines */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white">Product Categories</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat.id)}
                      className="text-left text-slate-400 transition-colors hover:text-white"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Newsletter & Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white">
                Dealer Price Lists & Updates
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Receive quarterly wholesale rate updates and new forged tool launches from Jalandhar.
              </p>

              <form onSubmit={handleNewsletter} noValidate className="mt-4 space-y-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email for dealer updates
                </label>
                <div className="flex gap-2">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      setNewsletterState('idle');
                    }}
                    placeholder="Work or personal email"
                    className="min-h-[42px] w-full rounded-lg border border-white/15 bg-white/5 px-3 text-xs text-white placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="min-h-[42px] shrink-0 rounded-lg bg-[#1E5BFF] px-4 text-xs font-bold text-white hover:bg-[#1545cc]"
                  >
                    Join
                  </button>
                </div>
                {newsletterState === 'error' && (
                  <p className="text-xs text-red-400">Please enter a valid email address.</p>
                )}
                {newsletterState === 'done' && (
                  <p className="text-xs text-emerald-400">
                    Subscribed! You’ll receive our next Jalandhar trade catalogue update.
                  </p>
                )}
              </form>

              <div className="mt-6 space-y-1.5 text-xs text-slate-400">
                <div className="font-semibold text-white">{SITE_CONFIG.address.line1}</div>
                <div>{SITE_CONFIG.address.line2}</div>
                <div>
                  Tel:{' '}
                  <a href={`tel:${SITE_CONFIG.phoneHref}`} className="text-slate-200 hover:underline">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}, Jalandhar, Punjab. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white"
              >
                Terms &amp; Trade Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Trade Conditions'}
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-[#0B1220] shadow-2xl dark:border-slate-700 dark:bg-[#111A2E] dark:text-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Trade Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Pushpa Hand Tools collects enquiry, RFQ, GSTIN, and checkout details strictly to issue trade quotations, GST tax invoices, and dispatch updates.
                  </p>
                  <p>
                    We never sell customer contact numbers or business details to third-party brokers. For updates or removal requests, write to {SITE_CONFIG.email}.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Indicative retail and bulk prices listed online are subject to final confirmation based on steel rates, weight specification, order quantity, 18% GST, and transport freight.
                  </p>
                  <p>
                    All B2B sales are billed under registered GSTIN {SITE_CONFIG.gstin} subject to Jalandhar, Punjab jurisdiction. Confirm beneficiary account details before initiating NEFT/RTGS transfers.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* iOS PWA Install Guide Modal */}
      {showIosGuide && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Install Pushpa Tools on iOS"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-[#0B1220] shadow-2xl dark:bg-[#111A2E] dark:text-white">
            <h3 className="font-display text-lg font-bold">Install on iPhone / iPad</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              1. Tap the <strong>Share</strong> icon in Safari.
              <br />
              2. Scroll down and tap <strong>Add to Home Screen</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowIosGuide(false)}
              className="mt-4 min-h-[44px] w-full rounded-lg bg-[#1E5BFF] text-sm font-bold text-white"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
