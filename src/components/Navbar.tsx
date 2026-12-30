"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl, formatPKR, siteConfig } from "@/config/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Collection" },
  { href: "/about", label: "Our Craft" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, isMounted, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const conciergeUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${siteConfig.brandName}, I'd love a personalized perfume recommendation.`
  );

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Luxury Announcement Strip */}
      <div className="border-b border-[#D4AF37]/15 bg-[#111115] px-4 py-2 text-center text-[11px] font-medium tracking-[0.14em] text-[#A6A095] sm:text-xs">
        <span className="text-[#D4AF37]">FREE DELIVERY</span> ON ORDERS ABOVE{" "}
        <span className="text-[#F5F2EB]">
          {formatPKR(siteConfig.shipping.freeDeliveryThreshold)}
        </span>{" "}
        <span className="hidden sm:inline">
          &nbsp;•&nbsp; FLAT {formatPKR(siteConfig.shipping.deliveryFee)} NATIONWIDE PAKISTAN
        </span>
      </div>

      {/* Main Glassmorphic Nav */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-[#D4AF37]/18 bg-[#0A0A0C]/85 backdrop-blur-md"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Monogram */}
          <Link
            href="/"
            aria-label={`${siteConfig.brandName} Home`}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "text-[#D4AF37]"
                      : "text-[#F5F2EB]/85 hover:text-[#D4AF37]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#D4AF37]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={conciergeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden h-11 items-center gap-2 rounded-full border border-[#1E8E5A]/50 bg-[#1E8E5A]/15 px-4 text-xs font-medium tracking-wider text-[#F5F2EB] transition-colors hover:border-[#24A368] hover:bg-[#1E8E5A] lg:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open Shopping Bag"
              className="relative inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#141418] px-3.5 text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden text-xs font-medium uppercase tracking-[0.16em] sm:inline">
                Bag
              </span>
              {isMounted && itemCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D4AF37] px-1.5 text-[11px] font-bold text-[#0A0A0C]">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle (44x44 touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#141418] text-[#F5F2EB] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#D4AF37]/15 bg-[#0E0E12] px-4 pt-4 pb-6 md:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-lg px-4 text-sm font-medium uppercase tracking-[0.18em] ${
                      isActive
                        ? "bg-[#D4AF37]/12 text-[#D4AF37]"
                        : "text-[#F5F2EB] hover:bg-[#141418]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={conciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1E8E5A] px-4 text-sm font-semibold text-[#F5F2EB] transition-colors hover:bg-[#24A368]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Concierge ({siteConfig.phoneDisplay})</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
