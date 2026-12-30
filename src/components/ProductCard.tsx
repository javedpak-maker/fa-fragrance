"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { BOTTLE_SIZES, type Product } from "@/data/products";
import { formatPKR } from "@/config/site";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <article className="luxury-card group flex flex-col overflow-hidden rounded-2xl">
      {/* Studio Image Container */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-[#0A0A0C]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]?.url}
          alt={product.images[0]?.alt || product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 flex items-start justify-between gap-2">
          {product.badge ? (
            <span className="rounded-full border border-[#D4AF37]/45 bg-[#0A0A0C]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37] backdrop-blur-sm">
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          <span className="rounded-full border border-white/10 bg-[#0A0A0C]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F2EB]/90 backdrop-blur-sm">
            {product.gender}
          </span>
        </div>

        {/* Bottom Subtle Gradient Overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141418] via-[#141418]/40 to-transparent" />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            {product.scentTag}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F2EB]">
            <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1.5 font-editorial text-2xl font-semibold tracking-wide text-[#F5F2EB] transition-colors hover:text-[#D4AF37]"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A6A095]">
          {product.shortDescription}
        </p>

        {/* Available Bottle Sizes */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {BOTTLE_SIZES.map((sz) => (
            <span
              key={sz}
              className="rounded-md border border-[#D4AF37]/20 bg-[#0A0A0C] px-2 py-0.5 text-[10px] font-medium tracking-wider text-[#A6A095]"
            >
              {sz}
            </span>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-4 flex items-baseline justify-between border-t border-[#D4AF37]/12 pt-4">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A6A095]">
              Starting from
            </span>
            <span className="text-lg font-bold text-[#F5F2EB]">
              {formatPKR(product.prices["30ml"])}
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#A6A095]">
              50ml Best Value
            </span>
            <span className="text-sm font-semibold text-[#D4AF37]">
              {formatPKR(product.prices["50ml"])}
            </span>
          </div>
        </div>

        {/* Dual Action Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <Link
            href={`/product/${product.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D4AF37]/35 bg-transparent px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            View Scent
          </Link>
          <button
            type="button"
            onClick={() => addItem(product, "50ml", 1, true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#D4AF37] px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0C] transition-colors hover:bg-[#E6C65C]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Add 50ml</span>
          </button>
        </div>
      </div>
    </article>
  );
}
