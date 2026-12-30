/**
 * ============================================================================
 * FA FRAGRANCE — CENTRAL BUSINESS & STOREFRONT CONFIGURATION
 * ============================================================================
 * Edit this single file to update your brand logo, WhatsApp number, JazzCash
 * account details, delivery fee, free-shipping threshold, or COD toggle.
 * Changes apply instantly across the entire store, cart, checkout & SEO.
 */

export const siteConfig = {
  // Brand Identity
  brandName: "FA Fragrance",
  brandTagline: "Haute Parfumerie • Extrait de Parfum",
  brandDescription:
    "Discover FA Fragrance — ultra-luxury, long-lasting Extrait de Parfum crafted for Pakistan. Shop signature Oud, Warm Amber, Coffee Gourmand & Fresh Aquatic scents with nationwide delivery.",
  location: "Pakistan",

  // Live Domain URL (used for SEO canonical links, OpenGraph, Sitemap & JSON-LD)
  // Update this to your custom domain once connected on Vercel.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://fa-fragrance.vercel.app",

  // Logo Configuration
  // To use your custom logo image:
  // 1. Place your transparent PNG/SVG logo at: public/logo.png
  // 2. Change `logoPath` below from `null` to `"/logo.png"`
  // When `null`, the store displays a refined brushed-gold "FA FRAGRANCE" monogram.
  logoPath: null as string | null,

  // Contact & WhatsApp Concierge
  phoneDisplay: "+92 321 9329127",
  phoneHref: "tel:+923219329127",
  whatsappNumberInternational: "923219329127", // Digits only, no '+' or spaces
  whatsappBaseUrl: "https://wa.me/923219329127",
  supportHours: "Mon – Sun, 10:00 AM – 11:00 PM PKT",
  email: "concierge@fafragrance.pk",

  // Currency Formatting
  currencyCode: "PKR",
  currencySymbol: "Rs.",

  // Nationwide Pakistan Shipping Rules
  shipping: {
    deliveryFee: 200, // Flat Rs. 200 nationwide delivery across Pakistan
    freeDeliveryThreshold: 5000, // Free delivery on orders Rs. 5,000 and above
    estimatedDaysMajorCities: "2–3 Working Days (Lahore, Karachi, Islamabad, Rawalpindi)",
    estimatedDaysOtherCities: "3–5 Working Days (Nationwide Pakistan)",
  },

  // Payment Configuration (Manual Verification — No Automated Gateway)
  payment: {
    // Primary Method (Default): Manual JazzCash Transfer + WhatsApp Screenshot
    jazzCashTitle: "FA Fragrance",
    jazzCashNumber: "0321-9329127",
    jazzCashInstruction:
      "Transfer the total bill to our JazzCash account, then click the button below to open WhatsApp and attach your payment screenshot. Your order will be processed immediately.",

    // Secondary Method Toggle:
    // Set to `false` to hide Cash on Delivery (COD) at checkout.
    enableCOD: true,
    codNote: "Confirm your order via WhatsApp and pay cash to the rider upon delivery.",
  },

  // Social Links (optional — update with your real handles)
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
} as const;

/** Format a number in PKR, e.g. 4500 -> "Rs. 4,500" */
export function formatPKR(amount: number): string {
  return `${siteConfig.currencySymbol} ${amount.toLocaleString("en-PK")}`;
}

/** Build a pre-filled WhatsApp URL */
export function buildWhatsAppUrl(message: string): string {
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
