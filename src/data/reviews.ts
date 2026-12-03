/**
 * PUSHPA HAND TOOLS — Customer & Trade Reviews
 * -------------------------------------------------------------------------
 * SAMPLE, REPLACE WITH REAL REVIEWS
 * Reviews shown are samples for layout demonstration — replace entries below
 * with verified Google Reviews, Justdial, TradeIndia, or L&T-SuFin feedback.
 */

export type ReviewerType = 'home' | 'business';

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  city: string;
  type: ReviewerType;
  rating: number; // 1 to 5
  date: string;
  verified: boolean;
  productUsed: string;
  comment: string;
  source: string;
}

// SAMPLE, REPLACE WITH REAL REVIEWS
export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Harpreet Singh Gill',
    role: 'Master Carpenter',
    city: 'Ludhiana, Punjab',
    type: 'home',
    rating: 5,
    date: 'February 2026',
    verified: true,
    productUsed: '1 kg Cross Pein Hammer (12")',
    comment:
      'Using the Pushpa blue-head 1 kg cross pein hammer daily in my furniture workshop for two years. The balance is spot-on, the wooden handle has not loosened once, and the striking face still looks clean.',
    source: 'Verified Buyer',
  },
  {
    id: 'rev-2',
    author: 'Nitin Deshmukh',
    role: 'Procurement Manager',
    city: 'Pune, Maharashtra',
    type: 'business',
    rating: 5,
    date: 'January 2026',
    verified: true,
    productUsed: 'Bulk Sledge & Ball Peen Assortment',
    comment:
      'Ordered 400 pieces across sledge and ball peen hammers via B2B quote. Received clean GST invoicing, consistent weight across every carton, and transport dispatch from Jalandhar within 3 days.',
    source: 'L&T-SuFin / B2B',
  },
  {
    id: 'rev-3',
    author: 'Rameshwar Verma',
    role: 'Hardware Store Owner',
    city: 'Jaipur, Rajasthan',
    type: 'business',
    rating: 5,
    date: 'December 2025',
    verified: true,
    productUsed: 'Dealer Stock — Cross Pein & Claw Series',
    comment:
      'Pushpa hammers move fast at our counter because masons and carpenters recognise the blue head finish and solid feel immediately. Margin structure for dealers is fair and stock availability is dependable.',
    source: 'TradeIndia Buyer',
  },
  {
    id: 'rev-4',
    author: 'Vikramjit Sharma',
    role: 'Auto Garage Owner',
    city: 'Chandigarh',
    type: 'home',
    rating: 5,
    date: 'November 2025',
    verified: true,
    productUsed: '0.8 kg Ball Peen Hammer',
    comment:
      'We abuse ball peen hammers every single day on suspension bushes and bodywork. Pushpa’s heat treatment holds up without chipping, and the wooden grip absorbs shock better than cheap pipe handles.',
    source: 'Verified Buyer',
  },
  {
    id: 'rev-5',
    author: 'Suresh Nair',
    role: 'Civil Site Contractor',
    city: 'Kochi, Kerala',
    type: 'business',
    rating: 4,
    date: 'October 2025',
    verified: true,
    productUsed: 'Sledge Hammers, Cold Chisels & Plumb Bobs',
    comment:
      'Very sturdy drop-forged steel even in humid coastal sites — the paint finish resists rust well. Delivery to Kerala took 6 days as promised and every item matched our PO spec.',
    source: 'Verified B2B',
  },
  {
    id: 'rev-6',
    author: 'Arjun Malhotra',
    role: 'Homeowner & DIY Woodworker',
    city: 'Gurugram, Haryana',
    type: 'home',
    rating: 5,
    date: 'September 2025',
    verified: true,
    productUsed: 'Drop-Forged Claw Hammer & Combination Plier',
    comment:
      'Ordered a claw hammer and blue-grip combination plier for my home workbench via WhatsApp enquiry. Feels like an international-grade tool at an honest Indian factory price.',
    source: 'WhatsApp Order',
  },
  {
    id: 'rev-7',
    author: 'Bikram Thapa',
    role: 'Import & Hardware Distributor',
    city: 'Kathmandu, Nepal',
    type: 'business',
    rating: 5,
    date: 'August 2025',
    verified: true,
    productUsed: 'Machinist & Cross Pein Hammer Heads (Export)',
    comment:
      'We import loose drop-forged hammer heads from Pushpa for local handle fitting in Nepal. Eye tolerances are uniform, packing survives cross-border freight, and IEC paperwork is always accurate.',
    source: 'Export Partner',
  },
  {
    id: 'rev-8',
    author: 'Mohammad Irfan',
    role: 'Fabrication Workshop Lead',
    city: 'Ahmedabad, Gujarat',
    type: 'home',
    rating: 4,
    date: 'July 2025',
    verified: true,
    productUsed: '1 kg Sledge & Welder Chipping Hammer',
    comment:
      'Solid weight and comfortable handle thickness on the 1 kg sledge. Great value for fabrication shops where tools get dropped on concrete floors all day.',
    source: 'Verified Buyer',
  },
];
