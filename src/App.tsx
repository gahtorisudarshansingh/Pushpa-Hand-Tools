import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { B2BSection } from './components/B2BSection';
import { B2CBuyingGuide } from './components/B2CBuyingGuide';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { CategoryGrid } from './components/CategoryGrid';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CraftedHeritage } from './components/CraftedHeritage';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductComparison } from './components/ProductComparison';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { ReviewsSection } from './components/ReviewsSection';
import { SearchModal } from './components/SearchModal';
import { TrustMarquee } from './components/TrustMarquee';
import { WhyPushpa } from './components/WhyPushpa';
import {
  PRODUCTS,
  type HandleType,
  type Product,
  type ProductCategoryId,
  type WeightBucket,
} from './data/products';
import type { AudienceMode, LanguageCode } from './data/translations';
import {
  addItemToCart,
  computeCartSummary,
  switchCartItemMode,
  toggleCompareProduct,
  updateCartItemQuantity,
  type CartItem,
  type CartItemMode,
} from './utils/cartLogic';

export default function App() {
  const [audience, setAudience] = useState<AudienceMode>('b2c');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isDark, setIsDark] = useState(false);

  // Catalog filter states
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>('all');
  const [selectedWeight, setSelectedWeight] = useState<WeightBucket | 'all'>('all');
  const [selectedHandle, setSelectedHandle] = useState<HandleType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // Product Comparison (pre-loaded with Pushpa's 3 flagship hammers so the comparative table is immediately actionable)
  const [compareIds, setCompareIds] = useState<string[]>([
    'wooden-handle-cross-pein-hammer',
    'ball-pein-hammer-with-wooden-handle',
    'sledge-hammer-with-wooden-handle',
  ]);

  // Dual B2C & B2B Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [prefilledRfqProduct, setPrefilledRfqProduct] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const cartSummary = useMemo(() => computeCartSummary(cart, PRODUCTS), [cart]);

  const showToast = (msg: string) => setToastMsg(msg);

  const handleSelectCategory = (categoryId: ProductCategoryId) => {
    setSelectedCategory(categoryId);
    setSelectedWeight('all');
    setSelectedHandle('all');
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToQuote = (productName?: string) => {
    if (productName) {
      setPrefilledRfqProduct(productName);
    }
    setAudience('b2b');
    document.getElementById('rfq-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleCompare = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const alreadyIn = compareIds.includes(productId);
    setCompareIds((prev) => toggleCompareProduct(prev, productId));
    if (product) {
      showToast(
        alreadyIn
          ? `Removed ${product.name} from comparison`
          : `Added ${product.name} to tool comparison`,
      );
    }
  };

  const handleAddToCart = (product: Product, mode: CartItemMode) => {
    setCart((prev) => addItemToCart(prev, product, mode));
    setCartOpen(true);
    showToast(
      mode === 'b2b'
        ? `Added B2B lot (${product.b2bMoq} pcs) of ${product.name}`
        : `Added ${product.name} (B2C Retail) to cart`,
    );
  };

  const handleUpdateQty = (product: Product, mode: CartItemMode, nextQty: number) => {
    setCart((prev) => updateCartItemQuantity(prev, product, mode, nextQty));
  };

  const handleSwitchCartMode = (
    product: Product,
    fromMode: CartItemMode,
    toMode: CartItemMode,
  ) => {
    setCart((prev) => switchCartItemMode(prev, product, fromMode, toMode));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F8FB] text-[#0B1220] dark:bg-[#0B1220] dark:text-slate-100">
        <Preloader />

        <Navbar
          audience={audience}
          onAudienceChange={setAudience}
          language={language}
          onLanguageChange={setLanguage}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          cartCount={cartSummary.totalUnits}
          compareCount={compareIds.length}
          onJumpToQuote={() => handleJumpToQuote()}
        />

        <main>
          <HeroSection
            audience={audience}
            onAudienceChange={setAudience}
            language={language}
            onLanguageChange={setLanguage}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onJumpToQuote={handleJumpToQuote}
          />

          <TrustMarquee />

          <CategoryGrid onSelectCategory={handleSelectCategory} />

          <ProductCatalog
            audience={audience}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedWeight={selectedWeight}
            onWeightChange={setSelectedWeight}
            selectedHandle={selectedHandle}
            onHandleChange={setSelectedHandle}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onAddToCart={handleAddToCart}
            onQuickView={setQuickViewProduct}
            onRequestBulkQuote={handleJumpToQuote}
          />

          <ProductComparison
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onClearCompare={() => setCompareIds([])}
            onAddToCart={handleAddToCart}
            onQuickView={setQuickViewProduct}
          />

          <WhyPushpa />

          <CraftedHeritage />

          {/* Order B2B / B2C sections dynamically based on audience toggle without reload */}
          {audience === 'b2b' ? (
            <>
              <B2BSection prefilledProduct={prefilledRfqProduct} />
              <B2CBuyingGuide
                onAddToCart={handleAddToCart}
                onQuickView={setQuickViewProduct}
              />
            </>
          ) : (
            <>
              <B2CBuyingGuide
                onAddToCart={handleAddToCart}
                onQuickView={setQuickViewProduct}
              />
              <B2BSection prefilledProduct={prefilledRfqProduct} />
            </>
          )}

          <IndustriesSection />

          <ReviewsSection />

          <FaqSection />
        </main>

        <ContactAndFooter
          onSelectCategory={handleSelectCategory}
          onJumpToQuote={() => handleJumpToQuote()}
        />

        <MobileStickyBar onJumpToQuote={() => handleJumpToQuote()} />

        {/* Interactive Modals & Slide-Over Cart/Payment Drawer */}
        <ProductQuickViewModal
          product={quickViewProduct}
          isCompared={quickViewProduct ? compareIds.includes(quickViewProduct.id) : false}
          onToggleCompare={handleToggleCompare}
          onAddToCart={handleAddToCart}
          onClose={() => setQuickViewProduct(null)}
          onRequestBulkQuote={handleJumpToQuote}
        />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onQuickView={setQuickViewProduct}
          onAddToCart={handleAddToCart}
        />

        <CartCheckoutDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onSwitchMode={handleSwitchCartMode}
          onClearCart={() => setCart([])}
        />

        {/* Subtle Non-Blocking Feedback Toast */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="fixed bottom-16 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2 rounded-lg border border-white/15 bg-[#0B1220] px-4 py-2.5 text-xs font-semibold text-white shadow-xl md:bottom-6"
            >
              <CheckCircle2 className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              <span className="whitespace-nowrap">{toastMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
