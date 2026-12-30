/**
 * ============================================================================
 * FA FRAGRANCE — PRODUCT CATALOG
 * ============================================================================
 * HOW TO REPLACE WITH YOUR ORIGINAL PERFUMES & PHOTOS LATER:
 * 1. Drop your real product photos into `public/images/products/`
 *    (e.g., `public/images/products/my-oud-1.jpg`).
 * 2. Update or add objects in the `products` array below with your real
 *    `name`, `slug`, `prices` (30ml, 50ml, 100ml in PKR), `notes`, and `images`.
 * 3. Every slug automatically gets its own pre-rendered static HTML page at
 *    `/product/<slug>`, unique SEO metadata, OpenGraph WhatsApp preview,
 *    JSON-LD Product schema, and entry in `/sitemap.xml` on the next build.
 */

export type BottleSize = "30ml" | "50ml" | "100ml";

export type ScentFamily =
  | "Oud & Woody"
  | "Warm Amber & Coffee"
  | "Fresh & Aquatic"
  | "Sweet & Oriental";

export type GenderCategory = "Men" | "Women" | "Unisex";

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  scentTag: string;
  scentFamily: ScentFamily;
  gender: GenderCategory;
  concentration: string;
  prices: Record<BottleSize, number>;
  compareAtPrices?: Partial<Record<BottleSize, number>>;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  bestseller?: boolean;
  badge?: string;
  shortDescription: string;
  description: string;
  seoDescription: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  performance: {
    longevityLabel: string;
    longevityScore: number; // 0 - 100
    sillageLabel: string;
    sillageScore: number; // 0 - 100
    season: string;
    occasion: string;
  };
  images: {
    url: string;
    alt: string;
  }[];
}

export const SCENT_FAMILIES: {
  name: ScentFamily;
  tagline: string;
  description: string;
  accent: string;
}[] = [
  {
    name: "Oud & Woody",
    tagline: "Smoky, Sovereign & Deep",
    description: "Aged Cambodian oud, smoked cedarwood, and supple leather accords.",
    accent: "#D4AF37",
  },
  {
    name: "Warm Amber & Coffee",
    tagline: "Velvety, Spiced & Magnetic",
    description: "Roasted Arabica coffee, golden resinous amber, and warm Madagascar vanilla.",
    accent: "#C68B59",
  },
  {
    name: "Fresh & Aquatic",
    tagline: "Crisp, Luminous & Crisp-Air",
    description: "Mediterranean bergamot, marine minerals, and crisp white musk.",
    accent: "#5B9BD5",
  },
  {
    name: "Sweet & Oriental",
    tagline: "Opulent, Seductive & Rich",
    description: "Spiced cinnamon, honeyed benzoin, dark plum, and nocturnal amber.",
    accent: "#B87333",
  },
];

export const BOTTLE_SIZES: BottleSize[] = ["30ml", "50ml", "100ml"];

export const products: Product[] = [
  {
    id: "faf-001",
    slug: "black-oud",
    name: "Black Oud",
    subtitle: "Dark Agarwood & Smoked Saffron",
    scentTag: "Oud & Woody",
    scentFamily: "Oud & Woody",
    gender: "Unisex",
    concentration: "Extrait de Parfum • 32% Oil",
    prices: {
      "30ml": 2800,
      "50ml": 4400,
      "100ml": 7200,
    },
    compareAtPrices: {
      "50ml": 5000,
      "100ml": 8200,
    },
    rating: 4.9,
    reviewCount: 142,
    inStock: true,
    featured: true,
    bestseller: true,
    badge: "Signature Bestseller",
    shortDescription:
      "A commanding nocturnal blend of smoky Cambodian oud, crimson saffron, and dry dark patchouli.",
    description:
      "Black Oud is the crown jewel of FA Fragrance. Crafted at high Extrait concentration for Pakistan's climate, it opens with luminous Kashmiri saffron and cracked black pepper before descending into a resinous heart of aged agarwood and velvet rose. The dry-down lingers on fabric for over 14 hours with an unmistakable trail of smoked incense and dark ambergris.",
    seoDescription:
      "Shop Black Oud Extrait de Parfum by FA Fragrance Pakistan. Long-lasting smoky Cambodian oud, saffron & dark woods. Available in 30ml, 50ml & 100ml with nationwide delivery.",
    notes: {
      top: ["Kashmiri Saffron", "Black Pepper", "Bergamot Peel"],
      heart: ["Aged Cambodian Oud", "Damask Rose", "Labdanum"],
      base: ["Smoked Incense", "Dark Patchouli", "Black Ambergris"],
    },
    performance: {
      longevityLabel: "12–14+ Hours",
      longevityScore: 95,
      sillageLabel: "Heavy / Room-Filling",
      sillageScore: 92,
      season: "Autumn, Winter & Evenings",
      occasion: "Weddings, Formal Galas & Signature Wear",
    },
    images: [
      {
        url: "/images/products/black-oud-bottle.svg",
        alt: "Black Oud Extrait de Parfum luxury matte obsidian bottle by FA Fragrance",
      },
      {
        url: "/images/products/black-oud-notes.svg",
        alt: "Black Oud fragrance notes profile card — Oud, Saffron and Smoked Incense",
      },
      {
        url: "/images/products/black-oud-box.svg",
        alt: "Black Oud luxury obsidian and gold presentation box by FA Fragrance",
      },
    ],
  },
  {
    id: "faf-002",
    slug: "dukhon-desert",
    name: "Dukhon Desert",
    subtitle: "Incense Smoke & Golden Amber",
    scentTag: "Oriental Amber",
    scentFamily: "Sweet & Oriental",
    gender: "Unisex",
    concentration: "Extrait de Parfum • 30% Oil",
    prices: {
      "30ml": 2700,
      "50ml": 4200,
      "100ml": 6900,
    },
    compareAtPrices: {
      "100ml": 7800,
    },
    rating: 4.9,
    reviewCount: 98,
    inStock: true,
    featured: true,
    bestseller: true,
    badge: "Arabian Reserve",
    shortDescription:
      "Warm desert bakhoor smoke woven with molten amber, Omani frankincense, and honeyed myrrh.",
    description:
      "Inspired by twilight over golden Arabian dunes, Dukhon Desert captures the sacred warmth of traditional bakhoor modernized with Parisian precision. Omani frankincense and cardamom ignite the opening, melting into golden benzoin, velvety amber resin, and smooth sandalwood that radiates refined opulence from dusk till dawn.",
    seoDescription:
      "Buy Dukhon Desert Oriental Amber perfume by FA Fragrance in Pakistan. Rich Arabian incense, Omani frankincense & molten amber Extrait de Parfum in 30ml, 50ml & 100ml.",
    notes: {
      top: ["Omani Frankincense", "Green Cardamom", "Pink Pepper"],
      heart: ["Arabian Bakhoor", "Golden Myrrh", "Cinnamon Bark"],
      base: ["Molten Amber", "Mysore Sandalwood", "Smoked Vanilla"],
    },
    performance: {
      longevityLabel: "11–13 Hours",
      longevityScore: 91,
      sillageLabel: "Strong / Regal Trail",
      sillageScore: 88,
      season: "Cool Evenings, Autumn & Winter",
      occasion: "Festive Nights, Dinners & Majlis",
    },
    images: [
      {
        url: "/images/products/dukhon-desert-bottle.svg",
        alt: "Dukhon Desert Oriental Amber crystal perfume bottle by FA Fragrance",
      },
      {
        url: "/images/products/dukhon-desert-notes.svg",
        alt: "Dukhon Desert olfactory notes — Frankincense, Bakhoor and Molten Amber",
      },
      {
        url: "/images/products/dukhon-desert-box.svg",
        alt: "Dukhon Desert luxury gift packaging by FA Fragrance",
      },
    ],
  },
  {
    id: "faf-003",
    slug: "khamrah-qahwa",
    name: "Khamrah Qahwa",
    subtitle: "Roasted Arabica, Dates & Spiced Vanilla",
    scentTag: "Spiced Coffee & Vanilla",
    scentFamily: "Warm Amber & Coffee",
    gender: "Unisex",
    concentration: "Extrait de Parfum • 30% Oil",
    prices: {
      "30ml": 2600,
      "50ml": 4100,
      "100ml": 6600,
    },
    compareAtPrices: {
      "50ml": 4600,
      "100ml": 7500,
    },
    rating: 4.9,
    reviewCount: 164,
    inStock: true,
    featured: true,
    bestseller: true,
    badge: "Most Complimented",
    shortDescription:
      "Intoxicating dark roasted Qahwa coffee layered over spiced cinnamon, candied dates, and praline vanilla.",
    description:
      "An addictive masterpiece of warmth and indulgence. Khamrah Qahwa pairs the rich bitterness of freshly roasted Arabic coffee beans with sparkling cardamom and Ceylon cinnamon. As it settles on skin, a decadent heart of candied dates and sweet praline merges with creamy tonka bean and golden benzoin for an unforgettable gourmand aura.",
    seoDescription:
      "Order Khamrah Qahwa Spiced Coffee & Vanilla Extrait de Parfum from FA Fragrance Pakistan. Long-lasting roasted coffee, cinnamon & vanilla scent with fast nationwide shipping.",
    notes: {
      top: ["Ceylon Cinnamon", "Cardamom Pod", "Candied Ginger"],
      heart: ["Roasted Arabica Qahwa", "Praline", "Sweet Dates"],
      base: ["Madagascar Vanilla", "Tonka Bean", "Benzoin Resin"],
    },
    performance: {
      longevityLabel: "10–12 Hours",
      longevityScore: 90,
      sillageLabel: "Strong / Compliment Magnet",
      sillageScore: 89,
      season: "Autumn, Winter & Cool Nights",
      occasion: "Date Nights, Lounge & Celebrations",
    },
    images: [
      {
        url: "/images/products/khamrah-qahwa-bottle.svg",
        alt: "Khamrah Qahwa cognac amber crystal bottle by FA Fragrance",
      },
      {
        url: "/images/products/khamrah-qahwa-notes.svg",
        alt: "Khamrah Qahwa notes card — Arabica Coffee, Cinnamon and Vanilla",
      },
      {
        url: "/images/products/khamrah-qahwa-box.svg",
        alt: "Khamrah Qahwa obsidian gold gift box by FA Fragrance",
      },
    ],
  },
  {
    id: "faf-004",
    slug: "janan-gold",
    name: "Janan Gold",
    subtitle: "Crisp Citrus, White Woods & Sovereign Musk",
    scentTag: "Fresh Woody Luxury",
    scentFamily: "Oud & Woody",
    gender: "Men",
    concentration: "Extrait de Parfum • 28% Oil",
    prices: {
      "30ml": 2400,
      "50ml": 3800,
      "100ml": 6200,
    },
    compareAtPrices: {
      "100ml": 7000,
    },
    rating: 4.8,
    reviewCount: 119,
    inStock: true,
    featured: true,
    bestseller: true,
    badge: "Executive Choice",
    shortDescription:
      "Effortless Pakistani luxury — crisp Italian bergamot and green apple over refined cedarwood and golden musk.",
    description:
      "Designed for the modern gentleman who commands quiet authority from boardroom to evening reception. Janan Gold opens with bright Calabrian bergamot, crisp apple, and aromatic juniper, evolving smoothly into silver birch, dry Atlas cedarwood, and a clean, velvety golden musk base that performs effortlessly even in warm summer heat.",
    seoDescription:
      "Shop Janan Gold Fresh Woody Luxury perfume for men by FA Fragrance Pakistan. Crisp bergamot, cedarwood & golden musk Extrait de Parfum with Rs. 200 nationwide delivery.",
    notes: {
      top: ["Calabrian Bergamot", "Crisp Green Apple", "Pink Pepper"],
      heart: ["Silver Birch", "Atlas Cedarwood", "Clary Sage"],
      base: ["Golden Musk", "Ambroxan", "Oakmoss"],
    },
    performance: {
      longevityLabel: "9–11 Hours",
      longevityScore: 84,
      sillageLabel: "Moderate to Strong",
      sillageScore: 82,
      season: "All Seasons (Spring & Summer Ideal)",
      occasion: "Office, Daily Signature & Daytime Events",
    },
    images: [
      {
        url: "/images/products/janan-gold.jpg",
        alt: "Janan Gold architectural luxury perfume flacon on dark marble by FA Fragrance",
      },
      {
        url: "/images/products/janan-gold-notes.svg",
        alt: "Janan Gold olfactory notes — Bergamot, Cedarwood and Golden Musk",
      },
      {
        url: "/images/products/janan-gold-box.svg",
        alt: "Janan Gold matte obsidian and brushed gold presentation box",
      },
    ],
  },
  {
    id: "faf-005",
    slug: "romantic-coffee",
    name: "Romantic Coffee",
    subtitle: "Velvet Espresso, Rose Petals & Caramel Musk",
    scentTag: "Warm Gourmand",
    scentFamily: "Warm Amber & Coffee",
    gender: "Women",
    concentration: "Extrait de Parfum • 28% Oil",
    prices: {
      "30ml": 2500,
      "50ml": 3900,
      "100ml": 6400,
    },
    rating: 4.8,
    reviewCount: 87,
    inStock: true,
    featured: true,
    badge: "Velvet Gourmand",
    shortDescription:
      "A sensual Parisian café accord of creamy espresso crema, Turkish rose petals, and warm spun vanilla.",
    description:
      "Intimate, cozy, and deeply alluring. Romantic Coffee balances velvety roasted espresso with dewy Turkish rose petals so it feels refined rather than overly sweet. A whisper of whipped vanilla, white musk, and warm cashmere wood wraps around the wearer like an evening cashmere shawl.",
    seoDescription:
      "Discover Romantic Coffee Warm Gourmand perfume by FA Fragrance Pakistan. Espresso, Turkish rose & creamy vanilla Extrait de Parfum in 30ml, 50ml & 100ml.",
    notes: {
      top: ["Fresh Espresso Crema", "Sweet Almond", "Mandarin Zest"],
      heart: ["Turkish Rose", "Jasmine Sambac", "Caramelized Sugar"],
      base: ["Whipped Vanilla", "Cashmere Wood", "White Musk"],
    },
    performance: {
      longevityLabel: "9–10 Hours",
      longevityScore: 85,
      sillageLabel: "Moderate / Intimate Aura",
      sillageScore: 78,
      season: "Autumn, Winter & Evenings",
      occasion: "Romantic Dinners, Gatherings & Everyday Luxury",
    },
    images: [
      {
        url: "/images/products/romantic-coffee-bottle.svg",
        alt: "Romantic Coffee warm espresso glass perfume bottle by FA Fragrance",
      },
      {
        url: "/images/products/romantic-coffee-notes.svg",
        alt: "Romantic Coffee fragrance notes — Espresso, Turkish Rose and Cashmere Wood",
      },
      {
        url: "/images/products/romantic-coffee-box.svg",
        alt: "Romantic Coffee luxury coffret packaging by FA Fragrance",
      },
    ],
  },
  {
    id: "faf-006",
    slug: "sky-blue",
    name: "Sky Blue",
    subtitle: "Sea Salt, Sicilian Citrus & Crisp Driftwood",
    scentTag: "Fresh Aquatic",
    scentFamily: "Fresh & Aquatic",
    gender: "Men",
    concentration: "Extrait de Parfum • 26% Oil",
    prices: {
      "30ml": 2200,
      "50ml": 3500,
      "100ml": 5800,
    },
    rating: 4.8,
    reviewCount: 105,
    inStock: true,
    featured: true,
    badge: "Summer Essential",
    shortDescription:
      "Invigorating Mediterranean sea breeze infused with Sicilian grapefruit, marine accord, and clean amberwood.",
    description:
      "Built to conquer Pakistan's brightest summer days without losing elegance. Sky Blue bursts open with chilled Sicilian grapefruit, mint leaf, and ozonic sea spray. A crisp heart of lavender and mineral marine notes transitions into sun-bleached driftwood and clean ambroxan, keeping you effortlessly fresh from morning commute to late evening.",
    seoDescription:
      "Buy Sky Blue Fresh Aquatic Extrait de Parfum by FA Fragrance Pakistan. Long-lasting summer perfume with Sicilian citrus, marine notes & driftwood.",
    notes: {
      top: ["Sicilian Grapefruit", "Crushed Mint", "Sea Salt Spray"],
      heart: ["Marine Accord", "French Lavender", "Geranium"],
      base: ["Sunlit Driftwood", "Clean Ambroxan", "White Musk"],
    },
    performance: {
      longevityLabel: "8–10 Hours",
      longevityScore: 80,
      sillageLabel: "Crisp & Airy Projection",
      sillageScore: 80,
      season: "Spring & Summer",
      occasion: "Daytime, Office, Travel & Gym-to-Dinner",
    },
    images: [
      {
        url: "/images/products/sky-blue-bottle.svg",
        alt: "Sky Blue sapphire crystal aquatic perfume bottle by FA Fragrance",
      },
      {
        url: "/images/products/sky-blue-notes.svg",
        alt: "Sky Blue olfactory notes — Sicilian Grapefruit, Marine Accord and Driftwood",
      },
      {
        url: "/images/products/sky-blue-box.svg",
        alt: "Sky Blue luxury packaging by FA Fragrance",
      },
    ],
  },
  {
    id: "faf-007",
    slug: "imperial-valley",
    name: "Imperial Valley",
    subtitle: "Tuscan Leather, Davana & Royal Oud",
    scentTag: "Leather & Oud",
    scentFamily: "Oud & Woody",
    gender: "Unisex",
    concentration: "Extrait de Parfum • 32% Oil",
    prices: {
      "30ml": 2900,
      "50ml": 4500,
      "100ml": 7400,
    },
    compareAtPrices: {
      "100ml": 8500,
    },
    rating: 5.0,
    reviewCount: 131,
    inStock: true,
    featured: true,
    bestseller: true,
    badge: "Royal Collection",
    shortDescription:
      "Aristocratic Tuscan suede leather fused with aromatic Sicilian bergamot, white amber, and regal oud.",
    description:
      "Unapologetically royal and unforgettable. Imperial Valley opens with sparkling Sicilian bergamot and pink pepper, immediately revealing a sumptuous core of supple black leather, aromatic rosemary, and white amber. Anchored by noble oud wood and Haitian vetiver, it leaves an unmistakable trail of prestige wherever you walk.",
    seoDescription:
      "Shop Imperial Valley Leather & Oud Extrait de Parfum by FA Fragrance Pakistan. Regal Tuscan leather, bergamot & oud fragrance with nationwide Pakistan shipping.",
    notes: {
      top: ["Sicilian Bergamot", "Pink Pepper", "Davana"],
      heart: ["Supple Leather", "White Amber", "Rosemary"],
      base: ["Royal Oud", "Haitian Vetiver", "Black Musk"],
    },
    performance: {
      longevityLabel: "12–15 Hours",
      longevityScore: 96,
      sillageLabel: "Beast Mode / Sovereign",
      sillageScore: 94,
      season: "All Seasons (Best in Evenings)",
      occasion: "Weddings, VIP Events & Statement Wear",
    },
    images: [
      {
        url: "/images/products/imperial-valley-bottle.svg",
        alt: "Imperial Valley smoked glass leather and oud perfume bottle by FA Fragrance",
      },
      {
        url: "/images/products/imperial-valley-notes.svg",
        alt: "Imperial Valley notes card — Tuscan Leather, White Amber and Royal Oud",
      },
      {
        url: "/images/products/imperial-valley-box.svg",
        alt: "Imperial Valley luxury black and gold gift box by FA Fragrance",
      },
    ],
  },
  {
    id: "faf-008",
    slug: "midnight-9-pm",
    name: "Midnight 9 PM",
    subtitle: "Spiced Apple, Ambergris & Nocturnal Vanilla",
    scentTag: "Sweet Amber Spice",
    scentFamily: "Sweet & Oriental",
    gender: "Men",
    concentration: "Extrait de Parfum • 29% Oil",
    prices: {
      "30ml": 2350,
      "50ml": 3700,
      "100ml": 6100,
    },
    rating: 4.9,
    reviewCount: 156,
    inStock: true,
    featured: true,
    badge: "Nightlife Icon",
    shortDescription:
      "Magnetic after-dark blend of crisp spiced apple, warm cinnamon, orange blossom, and creamy amber vanilla.",
    description:
      "Crafted for the hours after sunset. Midnight 9 PM opens with an energetic burst of caramelized apple, wild lavender, and warm cinnamon bark, softening into luminous orange blossom and lily of the valley. Its addictive dry-down of golden amber, tonka bean, and dark vanilla guarantees head-turning compliments all night long.",
    seoDescription:
      "Order Midnight 9 PM Sweet Amber Spice perfume by FA Fragrance Pakistan. Long-lasting apple, cinnamon & amber vanilla Extrait de Parfum in 30ml, 50ml & 100ml.",
    notes: {
      top: ["Spiced Apple", "Cinnamon Bark", "Wild Lavender"],
      heart: ["Orange Blossom", "Lily of the Valley", "Cardamom"],
      base: ["Warm Amber", "Dark Vanilla", "Tonka Bean"],
    },
    performance: {
      longevityLabel: "10–12 Hours",
      longevityScore: 89,
      sillageLabel: "Strong / Evening Projection",
      sillageScore: 87,
      season: "Autumn, Winter & Night Out",
      occasion: "Nightlife, Parties, Dinners & Date Nights",
    },
    images: [
      {
        url: "/images/products/midnight-9-pm-bottle.svg",
        alt: "Midnight 9 PM nocturnal indigo and gold perfume flacon by FA Fragrance",
      },
      {
        url: "/images/products/midnight-9-pm-notes.svg",
        alt: "Midnight 9 PM notes card — Spiced Apple, Cinnamon and Dark Vanilla",
      },
      {
        url: "/images/products/midnight-9-pm-box.svg",
        alt: "Midnight 9 PM obsidian luxury presentation box by FA Fragrance",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(current: Product, limit = 4): Product[] {
  const sameFamily = products.filter(
    (p) => p.slug !== current.slug && p.scentFamily === current.scentFamily
  );
  const others = products.filter(
    (p) => p.slug !== current.slug && p.scentFamily !== current.scentFamily
  );
  return [...sameFamily, ...others].slice(0, limit);
}
