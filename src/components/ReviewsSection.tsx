/* Reviews shown are samples — replace INITIAL_REVIEWS in src/data/reviews.ts with verified customer reviews */
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BadgeCheck, ChevronLeft, ChevronRight, PenLine, Star, X } from 'lucide-react';
import { INITIAL_REVIEWS, type ReviewItem, type ReviewerType } from '../data/reviews';
import { computeReviewStats, filterReviewsByType } from '../utils/catalogLogic';

function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${cls} ${
            star <= Math.round(rating)
              ? 'fill-[#F59E0B] text-[#F59E0B]'
              : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [filter, setFilter] = useState<'all' | ReviewerType>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  // Write-a-review modal form state
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [city, setCity] = useState('');
  const [buyerType, setBuyerType] = useState<ReviewerType>('home');
  const [rating, setRating] = useState(5);
  const [productUsed, setProductUsed] = useState('Pushpa 1 kg Cross Pein Hammer');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');

  const stats = useMemo(() => computeReviewStats(reviews), [reviews]);
  const visibleReviews = useMemo(() => filterReviewsByType(reviews, filter), [reviews, filter]);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = Math.min(380, el.clientWidth * 0.85);
    if (direction === 'next') {
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 16;
      el.scrollTo({
        left: atEnd ? 0 : el.scrollLeft + cardWidth,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    } else {
      el.scrollTo({
        left: Math.max(0, el.scrollLeft - cardWidth),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  };

  useEffect(() => {
    if (prefersReduced || isPaused || modalOpen) return;
    const timer = window.setInterval(() => {
      scrollCarousel('next');
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, modalOpen, filter]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (author.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (comment.trim().length < 12) {
      setFormError('Please share a brief review (at least 12 characters).');
      return;
    }

    const newReview: ReviewItem = {
      id: `rev-user-${Date.now()}`,
      author: author.trim(),
      role: role.trim() || (buyerType === 'business' ? 'Trade Buyer' : 'Workshop Owner'),
      city: city.trim() || 'India',
      type: buyerType,
      rating,
      date: 'Just now',
      verified: true,
      productUsed: productUsed.trim() || 'Pushpa Hand Tools',
      comment: comment.trim(),
      source: buyerType === 'business' ? 'B2B Buyer' : 'Direct Buyer',
    };

    setReviews((prev) => [newReview, ...prev]);
    setFilter('all');
    setModalOpen(false);
    setAuthor('');
    setRole('');
    setCity('');
    setRating(5);
    setComment('');
    setFormError('');
    carouselRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="reviews"
      className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0D1526] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Write a Review Button */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E5BFF] uppercase">
              Trusted Across Workshops & Supply Desks
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white sm:text-4xl">
              What carpenters, contractors & dealers say
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-bold text-[#0B1220] transition-colors hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#111A2E] dark:text-white whitespace-nowrap"
          >
            <PenLine className="h-4 w-4" aria-hidden="true" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Google-Reviews-Style Overall Rating Summary Card */}
        <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#111A2E] lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col items-start gap-2 lg:col-span-4 lg:border-r lg:border-slate-200 lg:pr-6 dark:lg:border-slate-800">
            <div className="flex items-baseline gap-3">
              <span
                data-testid="review-average"
                className="font-stat text-6xl font-bold leading-none text-[#0B1220] tabular-nums dark:text-white"
              >
                {stats.average.toFixed(1)}
              </span>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">/ 5.0</span>
            </div>
            <StarRow rating={stats.average} size="md" />
            <p
              data-testid="review-count"
              className="text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Based on <strong className="text-[#0B1220] dark:text-white">{stats.total}</strong>{' '}
              featured buyer reviews · Home & B2B Trade
            </p>
          </div>

          {/* 5-Star Breakdown Bars */}
          <div className="space-y-2 lg:col-span-5">
            {stats.breakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <span className="w-10 shrink-0 font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                  {row.stars} ★
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-[#F59E0B] transition-all duration-500"
                    style={{ width: `${row.percentage}%` }}
                  />
                </div>
                <span className="w-10 shrink-0 text-right text-slate-500 tabular-nums dark:text-slate-400">
                  {row.percentage}%
                </span>
              </div>
            ))}
          </div>

          {/* Filter Tabs + Carousel Controls */}
          <div className="flex flex-col items-start justify-between gap-4 lg:col-span-3 lg:items-end">
            <div
              role="tablist"
              aria-label="Filter reviews by buyer type"
              className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#0B1220]"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'home', label: 'Home Users' },
                  { id: 'business', label: 'Business Buyers' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-[#0B1220] text-white dark:bg-[#1E5BFF]'
                      : 'text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="Previous reviews"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="Next reviews"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-[#1E5BFF] hover:text-[#1E5BFF] dark:border-slate-700 dark:bg-[#0B1220] dark:text-slate-200"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Auto-Playing Swipeable Review Cards Carousel */}
        <div
          ref={carouselRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          data-testid="reviews-carousel"
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
        >
          {visibleReviews.map((rev) => (
            <article
              key={rev.id}
              className="flex w-[86vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111A2E]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1220] font-display text-xs font-bold text-white dark:bg-[#1E5BFF]"
                    >
                      {getInitials(rev.author)}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                        {rev.author}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {rev.role}, {rev.city}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 text-xs">
                  <StarRow rating={rev.rating} />
                  <span className="text-slate-500 dark:text-slate-400">{rev.date}</span>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  “{rev.comment}”
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800">
                <span className="truncate font-medium text-slate-500 dark:text-slate-400">
                  {rev.productUsed}
                </span>
                {rev.verified && (
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{rev.source}</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-[85] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="write-review-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#060A14]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#111A2E]"
            >
              <div className="flex items-center justify-between">
                <h3
                  id="write-review-title"
                  className="font-display text-xl font-extrabold text-[#0B1220] dark:text-white"
                >
                  Write a Review
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close review modal"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="mt-4 space-y-3.5">
                {/* Interactive Star Picker */}
                <div>
                  <div className="mb-1.5 text-xs font-semibold">Your Rating *</div>
                  <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Star rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={rating === star}
                        aria-label={`${star} stars`}
                        onClick={() => setRating(star)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 hover:border-[#F59E0B] dark:border-slate-700"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            star <= rating
                              ? 'fill-[#F59E0B] text-[#F59E0B]'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rev-author" className="mb-1 block text-xs font-semibold">
                      Your Name *
                    </label>
                    <input
                      id="rev-author"
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g. Manpreet Kaur"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-type" className="mb-1 block text-xs font-semibold">
                      Buyer Type
                    </label>
                    <select
                      id="rev-type"
                      value={buyerType}
                      onChange={(e) => setBuyerType(e.target.value as ReviewerType)}
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    >
                      <option value="home">Home / Workshop User</option>
                      <option value="business">Business / Dealer Buyer</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rev-role" className="mb-1 block text-xs font-semibold">
                      Role / Trade
                    </label>
                    <input
                      id="rev-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Carpenter / Hardware Dealer"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-city" className="mb-1 block text-xs font-semibold">
                      City
                    </label>
                    <input
                      id="rev-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Jalandhar / Delhi"
                      className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rev-product" className="mb-1 block text-xs font-semibold">
                    Tool Purchased
                  </label>
                  <input
                    id="rev-product"
                    type="text"
                    value={productUsed}
                    onChange={(e) => setProductUsed(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                  />
                </div>

                <div>
                  <label htmlFor="rev-comment" className="mb-1 block text-xs font-semibold">
                    Your Experience *
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share build quality, balance, delivery or bulk service feedback..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm dark:border-slate-700 dark:bg-[#0B1220]"
                  />
                </div>

                {formError && <p className="text-xs font-medium text-red-600">{formError}</p>}

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="min-h-[44px] rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-lg bg-[#1E5BFF] px-5 text-sm font-bold text-white hover:bg-[#1545cc]"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
