/**
 * Pure, decoupled business logic for Pushpa Hand Tools:
 * - Product filtering & instant search
 * - 3-question interactive Hammer Buying Guide recommender
 * - Review aggregate rating & star breakdown calculator
 * - RFQ / Contact / Review form validation
 * - WhatsApp deep-link URL builder
 */

import type { HandleType, Product, ProductCategoryId, WeightBucket } from '../data/products';
import type { ReviewItem, ReviewerType } from '../data/reviews';

export interface ProductFilterState {
  category: ProductCategoryId | 'all';
  weight: WeightBucket | 'all';
  handle: HandleType | 'all';
  query: string;
}

export function filterProducts(products: Product[], filters: ProductFilterState): Product[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return products.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    if (filters.weight !== 'all' && product.weightBucket !== filters.weight) {
      return false;
    }
    if (filters.handle !== 'all' && product.handleType !== filters.handle) {
      return false;
    }
    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.sku,
        `#${String(product.skuNumber).padStart(2, '0')}`,
        product.categoryLabel,
        product.weightLabel,
        product.lengthLabel,
        product.handleType,
        product.material,
        product.colour,
        product.warranty,
        product.moq,
        ...product.features,
        ...product.bestFor,
        ...product.specs.flatMap((s) => [s.label, s.value]),
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(normalizedQuery);
    }
    return true;
  });
}

// --- 3-Question B2C Hammer Buying Guide ---
export type WorkType = 'carpentry' | 'metalwork' | 'demolition' | 'home-diy';
export type PowerLevel = 'precision' | 'everyday' | 'heavy';
export type GripPreference = 'wood' | 'fiber-steel' | 'head-only';

export interface BuyingGuideAnswers {
  workType: WorkType;
  powerLevel: PowerLevel;
  gripPreference: GripPreference;
}

export interface HammerRecommendation {
  primary: Product;
  alternative: Product | null;
  rationale: string;
  tip: string;
}

export function recommendHammer(
  products: Product[],
  answers: BuyingGuideAnswers,
): HammerRecommendation {
  const hammerProducts = products.filter((p) =>
    ['claw-carpenter', 'sledge-machinist', 'forged-heads'].includes(p.category),
  );

  const scored = hammerProducts.map((product) => {
    let score = 0;

    // 1. Primary work match
    if (answers.workType === 'carpentry') {
      if (product.id === 'wooden-handle-cross-pein-hammer') score += 6;
      if (product.id === 'wooden-claw-hammer') score += 5;
      if (product.id === 'fiber-handle-n-claw-hammer') score += 4;
      if (product.id === 'claw-hammer-steel-shaft') score += 4;
    } else if (answers.workType === 'metalwork') {
      if (product.id === 'ball-pein-hammer-with-wooden-handle') score += 6;
      if (product.id === 'ball-peen-hammers') score += 5;
      if (product.id === 'machinist-hammer-head') score += 5;
      if (product.id === 'wooden-handle-machinist-hammer') score += 4;
      if (product.id === 'chipping-hammer-with-handle') score += 3;
    } else if (answers.workType === 'demolition') {
      if (product.id === 'sledge-hammer-with-wooden-handle') score += 6;
      if (product.id === 'fiber-handle-sledge-hammer') score += 6;
      if (product.id === 'double-face-sledge-hammer') score += 5;
      if (product.id === 'sledge-hammer-pipe-handle') score += 4;
    } else if (answers.workType === 'home-diy') {
      if (product.id === 'fiber-handle-n-claw-hammer') score += 6;
      if (product.id === 'wooden-claw-hammer') score += 5;
      if (product.id === 'wooden-handle-cross-pein-hammer') score += 4;
    }

    // 2. Power / weight match
    if (answers.powerLevel === 'precision' && product.weightBucket === 'light') score += 3;
    if (answers.powerLevel === 'everyday' && product.weightBucket === 'medium') score += 3;
    if (answers.powerLevel === 'heavy' && product.weightBucket === 'heavy') score += 4;

    // 3. Handle / grip preference
    if (answers.gripPreference === 'wood' && product.handleType === 'Wooden') score += 4;
    if (answers.gripPreference === 'fiber-steel' && product.handleType === 'Fiber / Steel') score += 4;
    if (answers.gripPreference === 'head-only' && product.handleType === 'Head Only') score += 7;

    // Slight tie-breaker for featured flagship tools
    if (product.featured) score += 0.5;

    return { product, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const primary = scored[0]?.product ?? products[0];
  const alternative = scored[1]?.product ?? null;

  const rationaleMap: Record<WorkType, string> = {
    carpentry:
      'Matches woodworking accuracy with controlled striking weight and clean brad-starting / nail-pulling leverage.',
    metalwork:
      'Hardened striking face and shaped pein deliver crisp riveting, denting, and cold-chisel driving without chipping.',
    demolition:
      'High-mass forged steel transfers maximum kinetic energy for masonry breaking, stake driving, and heavy site impact.',
    'home-diy':
      'Balanced weight and easy-to-control grip make hanging fixtures, furniture repair, and household projects effortless.',
  };

  const tipMap: Record<GripPreference, string> = {
    wood: 'Store seasoned hardwood handles away from standing water and occasionally rub with light linseed oil for decade-long life.',
    'fiber-steel':
      'Fiberglass and steel shafts absorb heavy shock and resist moisture — wipe the forged steel head dry after outdoor work.',
    'head-only':
      'Fit loose heads using kiln-dried hardwood shafts with a steel cross-wedge for zero head play.',
  };

  return {
    primary,
    alternative,
    rationale: rationaleMap[answers.workType],
    tip: tipMap[answers.gripPreference],
  };
}

// --- Review Stats Calculator ---
export interface ReviewStats {
  total: number;
  average: number;
  breakdown: Array<{ stars: number; count: number; percentage: number }>;
}

export function computeReviewStats(reviews: ReviewItem[]): ReviewStats {
  const total = reviews.length;
  if (total === 0) {
    return {
      total: 0,
      average: 0,
      breakdown: [5, 4, 3, 2, 1].map((stars) => ({ stars, count: 0, percentage: 0 })),
    };
  }

  const sum = reviews.reduce((acc, r) => acc + Math.min(5, Math.max(1, r.rating)), 0);
  const average = Math.round((sum / total) * 10) / 10;

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
    const percentage = Math.round((count / total) * 100);
    return { stars, count, percentage };
  });

  return { total, average, breakdown };
}

export function filterReviewsByType(
  reviews: ReviewItem[],
  filter: 'all' | ReviewerType,
): ReviewItem[] {
  if (filter === 'all') return reviews;
  return reviews.filter((r) => r.type === filter);
}

// --- Form Validation ---
export interface RfqFormData {
  name: string;
  company: string;
  phone: string;
  gstin: string;
  product: string;
  quantity: string;
  city: string;
  message: string;
}

export type FormErrors<T> = Partial<Record<keyof T, string>>;

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const PHONE_REGEX = /^[+\d][\d\s-]{8,15}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRfqForm(data: RfqFormData): FormErrors<RfqFormData> {
  const errors: FormErrors<RfqFormData> = {};

  if (data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (data.company.trim().length < 2) {
    errors.company = 'Please enter your company or shop name.';
  }
  if (!PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
  }
  if (data.gstin.trim() !== '' && !GSTIN_REGEX.test(data.gstin.trim().toUpperCase())) {
    errors.gstin = 'GSTIN should be 15 characters (e.g. 03AGMPD3685J1ZA) or leave blank.';
  }
  if (data.product.trim() === '') {
    errors.product = 'Select or enter the tool you need a quote for.';
  }
  const qty = Number(data.quantity);
  if (!data.quantity.trim() || Number.isNaN(qty) || qty < 1) {
    errors.quantity = 'Enter an estimated order quantity (minimum 1).';
  }
  if (data.city.trim().length < 2) {
    errors.city = 'Enter your delivery city or export destination.';
  }

  return errors;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function validateContactForm(data: ContactFormData): FormErrors<ContactFormData> {
  const errors: FormErrors<ContactFormData> = {};
  if (data.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_REGEX.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
  if (data.phone.trim() !== '' && !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = 'Enter a valid phone number or leave blank.';
  }
  if (data.message.trim().length < 8) {
    errors.message = 'Please share a brief note (at least 8 characters).';
  }
  return errors;
}

export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

// --- WhatsApp Deep Link Builder ---
export function buildWhatsAppLink(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

// --- Quote Reference Generator ---
export function generateQuoteRef(now: Date = new Date()): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const suffix = String(now.getTime()).slice(-4);
  return `PHT-${yy}${mm}${dd}-${suffix}`;
}
