import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { products, SCENT_FAMILIES } from "@/data/products";
import { buildWhatsAppUrl, formatPKR, siteConfig } from "@/config/site";
import { ProductCard } from "@/components/ProductCard";
import { FadeIn } from "@/components/MotionWrapper";

const REVIEWS = [
  {
    name: "Hamza Tariq",
    city: "Lahore",
    scent: "Black Oud (100ml)",
    quote:
      "I wore Black Oud to a walima in DHA and still smelled it on my sherwani two days later. Easily rivals international niche bottles costing 5x more.",
  },
  {
    name: "Ayesha Siddiqui",
    city: "Islamabad",
    scent: "Khamrah Qahwa (50ml)",
    quote:
      "The roasted coffee and spiced vanilla dry-down is intoxicating. Paid via JazzCash, shared the screenshot on WhatsApp, and got my parcel in 48 hours.",
  },
  {
    name: "Bilal Ahmed",
    city: "Karachi",
    scent: "Imperial Valley (50ml)",
    quote:
      "Unbelievable projection even in Karachi humidity. The leather and oud balance feels genuinely royal, and the obsidian gift box is stunning.",
  },
];

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${siteConfig.brandName}, I'd like your help selecting a signature perfume.`
  );

  return (
    <>
      {/* 1. FULL-BLEED LUXURY HERO SECTION */}
      <section className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-[#D4AF37]/15 bg-[#0A0A0C]">
        {/* Hero Background Image */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero.jpg"
            alt="FA Fragrance signature dark glass perfume flacon with brushed champagne gold cap"
            className="h-full w-full object-cover object-center opacity-55 sm:opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/85 to-[#0A0A0C]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-[#0A0A0C]/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#141418]/80 px-4 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Haute Parfumerie &bull; Pakistan
              </span>
            </div>

            <h1 className="mt-6 font-editorial text-5xl leading-[1.05] font-semibold tracking-tight text-[#F5F2EB] sm:text-6xl lg:text-7xl">
              Sovereign Scents,{" "}
              <span className="text-gold-gradient italic">Crafted to Linger.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A6A095] sm:text-lg">
              High-concentration Extrait de Parfum oils inspired by Arabian oud
              heritage and Parisian perfumery. Engineered for 10–14+ hour
              longevity across Pakistan.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/shop"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-8 text-xs font-bold uppercase tracking-[0.22em] text-[#0A0A0C] shadow-[0_0_30px_rgba(212,175,55,0.28)] transition-all hover:bg-[#E6C65C]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-[#1E8E5A]/70 bg-[#1E8E5A]/20 px-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F2EB] backdrop-blur-sm transition-colors hover:bg-[#1E8E5A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#D4AF37]/15 pt-6 text-xs text-[#A6A095]">
              <div>
                <span className="block font-editorial text-2xl font-semibold text-[#F5F2EB]">
                  28–32%
                </span>
                <span>Extrait Oil Concentration</span>
              </div>
              <div className="h-8 w-[1px] bg-[#D4AF37]/20" />
              <div>
                <span className="block font-editorial text-2xl font-semibold text-[#F5F2EB]">
                  4.9 / 5
                </span>
                <span>Verified Pakistan Reviews</span>
              </div>
              <div className="h-8 w-[1px] bg-[#D4AF37]/20" />
              <div>
                <span className="block font-editorial text-2xl font-semibold text-[#D4AF37]">
                  Free Delivery
                </span>
                <span>Orders Rs. 5,000+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section
        aria-label="Store Guarantees"
        className="border-b border-[#D4AF37]/15 bg-[#111115]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#141418] text-[#D4AF37]">
              <Droplets className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F5F2EB]">
                Long-Lasting Extrait Oils
              </p>
              <p className="text-xs text-[#A6A095]">
                10–14+ hours wear on skin &amp; fabric
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#141418] text-[#D4AF37]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F5F2EB]">
                Flat {formatPKR(siteConfig.shipping.deliveryFee)} Delivery
              </p>
              <p className="text-xs text-[#A6A095]">
                Free over {formatPKR(siteConfig.shipping.freeDeliveryThreshold)} nationwide
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#1E8E5A]/40 bg-[#141418] text-[#24A368]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F5F2EB]">
                Direct WhatsApp Support
              </p>
              <p className="text-xs text-[#A6A095]">
                {siteConfig.phoneDisplay} &bull; Real human help
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/25 bg-[#141418] text-[#D4AF37]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F5F2EB]">
                Instant JazzCash Verification
              </p>
              <p className="text-xs text-[#A6A095]">
                Priority dispatch{siteConfig.payment.enableCOD ? " • COD also available" : ""}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED BESTSELLERS GRID */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                The Private Collection
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
                Signature Fragrances
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] transition-colors hover:text-[#E6C65C]"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <FadeIn key={product.id} delay={Math.min(index * 0.05, 0.25)}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 4. BROWSE BY SCENT FAMILY */}
      <section className="border-y border-[#D4AF37]/15 bg-[#0E0E12] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Olfactory Worlds
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
                Browse by Scent Family
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#A6A095]">
                Whether you command a room with dark Cambodian oud or prefer
                luminous Mediterranean freshness, discover your signature accord.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SCENT_FAMILIES.map((family, idx) => (
              <FadeIn key={family.name} delay={idx * 0.06}>
                <Link
                  href={`/shop?family=${encodeURIComponent(family.name)}`}
                  className="luxury-card group flex h-full flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <span
                      className="inline-block h-1.5 w-10 rounded-full"
                      style={{ backgroundColor: family.accent }}
                    />
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                      {family.tagline}
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl font-semibold text-[#F5F2EB] transition-colors group-hover:text-[#D4AF37]">
                      {family.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A6A095]">
                      {family.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F2EB] transition-colors group-hover:text-[#D4AF37]">
                    <span>Explore Notes</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW TO ORDER IN 3 SIMPLE STEPS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              Seamless Concierge Checkout
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
              How to Order in 3 Simple Steps
            </h2>
          </div>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Select Your Perfume",
              desc: "Choose your signature scent and preferred bottle size (30ml, 50ml, or 100ml) and add it to your bag.",
            },
            {
              step: "02",
              title: "Pay via JazzCash (or COD)",
              desc: `Transfer the total to our official JazzCash account (${siteConfig.payment.jazzCashNumber}) for priority dispatch, or select Cash on Delivery.`,
            },
            {
              step: "03",
              title: "Share Screenshot on WhatsApp",
              desc: "Tap Confirm Order to open WhatsApp with your pre-filled order summary, attach your screenshot, and receive instant dispatch confirmation.",
            },
          ].map((item, idx) => (
            <FadeIn key={item.step} delay={idx * 0.08}>
              <div className="luxury-card relative h-full rounded-2xl p-8">
                <span className="font-editorial text-5xl font-semibold text-[#D4AF37]/30">
                  {item.step}
                </span>
                <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#F5F2EB]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A095]">
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="border-t border-[#D4AF37]/15 bg-[#0E0E12] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Client Impressions
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
                Trusted Across Pakistan
              </h2>
            </div>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review, idx) => (
              <FadeIn key={review.name} delay={idx * 0.08}>
                <article className="luxury-card flex h-full flex-col justify-between rounded-2xl p-7">
                  <div>
                    <div className="flex items-center gap-1 text-[#D4AF37]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                        />
                      ))}
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#F5F2EB]/90">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#D4AF37]/15 pt-4">
                    <p className="font-editorial text-xl font-semibold text-[#F5F2EB]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#A6A095]">
                      {review.city} &bull;{" "}
                      <span className="text-[#D4AF37]">{review.scent}</span>
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
