/**
 * PUSHPA HAND TOOLS — Product Categories & SKU Catalogue
 * -------------------------------------------------------------------------
 * All product imagery uses the authentic Pushpa studio photographs stored in
 * /public/assets/aistudio/. Prices include B2C retail estimates and B2B
 * wholesale list rates (indicative reference values; confirm final quote).
 */

export type ProductCategoryId =
  | 'cross-pein'
  | 'ball-peen'
  | 'sledge'
  | 'machinist-heads'
  | 'claw'
  | 'pliers-wrenches'
  | 'chisels-cutting'
  | 'carpenter-masonry';

export type WeightBucket = 'light' | 'medium' | 'heavy';
export type HandleType = 'Wooden' | 'Fiber / Steel' | 'Head Only' | 'Insulated / Forged';

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  shortName: string;
  tagline: string;
  skuCount: string;
  image: string;
  highlight: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  weightLabel: string;
  weightGrams: number;
  weightBucket: WeightBucket;
  lengthLabel: string;
  handleType: HandleType;
  colour: string;
  material: string;
  origin: string;
  unspsc: string;
  moq: string;
  b2bMoq: number;
  retailPriceInr: number;
  wholesalePriceInr: number;
  indicativePrice: string;
  featured: boolean;
  heroHighlight?: boolean;
  images: string[];
  features: string[];
  description: string;
  bestFor: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'cross-pein',
    name: 'Cross Pein Hammers',
    shortName: 'Cross Pein',
    tagline: 'Signature blue forged heads with 12" seasoned hardwood handles for carpentry & metal shaping.',
    skuCount: '10 Sizes · 100g – 1.5 kg',
    image: '/assets/aistudio/wooden-handle-cross-pein-hammer-3_47987231.webp',
    highlight: 'Flagship Series',
  },
  {
    id: 'ball-peen',
    name: 'Ball Peen Hammers',
    shortName: 'Ball Peen',
    tagline: 'Precision-crowned ball peins engineered for automotive, riveting, and mechanical workshops.',
    skuCount: '8 Sizes · 200g – 1 kg',
    image: '/assets/aistudio/ball-pein-hammer-with-wooden-handle-1_0f9113ce.webp',
    highlight: 'Workshop Staple',
  },
  {
    id: 'sledge',
    name: 'Sledge & Stone Hammers',
    shortName: 'Sledge Hammers',
    tagline: 'Heavy drop-forged double-face sledges in wooden, fiber, and GI pipe handles.',
    skuCount: '12 Sizes · 1 kg – 5 kg',
    image: '/assets/aistudio/sledge-hammer-with-wooden-handle-1_54e97c41.webp',
    highlight: 'Heavy Impact',
  },
  {
    id: 'machinist-heads',
    name: 'Machinist & Hammer Heads',
    shortName: 'Machinist & Heads',
    tagline: 'Chrome-polished & powder-coated loose forged heads ready for OEM & dealer re-handling.',
    skuCount: '14 Head Models',
    image: '/assets/aistudio/machinist-hammer-head-chrome_4bd2ab22.webp',
    highlight: 'OEM / Bulk Ready',
  },
  {
    id: 'claw',
    name: 'Claw & Striking Tools',
    shortName: 'Claw Hammers',
    tagline: 'Curved claw nail pullers in tubular steel, fiberglass, and hardwood plus chipping hammers.',
    skuCount: '9 Models · 250g – 700g',
    image: '/assets/aistudio/claw-hammer-red_5f1f33af.webp',
    highlight: 'Home & Trade',
  },
  {
    id: 'pliers-wrenches',
    name: 'Pliers, Wrenches & Vices',
    shortName: 'Pliers & Spanners',
    tagline: 'Insulated blue-grip combination pliers, heavy pipe wrenches, adjustable spanners & bench vices.',
    skuCount: '11 Workshop Tools',
    image: '/assets/aistudio/pushpa-combination-plier-1_c29243f7.webp',
    highlight: 'Grip & Torque',
  },
  {
    id: 'chisels-cutting',
    name: 'Chisels, Hacksaws & Axes',
    shortName: 'Chisels & Cutting',
    tagline: 'Hardened octagon cold chisels, heavy steel hacksaw frames, and fiberglass-handle axes.',
    skuCount: '8 Cutting Tools',
    image: '/assets/aistudio/hacksaw-frame_2deec9bb.webp',
    highlight: 'Edge Retention',
  },
  {
    id: 'carpenter-masonry',
    name: 'Carpenter, Masonry & Agri',
    shortName: 'Carpenter & Masonry',
    tagline: 'Plastering trowels, bar bending levers, plumb bobs, try squares, and forged agricultural hoes.',
    skuCount: '15+ Site Tools',
    image: '/assets/aistudio/plastering-trowel_92b2376d.webp',
    highlight: 'Site & Farm',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'pushpa-cross-pein-1kg',
    sku: 'PHT-CPH-1000',
    name: 'Pushpa 1 kg Cross Pein Hammer',
    category: 'cross-pein',
    categoryLabel: 'Cross Pein Hammer',
    weightLabel: '1 kg (1000g)',
    weightGrams: 1000,
    weightBucket: 'medium',
    lengthLabel: '12 inch (305 mm)',
    handleType: 'Wooden',
    colour: 'Signature Pushpa Blue & Natural Wood',
    material: 'Drop-Forged High-Carbon Steel (50–56 HRC)',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '50 pcs (Bulk) / Single Unit (Retail)',
    b2bMoq: 50,
    retailPriceInr: 295,
    wholesalePriceInr: 145,
    indicativePrice: '₹295 Retail · ₹145/pc Bulk*',
    featured: true,
    heroHighlight: true,
    images: [
      '/assets/aistudio/wooden-handle-cross-pein-hammer-3_47987231.webp',
      '/assets/aistudio/wooden-handle-cross-pein-hammer-1_58f21afc.webp',
      '/assets/aistudio/wooden-handle-cross-pein-hammer-2_1c2b2aca.webp',
    ],
    features: [
      'Drop-forged steel head with precision-ground face & wedge pein',
      'Corrosion-resistant signature Pushpa Blue enamel coating',
      '12-inch seasoned hardwood handle with anti-slip lacquered grip',
    ],
    description:
      'Pushpa’s flagship 1 kg Cross Pein Hammer is forged in Jalandhar for carpenters, fabricators, and serious DIY workshops. The chamfered striking face prevents edge chipping while the cross pein starts brads, shapes sheet metal, and sets joints cleanly.',
    bestFor: ['Carpentry & joinery', 'Sheet metal forming', 'General workshop tasks'],
  },
  {
    id: 'pushpa-ball-peen-wooden',
    sku: 'PHT-BPH-0800',
    name: 'Pushpa 0.5–1 kg Ball Peen Hammer',
    category: 'ball-peen',
    categoryLabel: 'Ball Peen Hammer',
    weightLabel: '0.5 kg – 1 kg',
    weightGrams: 800,
    weightBucket: 'medium',
    lengthLabel: '10 inch (255 mm)',
    handleType: 'Wooden',
    colour: 'Polished Steel & Red-Tipped Hardwood',
    material: 'Drop-Forged Carbon Steel, Induction Hardened',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '50 pcs (Bulk) / Single Unit (Retail)',
    b2bMoq: 50,
    retailPriceInr: 265,
    wholesalePriceInr: 130,
    indicativePrice: '₹265 Retail · ₹130/pc Bulk*',
    featured: true,
    heroHighlight: true,
    images: [
      '/assets/aistudio/ball-pein-hammer-with-wooden-handle-1_0f9113ce.webp',
      '/assets/aistudio/ball-peen-hammer_1048652a.webp',
      '/assets/aistudio/ball-peen-hammers-1_93713dd4.webp',
    ],
    features: [
      'True-radius spherical pein for smooth riveting & metal rounding',
      '10-inch ergonomic seasoned wood shaft reduces wrist fatigue',
      'Rust-inhibited polished face & neck for daily garage use',
    ],
    description:
      'Engineered for automotive mechanics, machinists, and metal fabricators. Available in 500g, 800g, and 1 kg head weights with balanced weight distribution and secure wedge-locked wooden handles.',
    bestFor: ['Auto garages & denting', 'Cold chisel & punch driving', 'Riveting & metalworking'],
  },
  {
    id: 'pushpa-sledge-hammer-1kg',
    sku: 'PHT-SLH-1000',
    name: 'Pushpa 1 kg Sledge Hammer (Signature Blue)',
    category: 'sledge',
    categoryLabel: 'Sledge Hammer',
    weightLabel: '1 kg – 5 kg options',
    weightGrams: 1000,
    weightBucket: 'heavy',
    lengthLabel: '12 – 36 inch',
    handleType: 'Wooden',
    colour: 'Signature Pushpa Blue Head & Hardwood',
    material: 'Drop-Forged Tested Steel, Hardened & Tempered',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '50 pcs (Bulk) / Single Unit (Retail)',
    b2bMoq: 50,
    retailPriceInr: 340,
    wholesalePriceInr: 165,
    indicativePrice: '₹340 Retail · ₹165/pc Bulk*',
    featured: true,
    heroHighlight: true,
    images: [
      '/assets/aistudio/sledge-hammer-with-wooden-handle-1_54e97c41.webp',
      '/assets/aistudio/sledge-hammer-wood_7d621044.webp',
      '/assets/aistudio/double-face-sledge-hammer-1_2407cf94.webp',
    ],
    features: [
      'Double-face octagon drop-forged head powder-coated in Pushpa Blue',
      'Chamfered impact faces built for masonry, stakes & steel driving',
      'Shock-absorbing hardwood shaft stamped PUSHPA DROP FORGED',
    ],
    description:
      'Built for relentless site endurance. Starting at 1 kg club-sledge weights up to 5 kg demolition models, Pushpa Sledge Hammers deliver maximum kinetic transfer with zero head loosening.',
    bestFor: ['Concrete & brick demolition', 'Driving stakes & masonry chisels', 'Railway & heavy civil work'],
  },
  {
    id: 'pushpa-machinist-head',
    sku: 'PHT-MHH-0500',
    name: 'Pushpa Machinist Hammer Head',
    category: 'machinist-heads',
    categoryLabel: 'Machinist & Hammer Head',
    weightLabel: '300g – 1.5 kg',
    weightGrams: 500,
    weightBucket: 'light',
    lengthLabel: 'Head Only (DIN 1041 Eye)',
    handleType: 'Head Only',
    colour: 'Mirror Chrome / Shot-Blasted Steel',
    material: 'Drop-Forged Alloyed Carbon Steel (C45)',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '100 pcs (OEM / Dealer Bulk)',
    b2bMoq: 100,
    retailPriceInr: 190,
    wholesalePriceInr: 92,
    indicativePrice: '₹190 Retail · ₹92/pc Bulk*',
    featured: true,
    images: [
      '/assets/aistudio/machinist-hammer-head-chrome_4bd2ab22.webp',
      '/assets/aistudio/machinist-hammer-head-1_672473cd.webp',
      '/assets/aistudio/wooden-handle-machinist-hammer-1_f400a984.webp',
    ],
    features: [
      'Precision-tapered eye geometry for tight wood or fiber handle fitment',
      'Mirror-polished chamfered face and cross pein for machining accuracy',
      'Available in bulk export cartons with custom OEM brand stamping',
    ],
    description:
      'Supplied directly to tool assemblers, distributors, and OEM export partners. Each Pushpa Machinist Hammer Head is drop-forged, stress-relieved, and ground to tight dimensional tolerances.',
    bestFor: ['Tool manufacturers & OEM re-handling', 'Machine shops & toolrooms', 'Export hardware wholesalers'],
  },
  {
    id: 'pushpa-claw-hammer-fiber',
    sku: 'PHT-CLH-0450',
    name: 'Pushpa Drop-Forged Claw Hammer (Grip Shaft)',
    category: 'claw',
    categoryLabel: 'Claw Hammer',
    weightLabel: '450g (16 oz)',
    weightGrams: 450,
    weightBucket: 'light',
    lengthLabel: '13 inch (330 mm)',
    handleType: 'Fiber / Steel',
    colour: 'Industrial Red & Black Anti-Slip Grip',
    material: 'Drop-Forged Steel Head + Reinforced Fiberglass Shaft',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '50 pcs (Bulk) / Single Unit (Retail)',
    b2bMoq: 50,
    retailPriceInr: 310,
    wholesalePriceInr: 155,
    indicativePrice: '₹310 Retail · ₹155/pc Bulk*',
    featured: true,
    images: [
      '/assets/aistudio/claw-hammer-red_5f1f33af.webp',
      '/assets/aistudio/wooden-claw-hammer-1_618c7348.webp',
      '/assets/aistudio/claw-hammer-steel-shaft-1_791159fc.webp',
    ],
    features: [
      'Precision V-notch curved claw pulls bent nails effortlessly',
      'Vibration-damping fiberglass core with ribbed rubber grip',
      'Epoxy-bonded head lock eliminates fly-off risk',
    ],
    description:
      'An everyday favorite for homeowners, framing carpenters, and interior contractors. Combines crisp striking balance with effortless nail extraction and an oil-resistant soft grip.',
    bestFor: ['Home DIY & furniture assembly', 'Framing & shuttering carpentry', 'General maintenance'],
  },
  {
    id: 'pushpa-cross-pein-head-raw',
    sku: 'PHT-CPH-HEAD',
    name: 'Pushpa Drop-Forged Cross Pein Head',
    category: 'machinist-heads',
    categoryLabel: 'Hammer Head',
    weightLabel: '500g – 2 kg',
    weightGrams: 1000,
    weightBucket: 'medium',
    lengthLabel: 'Head Only (Tapered Eye)',
    handleType: 'Head Only',
    colour: 'Raw Forged / Painted Blue / Black',
    material: 'High-Carbon Drop-Forged Steel',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '100 pcs (Wholesale / OEM)',
    b2bMoq: 100,
    retailPriceInr: 175,
    wholesalePriceInr: 85,
    indicativePrice: '₹175 Retail · ₹85/pc Bulk*',
    featured: false,
    images: [
      '/assets/aistudio/cross-pein-hammer-head_864e13d0.webp',
      '/assets/aistudio/claw-hammer-head-red_d2b70897.webp',
      '/assets/aistudio/claw-hammer-head-black_5f3eda29.webp',
    ],
    features: [
      'Clean forged eye ready for local wooden or pipe handle fitting',
      'Available raw, black-oxidised, or Pushpa Blue powder coated',
      'Custom weight stamping & private export packaging supported',
    ],
    description:
      'Heavy-duty loose hammer heads trusted by hardware wholesalers across India, Nepal, and East Africa who fit regional hardwood handles locally.',
    bestFor: ['Regional hardware distributors', 'Export importers', 'Fleet maintenance stores'],
  },
  {
    id: 'pushpa-fiber-sledge-heavy',
    sku: 'PHT-SLH-F3000',
    name: 'Pushpa Heavy Sledge Hammer (Fiber & Pipe Options)',
    category: 'sledge',
    categoryLabel: 'Sledge Hammer',
    weightLabel: '2 kg – 5 kg',
    weightGrams: 3000,
    weightBucket: 'heavy',
    lengthLabel: '30 – 36 inch',
    handleType: 'Fiber / Steel',
    colour: 'Forged Black / Hi-Vis Grip',
    material: 'Drop-Forged Carbon Steel + Heavy Fiber / GI Pipe Shaft',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '30 pcs (Bulk)',
    b2bMoq: 30,
    retailPriceInr: 680,
    wholesalePriceInr: 360,
    indicativePrice: '₹680 Retail · ₹360/pc Bulk*',
    featured: true,
    images: [
      '/assets/aistudio/fiber-handle-sledge-hammer-1_b4bfa4d4.webp',
      '/assets/aistudio/sledge-hammer-pipe-handle-1_52e9bbdd.webp',
      '/assets/aistudio/stone-breaking-hammer-drop-forged-1_bddca766.webp',
    ],
    features: [
      'Overstrike collar guards against missed blows during heavy demolition',
      'Weatherproof fiberglass or welded GI pipe shaft options',
      'Heat-treated double striking faces resist mushrooming',
    ],
    description:
      'Purpose-built for quarries, road contractors, and heavy demolition crews needing extreme impact durability in rain, dust, and harsh jobsite conditions.',
    bestFor: ['Stone breaking & excavation', 'Concrete demolition', 'Infrastructure projects'],
  },
  {
    id: 'pushpa-chipping-hammer',
    sku: 'PHT-CHP-0500',
    name: 'Pushpa Welder Chipping Hammer',
    category: 'claw',
    categoryLabel: 'Striking Tool',
    weightLabel: '500g',
    weightGrams: 500,
    weightBucket: 'light',
    lengthLabel: '11 inch (280 mm)',
    handleType: 'Wooden',
    colour: 'Hardened Black & Wood',
    material: 'Drop-Forged High-Carbon Steel',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111610',
    moq: '50 pcs (Bulk)',
    b2bMoq: 50,
    retailPriceInr: 145,
    wholesalePriceInr: 65,
    indicativePrice: '₹145 Retail · ₹65/pc Bulk*',
    featured: false,
    images: [
      '/assets/aistudio/chipping-hammer-with-handle-1_d11c4376.webp',
      '/assets/aistudio/rubber-mallet-hammer-1_4d612c6c.webp',
    ],
    features: [
      'Dual cone-point & flat-chisel ends clear weld slag rapidly',
      'Tempered tip maintains sharpness across fabrication shifts',
      'Lightweight balanced shaft for overhead welding work',
    ],
    description:
      'An essential steel-fabrication tool for cleaning weld seams, spatter, and scale cleanly without gouging base plates.',
    bestFor: ['Fabrication shops', 'Arc & MIG welding bays', 'Boilermakers'],
  },
  {
    id: 'pushpa-combination-plier',
    sku: 'PHT-PLR-0800',
    name: 'Pushpa 8" Combination Plier (Blue Grip)',
    category: 'pliers-wrenches',
    categoryLabel: 'Pliers & Wrenches',
    weightLabel: '380g',
    weightGrams: 380,
    weightBucket: 'light',
    lengthLabel: '8 inch (200 mm)',
    handleType: 'Insulated / Forged',
    colour: 'Signature Pushpa Blue Sleeves & Polished Steel',
    material: 'Drop-Forged Chrome-Vanadium / Carbon Steel',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27112104',
    moq: '50 pcs (Bulk)',
    b2bMoq: 50,
    retailPriceInr: 225,
    wholesalePriceInr: 115,
    indicativePrice: '₹225 Retail · ₹115/pc Bulk*',
    featured: true,
    images: [
      '/assets/aistudio/pushpa-combination-plier-1_c29243f7.webp',
      '/assets/aistudio/water-pump-pliers-box-joint-1_be1a6503.webp',
      '/assets/aistudio/pushpa-carpenter-pincer-1_426803dd.webp',
    ],
    features: [
      'Induction-hardened cutting edges cleanly slice copper & steel wire',
      'Deep-serrated gripping jaws with built-in pipe grip zone',
      'Thick slip-guard Pushpa Blue insulated cellulose sleeves',
    ],
    description:
      'Precision-pivoted combination pliers built for electricians, maintenance crews, and home toolboxes with zero jaw play and crisp shearing action.',
    bestFor: ['Electrical installations', 'Wire cutting & twisting', 'Home & factory maintenance'],
  },
  {
    id: 'pushpa-pipe-wrench-14',
    sku: 'PHT-PWR-1400',
    name: 'Pushpa 14" Heavy-Duty Pipe Wrench',
    category: 'pliers-wrenches',
    categoryLabel: 'Spanners & Wrenches',
    weightLabel: '1.6 kg',
    weightGrams: 1600,
    weightBucket: 'heavy',
    lengthLabel: '14 inch (350 mm)',
    handleType: 'Insulated / Forged',
    colour: 'Industrial Red & Machined Steel Jaw',
    material: 'Ductile Cast I-Beam Housing + Drop-Forged Alloy Jaw',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111706',
    moq: '25 pcs (Bulk)',
    b2bMoq: 25,
    retailPriceInr: 540,
    wholesalePriceInr: 290,
    indicativePrice: '₹540 Retail · ₹290/pc Bulk*',
    featured: true,
    images: [
      '/assets/aistudio/pipe-wrench_ab3611a5.webp',
      '/assets/aistudio/pushpa-adjustable-wrench-1_50f68eab.webp',
      '/assets/aistudio/bench-vice_14c002b0.webp',
    ],
    features: [
      'Full-floating forged hook jaw bites immediately with ratcheting action',
      'Precision-knurled adjustment nut for single-hand jaw sizing',
      'Heavy-duty I-beam handle resists bending under high leverage',
    ],
    description:
      'Designed for industrial plumbing, borewell crews, and factory maintenance lines. Delivers instant tooth grip on GI, iron, and steel piping.',
    bestFor: ['Plumbing & water lines', 'Industrial maintenance', 'Oil & mechanical pipelines'],
  },
  {
    id: 'pushpa-hacksaw-frame',
    sku: 'PHT-HSW-1200',
    name: 'Pushpa Heavy-Duty 12" Hacksaw Frame',
    category: 'chisels-cutting',
    categoryLabel: 'Chisels & Cutting',
    weightLabel: '520g',
    weightGrams: 520,
    weightBucket: 'light',
    lengthLabel: '12 inch (300 mm Blade)',
    handleType: 'Fiber / Steel',
    colour: 'Pushpa Blue Frame & Yellow Grip',
    material: 'Tubular High-Tensile Steel + Molded Ergonomic Grip',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27112702',
    moq: '50 pcs (Bulk)',
    b2bMoq: 50,
    retailPriceInr: 210,
    wholesalePriceInr: 105,
    indicativePrice: '₹210 Retail · ₹105/pc Bulk*',
    featured: false,
    images: [
      '/assets/aistudio/hacksaw-frame_2deec9bb.webp',
      '/assets/aistudio/8inch-iron-chisel-1_7e7ca70c.webp',
      '/assets/aistudio/axe-fiber_f9ec7e84.webp',
    ],
    features: [
      'Rigid Pushpa Blue bow maintains high blade tension for straight cuts',
      'Quick-tension wing nut accepts standard 300mm HSS/carbon blades',
      'Contoured hand-guard pistol grip prevents knuckle scrape',
    ],
    description:
      'Engineered for metal conduits, PVC pipes, and steel bars. Pairs seamlessly with Pushpa cold chisels and replacement hacksaw blades.',
    bestFor: ['Pipe & conduit cutting', 'Fabrication workshops', 'Plumbers & electricians'],
  },
  {
    id: 'pushpa-cold-chisel-8in',
    sku: 'PHT-CHS-0800',
    name: 'Pushpa 8" Forged Octagon Cold Chisel',
    category: 'chisels-cutting',
    categoryLabel: 'Chisels & Cutting',
    weightLabel: '450g',
    weightGrams: 450,
    weightBucket: 'light',
    lengthLabel: '8 inch (200 mm)',
    handleType: 'Insulated / Forged',
    colour: 'Industrial Red Powder Coat',
    material: 'Heat-Treated Octagonal Carbon Steel',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27111901',
    moq: '50 pcs (Bulk)',
    b2bMoq: 50,
    retailPriceInr: 140,
    wholesalePriceInr: 68,
    indicativePrice: '₹140 Retail · ₹68/pc Bulk*',
    featured: false,
    images: [
      '/assets/aistudio/8inch-iron-chisel-1_7e7ca70c.webp',
      '/assets/aistudio/4-inch-cutting-chisel-1_761b5713.webp',
    ],
    features: [
      'Precision-ground cutting bevel stays sharp through brick & mild steel',
      'Octagonal shank prevents rolling and improves gloved grip',
      'Tempered striking head reduces mushrooming under heavy blows',
    ],
    description:
      'A jobsite staple paired with Pushpa Cross Pein and Sledge hammers for chasing walls, cutting rivets, and dressing masonry.',
    bestFor: ['Masonry & wall chasing', 'Metal cutting & bolt shearing', 'Civil contractors'],
  },
  {
    id: 'pushpa-plastering-trowel',
    sku: 'PHT-MSN-TRW',
    name: 'Pushpa Gurmala Plastering Trowel & Masonry Set',
    category: 'carpenter-masonry',
    categoryLabel: 'Carpenter & Masonry',
    weightLabel: '420g',
    weightGrams: 420,
    weightBucket: 'light',
    lengthLabel: '11 × 4.5 inch Blade',
    handleType: 'Fiber / Steel',
    colour: 'Signature Pushpa Blue Handle & Bright Steel',
    material: 'Tempered Flexible Steel Blade + High-Impact PVC Handle',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27112201',
    moq: '100 pcs (Bulk)',
    b2bMoq: 100,
    retailPriceInr: 195,
    wholesalePriceInr: 95,
    indicativePrice: '₹195 Retail · ₹95/pc Bulk*',
    featured: false,
    images: [
      '/assets/aistudio/plastering-trowel_92b2376d.webp',
      '/assets/aistudio/plumb-bob_4546c549.webp',
      '/assets/aistudio/pushpa-try-square-1_273e0827.webp',
    ],
    features: [
      'Flat-ground tempered steel plate for smooth cement & POP finishes',
      'Heavy-duty Pushpa Blue grip fused securely for all-day plastering',
      'Part of full masonry line: Karnis, Plumb Bobs & Bar Bending Levers',
    ],
    description:
      'Trusted by masons and builders across North India for clean wall plastering, screed levelling, and alignment alongside Pushpa plumb bobs and try squares.',
    bestFor: ['Plastering & finishing', 'Civil construction', 'Hardware counter resale'],
  },
  {
    id: 'pushpa-bar-bending-lever',
    sku: 'PHT-CON-BBL',
    name: 'Pushpa Forged Bar Bending Lever (Saria Bender)',
    category: 'carpenter-masonry',
    categoryLabel: 'Construction & Masonry',
    weightLabel: '2.4 kg',
    weightGrams: 2400,
    weightBucket: 'heavy',
    lengthLabel: '30 – 36 inch',
    handleType: 'Insulated / Forged',
    colour: 'Rust-Proof Enamel Red',
    material: 'Solid Drop-Forged Alloy Steel Bar',
    origin: 'Jalandhar, Punjab, India',
    unspsc: '27112501',
    moq: '25 pcs (Bulk)',
    b2bMoq: 25,
    retailPriceInr: 720,
    wholesalePriceInr: 500,
    indicativePrice: '₹720 Retail · ₹500/pc Bulk*',
    featured: false,
    images: [
      '/assets/aistudio/bar-bending-lever-1_b4c50f1d.webp',
      '/assets/aistudio/mattock-hoe_ac2c32fd.webp',
      '/assets/aistudio/wire-rake_751cf6d5.webp',
    ],
    features: [
      'Deep forged jaw hook bends 8mm – 20mm TMT steel bars smoothly',
      'Single-piece solid bar eliminates weld failure under heavy leverage',
      'Ideal companion to Pushpa agri hoes, kudalis & construction kits',
    ],
    description:
      'High-leverage manual bar bending lever forged in Jalandhar for RCC contractors and reinforcement steel yards.',
    bestFor: ['RCC rebar bending', 'Construction contractors', 'Steel yards'],
  },
];
