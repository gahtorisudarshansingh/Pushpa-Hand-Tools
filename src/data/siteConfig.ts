/**
 * PUSHPA HAND TOOLS — Centralized Site Configuration & Editable Brand Facts
 * -------------------------------------------------------------------------
 * Edit this single file to update contact details, GST/IEC info, stats,
 * trade links, and [EDIT ME] placeholders across the entire website.
 */

export const SITE_CONFIG = {
  brandName: 'Pushpa Hand Tools',
  shortBrand: 'PUSHPA',
  taglinePrimary: 'Forged in Punjab. Trusted Worldwide.',
  taglineSecondary: 'Strike True. Build Strong.',
  logoUrl: '/assets/aistudio/pushpa-logo_a829fa39.png',
  crestUrl: '/assets/aistudio/pushpa-crest_a10d069b.png',

  // Business & Statutory Identity (verify latest portal status before publishing)
  foundingYear: '1990', // [EDIT ME] Confirm founding year
  proprietor: 'Rajesh Dhawan', // [EDIT ME] Confirm leadership / sales contact (Rajesh Dhawan / Chirag Dhawan)
  salesHead: 'Chirag Dhawan', // [EDIT ME] Confirm sales contact
  gstin: '03AGMPD3685J1ZA', // [EDIT ME] Verify active GSTIN on GST portal
  gstRegisteredDate: '1 July 2017',
  iecCode: 'AGMPD3685J', // Import Export Code
  certifications: '[EDIT ME: ISO 9001:2015 / IS-841 Standard]', // [EDIT ME] Add verified certifications

  // Contact Details — replace with confirmed direct sales numbers & email
  phoneDisplay: '+91 84012 33692', // [EDIT ME] Justdial listed number — confirm direct line
  phoneHref: '+918401233692', // [EDIT ME]
  whatsappNumber: '918401233692', // [EDIT ME] Digits only with country code for wa.me links
  email: 'sales@pushpahandtools.in', // [EDIT ME] Replace with monitored inbox
  websiteUrl: 'https://www.pushpahandtools.in/',
  address: {
    line1: '32, Raja Garden Colony, Near Water Tank', // [EDIT ME] Verify unit address
    line2: 'Basti Danishmandan, Jalandhar, Punjab 144002, India',
    city: 'Jalandhar',
    state: 'Punjab',
    pin: '144002',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=75.535%2C31.312%2C75.575%2C31.340&layer=mapnik&marker=31.3260%2C75.5540',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Raja+Garden+Colony+Basti+Danishmandan+Jalandhar+Punjab+144002',
  },
  businessHours: 'Mon – Sat: 9:00 AM – 6:30 PM IST (Sunday Closed)',

  // Verified Trade Channels
  tradePlatforms: {
    ltSufin: 'https://www.lntsufin.com/',
    tradeIndia: 'https://www.tradeindia.com/pushpa-hand-tools-28803043/',
    indiaMart: 'https://www.pushpahandtools.in/',
    justdial: 'https://www.justdial.com/Jalandhar/Pushpa-Hand-Tools-Near-Water-Tank-Basti-Danishmandan/0181PX181-X181-231125125014-Q5F4_BZDET',
  },

  // Animated Stat Counters (clearly flag [EDIT ME] values to update with audited numbers)
  stats: [
    {
      id: 'experience',
      value: 35,
      suffix: '+',
      label: 'Years of Forging Heritage',
      detail: 'Est. 1990 in Jalandhar',
    },
    {
      id: 'products',
      value: 75,
      suffix: '+',
      label: 'Industrial Tool SKUs',
      detail: 'Hammers, pliers, masonry & agri',
    },
    {
      id: 'customers',
      value: 4500,
      suffix: '+',
      label: 'Trade & Workshop Buyers',
      detail: '[EDIT ME: Update verified count]',
    },
    {
      id: 'states',
      value: 22,
      suffix: '+',
      label: 'Indian States & Export Corridors',
      detail: 'Pan-India, Nepal & Uganda',
    },
  ],

  // B2B Tiered Pricing & MOQ Reference (indicative — confirm in formal quote)
  b2bTiers: [
    {
      tier: 'Trial & Hardware Counter',
      moq: '50 – 149 pcs',
      discount: 'Wholesale List Rate',
      branding: 'Standard Pushpa® Packing',
      dispatch: '2 – 4 Business Days',
      invoice: '18% GST Tax Invoice',
    },
    {
      tier: 'Authorized Dealer Stock',
      moq: '150 – 499 pcs',
      discount: '8% – 12% Volume Rebate',
      branding: 'Pushpa® Retail Display Cartons',
      dispatch: '3 – 5 Business Days',
      invoice: 'GST + E-Way Bill Included',
    },
    {
      tier: 'Distributor & EPC Contractor',
      moq: '500 – 1,999 pcs',
      discount: '14% – 20% Factory Tier',
      branding: 'Custom Handle Stamp / Colour',
      dispatch: '5 – 8 Business Days',
      invoice: 'GST + Test Certificate',
    },
    {
      tier: 'OEM & Export Container',
      moq: '2,000+ pcs / Mixed Pallet',
      discount: 'Direct FOB / CIF Quote',
      branding: 'Full Private Label & Export Boxes',
      dispatch: '10 – 18 Business Days',
      invoice: 'IEC AGMPD3685J Export Docs',
    },
  ],

  // Payment Structure — Online Gateway & UPI Configuration ([EDIT ME] before live transactions)
  paymentConfig: {
    upiVpa: 'pushpahandtools@upi', // [EDIT ME] Replace with verified Pushpa Hand Tools merchant UPI ID
    upiMerchantName: 'Pushpa Hand Tools Jalandhar',
    gatewayLabel: 'Razorpay / Cashfree Online Gateway [EDIT ME: Connect live merchant key]',
    b2cFreeShippingThresholdInr: 999,
    b2cFlatShippingInr: 99,
    gstRatePercent: 18,
    bankDetails: {
      accountName: 'Pushpa Hand Tools', // Confirm beneficiary name matches GST registration
      bankName: '[EDIT ME: Bank Name, Jalandhar Branch]',
      accountNumber: '[EDIT ME: Current A/C Number]',
      ifsc: '[EDIT ME: IFSC Code]',
    },
  },
} as const;

export const HERO_MEDIA = {
  videoMp4: '/assets/aistudio/hero-loop-1_a9a5b1ef.mp4',
  videoWebm: '/assets/aistudio/hero-loop-1_7cc92a0d.webm',
  poster: '/assets/aistudio/hero-poster_cf01dead.webp',
  forgeAnvil: '/assets/aistudio/forge-anvil_cf01dead.webp',
  forgeFurnace: '/assets/aistudio/forge-furnace_96482be3.webp',
  tradeCorridorsMap: '/assets/aistudio/trade-corridors-map_ac7088e9.webp',
};

export const TRUST_MARQUEE_ITEMS = [
  'Available on L&T-SuFin',
  'Verified on TradeIndia',
  'GST Invoice Available (03AGMPD3685J1ZA)',
  'Drop-Forged in Jalandhar, Punjab',
  'Bulk, Dealer & OEM Private Labelling',
  'Export Supply: Nepal & Uganda',
  'Made in India Since 1990',
];

export const FORGING_STEPS = [
  {
    step: '01',
    title: 'Raw Carbon Steel',
    summary: 'Tested medium- and high-carbon steel billets sourced and spectro-checked for uniform grain density.',
    spec: 'EN8 / C45 Forging Grade Steel',
  },
  {
    step: '02',
    title: 'Closed-Die Drop Forging',
    summary: 'Red-hot billets are drop-forged under high-tonnage hammers in Jalandhar to align metal grain along impact zones.',
    spec: '1,100 °C Precision Impression Dies',
  },
  {
    step: '03',
    title: 'Differential Heat Treatment',
    summary: 'Striking faces and peins are induction-hardened and tempered to resist chipping while keeping the eye ductile.',
    spec: '50 – 56 HRC Controlled Hardness',
  },
  {
    step: '04',
    title: 'Machining & Signature Finish',
    summary: 'Faces are CNC-ground and chamfered, coated in corrosion-resistant Pushpa blue/red enamel, and wedged to seasoned timber.',
    spec: 'Anti-Rust Coating + Wedge Lock',
  },
  {
    step: '05',
    title: 'Batch Quality Inspection',
    summary: 'Every lot undergoes Rockwell hardness checks, handle pull-off tests, weight tolerance verification, and visual inspection.',
    spec: '100% Striking Face Inspection',
  },
  {
    step: '06',
    title: 'Domestic & Export Packing',
    summary: 'Packed in moisture-resistant gunny/corrugated master cartons with GST invoices, barcodes, or private-label export pallets.',
    spec: 'Pan-India Freight & Sea/Air Crates',
  },
];

export const HERITAGE_TIMELINE = [
  {
    year: '1990',
    title: 'Forged in Jalandhar',
    description:
      'Founded in Basti Danishmandan, Jalandhar — the heart of India’s hand-tool belt — focused on durable drop-forged striking hammers.',
  },
  {
    year: '2004',
    title: 'Expanded Striking & Workshop Range',
    description:
      'Added Ball Peen, Sledge, Claw, and Machinist hammer heads alongside pliers, wrenches, chisels, and masonry tools.',
  },
  {
    year: '2017',
    title: 'GST-Registered Pan-India B2B Supply',
    description:
      'Registered under GST (03AGMPD3685J1ZA) with streamlined wholesale dispatch to hardware dealers, railways, and EPC contractors.',
  },
  {
    year: 'Today',
    title: 'Digital B2B & International Export',
    description:
      'Trusted across L&T-SuFin, TradeIndia, and IndiaMART, serving Indian workshops and international buyers in Nepal and Uganda.',
  },
];

export const INDUSTRIES_SERVED = [
  {
    id: 'construction',
    name: 'Construction & Civil Works',
    tools: 'Sledge hammers, bar bending levers, chisels, plumb bobs, trowels',
    benefit: 'High-impact steel built for concrete breaking, rebar shaping, and daily site abuse.',
  },
  {
    id: 'automotive',
    name: 'Automotive & Garage',
    tools: 'Ball peen hammers, combination pliers, adjustable wrenches, screwdrivers',
    benefit: 'Balanced heads and non-slip grips for denting, riveting, and chassis service.',
  },
  {
    id: 'fabrication',
    name: 'Fabrication & Welding',
    tools: 'Chipping hammers, cross pein hammers, hacksaw frames, bench vices',
    benefit: 'Heat-treated slag chipping edges and heavy clamping strength for steel shops.',
  },
  {
    id: 'railways',
    name: 'Railways & Infrastructure',
    tools: 'Heavy double-face sledges, stone-breaking hammers, cold chisels',
    benefit: 'Consistent batch weight tolerances and GST-compliant institutional billing.',
  },
  {
    id: 'carpentry',
    name: 'Carpentry & Woodwork',
    tools: 'Cross pein hammers, claw hammers, pincers, try squares',
    benefit: 'True-centered striking faces and precision nail-pulling leverage without splintering.',
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Landscaping',
    tools: 'Mattock hoes, kudalis, garden rakes, pickaxes, fiber-handle axes',
    benefit: 'Powder-coated steel blades engineered for tough Indian soil and monsoon resistance.',
  },
  {
    id: 'export',
    name: 'Export & Hardware Retail',
    tools: 'Full 75+ SKU range, hammer heads, custom-stamped OEM lines',
    benefit: 'IEC-registered export packing, private labelling, and reliable container consolidation.',
  },
];

export const FAQS = [
  {
    q: 'What is the Minimum Order Quantity (MOQ) for bulk or dealer orders?',
    a: 'Standard dealer lots start from 50 pieces for hammers and chisels (mixed sizes allowed within the same category). Some lightweight items like trowels start at 100–300 pieces. Homeowners and workshops can also enquire for small retail packs via WhatsApp.',
  },
  {
    q: 'Do you provide a proper GST tax invoice for business purchases?',
    a: 'Yes. Every B2B order is billed under our registered GSTIN (03AGMPD3685J1ZA) with HSN classification and E-Way bill documentation so your business can claim full Input Tax Credit.',
  },
  {
    q: 'How fast is Pan-India delivery from Jalandhar?',
    a: 'Ready-stock SKUs dispatch within 2 to 4 business days via leading transport carriers (TCI, VRL, Rivigo, or buyer-nominated transporters). Transit times are 2–4 days for North India and 5–7 days for West, South, and East India.',
  },
  {
    q: 'Do you offer OEM / private labelling or custom handle colours?',
    a: 'Yes. For distributors and exporters ordering 500+ units per SKU, we provide custom die-stamping on hammer heads, custom powder-coat colours, branded wooden or fiberglass handles, and private-label cartons.',
  },
  {
    q: 'Can you supply international export orders outside India?',
    a: 'Yes. Pushpa Hand Tools holds an active Import Export Code (IEC: AGMPD3685J) and actively exports to Nepal, Uganda, and regional markets with sea-worthy export packaging and commercial documentation.',
  },
  {
    q: 'What warranty or replacement policy applies to Pushpa tools?',
    a: 'All Pushpa drop-forged tools carry a manufacturing defect guarantee covering head cracking, forging flaws, or faulty tempering under normal intended usage. Contact our sales desk with batch photos for swift replacement.',
  },
  {
    q: 'Can I request a sample before placing a large wholesale order?',
    a: 'Yes. Verified dealers, contractors, and exporters can request paid sample kits (credited toward your first bulk invoice) along with current product photos and weight/hardness details.',
  },
];
