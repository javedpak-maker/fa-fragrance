import React from "react";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  if (siteConfig.logoPath) {
    return (
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.logoPath}
          alt={siteConfig.brandName}
          className={compact ? "h-8 w-auto object-contain" : "h-10 w-auto object-contain"}
        />
      </div>
    );
  }

  return (
    <div className="group flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/50 bg-gradient-to-br from-[#1C1A14] via-[#121216] to-[#0A0A0C] shadow-inner transition-colors group-hover:border-[#E6C65C]">
        <span className="font-editorial text-lg font-semibold tracking-[0.14em] text-gold-gradient">
          FA
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-editorial text-xl font-semibold tracking-[0.22em] text-[#F5F2EB] sm:text-2xl">
          FA FRAGRANCE
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-[#D4AF37]/85">
            Haute Parfumerie
          </span>
        )}
      </div>
    </div>
  );
}
