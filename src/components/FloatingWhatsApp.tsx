"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  // Lift slightly on mobile single product pages so it never overlaps the sticky bottom action bar
  const isProductPage = pathname?.startsWith("/product/");

  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${siteConfig.brandName}, I'd like help choosing a perfume.`
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FA Fragrance on WhatsApp"
      className={`fixed right-5 z-40 inline-flex h-14 items-center gap-2.5 rounded-full border border-[#24A368]/60 bg-[#1E8E5A] px-4 text-[#F5F2EB] shadow-[0_8px_30px_rgba(30,142,90,0.42)] transition-all hover:scale-105 hover:bg-[#24A368] sm:px-5 ${
        isProductPage ? "bottom-24 md:bottom-6" : "bottom-6"
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] sm:inline">
        WhatsApp Concierge
      </span>
    </a>
  );
}
