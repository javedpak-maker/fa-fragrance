"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  Flame,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Wind,
} from "lucide-react";
import {
  BOTTLE_SIZES,
  type BottleSize,
  type Product,
} from "@/data/products";
import { buildWhatsAppUrl, formatPKR, siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<BottleSize>("50ml");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const currentPrice = product.prices[selectedSize];
  const compareAtPrice = product.compareAtPrices?.[selectedSize];
  const qualifiesFreeDelivery =
    currentPrice >= siteConfig.shipping.freeDeliveryThreshold;

  const instantWhatsAppMessage = [
    `Assalam-o-Alaikum ${siteConfig.brandName}!`,
    `I would like to order:`,
    `• Perfume: ${product.name}`,
    `• Size: ${selectedSize}`,
    `• Price: ${formatPKR(currentPrice)}`,
    `• Delivery: ${
      qualifiesFreeDelivery
        ? "FREE Nationwide Delivery"
        : formatPKR(siteConfig.shipping.deliveryFee)
    }`,
    ``,
    `Please confirm availability and JazzCash / delivery details.`,
  ].join("\n");

  const instantWhatsAppUrl = buildWhatsAppUrl(instantWhatsAppMessage);

  return (
    <div className="pb-24 md:pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#A6A095]"
        >
          <Link href="/" className="transition-colors hover:text-[#D4AF37]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]/50" />
          <Link href="/shop" className="transition-colors hover:text-[#D4AF37]">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]/50" />
          <span className="font-medium text-[#F5F2EB]">{product.name}</span>
        </nav>

        {/* Main 2-Column Luxury Product Showcase */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#141418]">
              <div className="relative aspect-[4/5] w-full bg-[#0A0A0C]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.images[activeImageIndex]?.url}
                  alt={product.images[activeImageIndex]?.alt || product.name}
                  className="h-full w-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/50 bg-[#0A0A0C]/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] backdrop-blur-sm">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            {/* Clickable Thumbnails */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`overflow-hidden rounded-xl border bg-[#141418] transition-all ${
                    activeImageIndex === idx
                      ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/40"
                      : "border-[#D4AF37]/15 opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="aspect-[4/5] w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details, Size Selector, Pyramid & Dual CTAs */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                {product.scentTag}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#A6A095]">
                {product.gender} &bull; {product.concentration}
              </span>
            </div>

            <h1 className="mt-4 font-editorial text-4xl font-semibold tracking-tight text-[#F5F2EB] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-1.5 font-editorial text-xl text-[#D4AF37]/90 italic">
              {product.subtitle}
            </p>

            {/* Rating & Stock Status */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-[#D4AF37]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                    />
                  ))}
                </div>
                <span className="font-semibold text-[#F5F2EB]">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[#A6A095]">
                  ({product.reviewCount} reviews)
                </span>
              </div>
              <span className="h-3.5 w-[1px] bg-[#D4AF37]/25" />
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#24A368]">
                <CheckCircle2 className="h-4 w-4" />
                {product.inStock ? "In Stock • Ready to Dispatch" : "Out of Stock"}
              </span>
            </div>

            {/* Dynamic Price */}
            <div className="mt-6 flex items-baseline gap-3 border-y border-[#D4AF37]/15 py-5">
              <span className="text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-4xl">
                {formatPKR(currentPrice)}
              </span>
              {compareAtPrice && compareAtPrice > currentPrice && (
                <span className="text-base text-[#A6A095] line-through">
                  {formatPKR(compareAtPrice)}
                </span>
              )}
              <span className="ml-auto rounded-full bg-[#141418] px-3 py-1 text-xs font-medium text-[#D4AF37] border border-[#D4AF37]/25">
                {qualifiesFreeDelivery
                  ? "Qualifies for FREE Delivery"
                  : `+ ${formatPKR(siteConfig.shipping.deliveryFee)} Delivery`}
              </span>
            </div>

            {/* Bottle Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F2EB]">
                  Select Bottle Size
                </label>
                <span className="text-xs text-[#A6A095]">
                  Selected: <strong className="text-[#D4AF37]">{selectedSize}</strong>
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {BOTTLE_SIZES.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`flex min-h-[64px] flex-col items-center justify-center rounded-xl border px-3 py-2.5 transition-all ${
                        isSelected
                          ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5F2EB] shadow-[0_0_20px_rgba(212,175,55,0.16)]"
                          : "border-[#D4AF37]/20 bg-[#141418] text-[#A6A095] hover:border-[#D4AF37]/50 hover:text-[#F5F2EB]"
                      }`}
                    >
                      <span className="text-sm font-bold tracking-wider">
                        {size}
                      </span>
                      <span
                        className={`mt-0.5 text-xs ${
                          isSelected ? "text-[#D4AF37]" : "text-[#A6A095]"
                        }`}
                      >
                        {formatPKR(product.prices[size])}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dual Conversion CTAs */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => addItem(product, selectedSize, 1, true)}
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-6 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] shadow-[0_0_25px_rgba(212,175,55,0.22)] transition-colors hover:bg-[#E6C65C]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Bag</span>
              </button>

              <a
                href={instantWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#1E8E5A] px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F5F2EB] transition-colors hover:bg-[#24A368]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Quick Trust Highlights */}
            <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[#D4AF37]/15 bg-[#141418] p-4 text-xs text-[#A6A095]">
              <div className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  Free delivery over{" "}
                  {formatPKR(siteConfig.shipping.freeDeliveryThreshold)}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  JazzCash Priority{siteConfig.payment.enableCOD ? " & COD" : ""}
                </span>
              </div>
            </div>

            {/* Editorial Description */}
            <p className="mt-6 text-sm leading-relaxed text-[#A6A095]">
              {product.description}
            </p>

            {/* Olfactory Notes Pyramid */}
            <section
              aria-label="Olfactory Notes Pyramid"
              className="mt-8 rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#F5F2EB]">
                  Olfactory Notes Pyramid
                </h2>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-[#D4AF37]/12 bg-[#0E0E12] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                    Top Notes &bull; First Impression
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.notes.top.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#D4AF37]/25 bg-[#141418] px-3 py-1 text-xs text-[#F5F2EB]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#D4AF37]/15 bg-[#0E0E12] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                    Heart Notes &bull; The Core
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.notes.heart.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#D4AF37]/25 bg-[#141418] px-3 py-1 text-xs text-[#F5F2EB]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0E0E12] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                    Base Notes &bull; Lasting Dry-Down
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.notes.base.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#D4AF37]/25 bg-[#141418] px-3 py-1 text-xs text-[#F5F2EB]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Performance Bars (Longevity & Sillage) */}
            <section
              aria-label="Fragrance Performance"
              className="mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6"
            >
              <h2 className="font-editorial text-2xl font-semibold text-[#F5F2EB]">
                Performance &amp; Wearability
              </h2>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-[#F5F2EB]">
                      <Clock className="h-4 w-4 text-[#D4AF37]" />
                      Longevity
                    </span>
                    <span className="font-semibold text-[#D4AF37]">
                      {product.performance.longevityLabel}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#0A0A0C]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#B88C24] to-[#E6C65C]"
                      style={{ width: `${product.performance.longevityScore}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-[#F5F2EB]">
                      <Wind className="h-4 w-4 text-[#D4AF37]" />
                      Sillage / Projection
                    </span>
                    <span className="font-semibold text-[#D4AF37]">
                      {product.performance.sillageLabel}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#0A0A0C]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#B88C24] to-[#E6C65C]"
                      style={{ width: `${product.performance.sillageScore}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-[#D4AF37]/12 pt-4 text-xs sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <div>
                      <span className="block text-[#A6A095]">Ideal Season</span>
                      <span className="font-medium text-[#F5F2EB]">
                        {product.performance.season}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <div>
                      <span className="block text-[#A6A095]">Best Occasion</span>
                      <span className="font-medium text-[#F5F2EB]">
                        {product.performance.occasion}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Related Perfumes Grid */}
        <section className="mt-20 border-t border-[#D4AF37]/15 pt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Complete Your Wardrobe
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
                You May Also Desire
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] hover:text-[#E6C65C]"
            >
              View All
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Thumb-Friendly Sticky Mobile Bottom Action Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#D4AF37]/25 bg-[#0A0A0C]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2.5">
          <div className="min-w-0">
            <span className="block truncate text-[10px] uppercase tracking-[0.16em] text-[#A6A095]">
              {product.name} • {selectedSize}
            </span>
            <span className="text-base font-bold text-[#D4AF37]">
              {formatPKR(currentPrice)}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => addItem(product, selectedSize, 1, true)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#D4AF37] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0C]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
            <a
              href={instantWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#1E8E5A] px-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F5F2EB]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
