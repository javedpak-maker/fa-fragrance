import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Droplets,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl, formatPKR, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Craft & Story",
  description: `Discover the story behind ${siteConfig.brandName} — ultra-luxury Extrait de Parfum oils blended for Pakistan's climate with 10–14+ hour longevity.`,
  alternates: {
    canonical: `${siteConfig.siteUrl}/about`,
  },
};

export default function AboutPage() {
  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${siteConfig.brandName}, I'd love to learn more about your perfumes.`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Editorial Hero */}
      <section className="grid grid-cols-1 items-center gap-12 border-b border-[#D4AF37]/15 pb-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
            The House of FA Fragrance
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-[#F5F2EB] sm:text-5xl lg:text-6xl">
            Where Arabian Oud Meets{" "}
            <span className="text-gold-gradient italic">Parisian Precision.</span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#A6A095]">
            FA Fragrance was born in Pakistan with a single conviction: true
            luxury perfumery should not vanish after two hours in the sun, nor
            should it require paying exorbitant designer markups for diluted
            formulas.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#A6A095]">
            Every flacon in our vault is macerated at high{" "}
            <strong className="text-[#F5F2EB]">Extrait de Parfum (26%–32%)</strong>{" "}
            oil concentration using fine aromatic essences—aged Cambodian oud,
            Omani frankincense, roasted Arabica coffee, Sicilian citrus, and
            supple Tuscan leather accords—so your signature trail lasts from
            morning gatherings well into the night.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/shop"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] transition-colors hover:bg-[#E6C65C]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1E8E5A] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EB] transition-colors hover:bg-[#24A368]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#141418]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/janan-gold.jpg"
              alt="FA Fragrance signature architectural bottle on dark marble"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: Droplets,
              title: "Extrait Concentration",
              desc: "Blended at 26%–32% pure fragrance oil concentration for remarkable longevity on skin and clothing in Pakistani weather.",
            },
            {
              icon: Sparkles,
              title: "Small-Batch Maceration",
              desc: "Each batch is rested in dark glass vessels to allow top, heart, and base notes to harmonize into a smooth, rich opening.",
            },
            {
              icon: Award,
              title: "Luxury Presentation",
              desc: "Housed in heavy glass flacons with brushed-gold accents and shock-protected velvet presentation coffrets—ready for gifting.",
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="luxury-card rounded-2xl p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0A0C] text-[#D4AF37]">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-editorial text-2xl font-semibold text-[#F5F2EB]">
                {pillar.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A6A095]">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Concierge CTA Box */}
      <section className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-8 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              <ShieldCheck className="h-4 w-4" />
              <span>Personal Fragrance Consultation</span>
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#F5F2EB]">
              Need help choosing your signature scent?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#A6A095]">
              Tell us the occasions, seasons, or notes you love on WhatsApp and
              our concierge will curate a tailored recommendation. Nationwide
              delivery is flat {formatPKR(siteConfig.shipping.deliveryFee)} (FREE
              above {formatPKR(siteConfig.shipping.freeDeliveryThreshold)}).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D4AF37]/35 px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EB] hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1E8E5A] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EB] hover:bg-[#24A368]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Message Now</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
