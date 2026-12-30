import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SCENT_FAMILIES } from "@/data/products";
import { buildWhatsAppUrl, formatPKR, siteConfig } from "@/config/site";

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${siteConfig.brandName}, I have a question about your perfume collection.`
  );

  return (
    <footer className="border-t border-[#D4AF37]/18 bg-[#070709] text-[#A6A095]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#A6A095]">
              Haute Parfumerie crafted for Pakistan. High-concentration Extrait de
              Parfum oils engineered for unforgettable projection and 10–14+ hour
              longevity.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1E8E5A] px-4 text-xs font-semibold text-[#F5F2EB] transition-colors hover:bg-[#24A368]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Order</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/30 px-4 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>Call Us</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Boutique
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#F5F2EB]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="transition-colors hover:text-[#F5F2EB]">
                  Shop All Fragrances
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#F5F2EB]">
                  Our Craft & Story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#F5F2EB]">
                  Contact & FAQs
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="transition-colors hover:text-[#F5F2EB]">
                  Checkout & JazzCash Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Scent Families */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Scent Families
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SCENT_FAMILIES.map((family) => (
                <li key={family.name}>
                  <Link
                    href={`/shop?family=${encodeURIComponent(family.name)}`}
                    className="transition-colors hover:text-[#F5F2EB]"
                  >
                    {family.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Concierge & Shipping */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Concierge & Delivery
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div>
                  <a
                    href={siteConfig.phoneHref}
                    className="font-medium text-[#F5F2EB] hover:text-[#D4AF37]"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#A6A095]">{siteConfig.supportHours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-medium text-[#F5F2EB]">
                    JazzCash: {siteConfig.payment.jazzCashNumber}
                  </p>
                  <p className="text-xs text-[#A6A095]">
                    Title: {siteConfig.payment.jazzCashTitle}
                    {siteConfig.payment.enableCOD ? " • COD Available" : ""}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-medium text-[#F5F2EB]">Nationwide Pakistan</p>
                  <p className="text-xs text-[#A6A095]">
                    Flat {formatPKR(siteConfig.shipping.deliveryFee)} • Free above{" "}
                    {formatPKR(siteConfig.shipping.freeDeliveryThreshold)}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#D4AF37]/12 pt-8 text-xs text-[#A6A095] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="tracking-wider">
            Crafted for Luxury Fragrance Lovers Across Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
