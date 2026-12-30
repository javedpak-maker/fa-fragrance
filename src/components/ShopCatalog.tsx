"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  products,
  SCENT_FAMILIES,
  type GenderCategory,
  type ScentFamily,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc";

const GENDERS: ("All" | GenderCategory)[] = ["All", "Men", "Women", "Unisex"];

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const initialFamily = searchParams.get("family") as ScentFamily | null;
  const validInitialFamily = SCENT_FAMILIES.some(
    (f) => f.name === initialFamily
  )
    ? (initialFamily as ScentFamily)
    : "All";

  const [query, setQuery] = useState("");
  const [selectedFamily, setSelectedFamily] = useState<"All" | ScentFamily>(
    validInitialFamily
  );
  const [selectedGender, setSelectedGender] = useState<"All" | GenderCategory>(
    "All"
  );
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedFamily !== "All" && product.scentFamily !== selectedFamily) {
        return false;
      }
      if (selectedGender !== "All" && product.gender !== selectedGender) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.subtitle,
          product.scentTag,
          product.scentFamily,
          product.shortDescription,
          ...product.notes.top,
          ...product.notes.heart,
          ...product.notes.base,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.prices["50ml"] - b.prices["50ml"]);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.prices["50ml"] - a.prices["50ml"]);
    }
    return list;
  }, [query, selectedFamily, selectedGender, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setSelectedFamily("All");
    setSelectedGender("All");
    setSortBy("featured");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-[#D4AF37]/15 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
          Extrait de Parfum Collection
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
          The FA Fragrance Vault
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#A6A095]">
          Explore all 8 signature fragrances available in 30ml, 50ml, and 100ml
          flacons. Filter by scent family, gender, or search by specific notes
          like Oud, Coffee, Vanilla, or Amber.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-8 space-y-5 rounded-2xl border border-[#D4AF37]/18 bg-[#141418] p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Search Input */}
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#A6A095]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by perfume or note (e.g. Oud, Coffee, Vanilla)..."
              aria-label="Search perfumes"
              className="h-12 w-full rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] pr-4 pl-11 text-sm text-[#F5F2EB] placeholder-[#A6A095]/70 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          {/* Gender Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto md:col-span-4">
            {GENDERS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGender(g)}
                className={`min-h-[44px] flex-1 rounded-xl border px-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  selectedGender === g
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0C]"
                    : "border-[#D4AF37]/20 bg-[#0A0A0C] text-[#A6A095] hover:border-[#D4AF37]/50 hover:text-[#F5F2EB]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="relative md:col-span-3">
            <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort fragrances"
              className="h-12 w-full appearance-none rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] pr-4 pl-10 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Scent Family Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#D4AF37]/12 pt-4">
          <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A6A095]">
            Scent Family:
          </span>
          <button
            type="button"
            onClick={() => setSelectedFamily("All")}
            className={`min-h-[38px] rounded-full border px-4 text-xs font-medium transition-colors ${
              selectedFamily === "All"
                ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                : "border-[#D4AF37]/20 bg-[#0A0A0C] text-[#A6A095] hover:text-[#F5F2EB]"
            }`}
          >
            All Scents
          </button>
          {SCENT_FAMILIES.map((fam) => (
            <button
              key={fam.name}
              type="button"
              onClick={() => setSelectedFamily(fam.name)}
              className={`min-h-[38px] rounded-full border px-4 text-xs font-medium transition-colors ${
                selectedFamily === fam.name
                  ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                  : "border-[#D4AF37]/20 bg-[#0A0A0C] text-[#A6A095] hover:text-[#F5F2EB]"
              }`}
            >
              {fam.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#A6A095]">
        <p>
          Showing{" "}
          <strong className="text-[#F5F2EB]">{filteredProducts.length}</strong> of{" "}
          {products.length} signature fragrances
        </p>
        {(query || selectedFamily !== "All" || selectedGender !== "All" || sortBy !== "featured") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-[#D4AF37] hover:text-[#E6C65C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Product Grid or Clean Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/18 bg-[#141418] px-6 py-20 text-center">
          <p className="font-editorial text-3xl font-semibold text-[#F5F2EB]">
            No matching fragrances found
          </p>
          <p className="mt-2 max-w-md text-sm text-[#A6A095]">
            Try clearing your search or switching to another scent family to
            explore our full luxury collection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] transition-colors hover:bg-[#E6C65C]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
