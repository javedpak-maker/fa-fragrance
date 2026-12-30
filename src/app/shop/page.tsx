import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shop Luxury Perfumes in Pakistan",
  description:
    "Browse the complete FA Fragrance Extrait de Parfum collection. Filter by Oud & Woody, Warm Amber & Coffee, Fresh & Aquatic, and Sweet & Oriental scents.",
  alternates: {
    canonical: `${siteConfig.siteUrl}/shop`,
  },
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-[#A6A095]">
          Loading FA Fragrance collection...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
