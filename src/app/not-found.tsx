import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
        404 &bull; Boutique Page Not Found
      </p>
      <h1 className="mt-3 font-editorial text-5xl font-semibold text-[#F5F2EB]">
        This Scent Has Vanished
      </h1>
      <p className="mt-4 text-sm text-[#A6A095]">
        The page or fragrance you are looking for could not be found. Explore
        our full Extrait de Parfum collection instead.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] transition-colors hover:bg-[#E6C65C]"
      >
        <span>Explore Collection</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
