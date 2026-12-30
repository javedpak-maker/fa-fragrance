import React from "react";
import type { Metadata } from "next";
import {
  Clock,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { buildWhatsAppUrl, formatPKR, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact & FAQs",
  description: `Contact ${siteConfig.brandName} Pakistan via WhatsApp or Phone (${siteConfig.phoneDisplay}). View nationwide delivery timelines, JazzCash payment steps, and FAQs.`,
  alternates: {
    canonical: `${siteConfig.siteUrl}/contact`,
  },
};

const FAQS = [
  {
    q: "How do I pay using JazzCash?",
    a: `At checkout, select "JazzCash Transfer + WhatsApp Screenshot" (recommended for priority dispatch). Transfer your total bill to ${siteConfig.payment.jazzCashTitle} (${siteConfig.payment.jazzCashNumber}), then click "Confirm Order & Send on WhatsApp" and attach your payment screenshot.`,
  },
  {
    q: "Is Cash on Delivery (COD) available across Pakistan?",
    a: siteConfig.payment.enableCOD
      ? "Yes, Cash on Delivery is available across Pakistan. Simply select COD at checkout and send the pre-filled confirmation message on WhatsApp."
      : "Currently we accept advance JazzCash transfer with instant WhatsApp screenshot verification for fastest priority dispatch.",
  },
  {
    q: "What are the delivery charges and delivery timeline?",
    a: `We offer flat ${formatPKR(
      siteConfig.shipping.deliveryFee
    )} delivery nationwide across Pakistan, and FREE delivery on all orders of ${formatPKR(
      siteConfig.shipping.freeDeliveryThreshold
    )} or above. Major cities (Lahore, Karachi, Islamabad, Rawalpindi) receive orders in 2–3 working days; other cities in 3–5 working days.`,
  },
  {
    q: "How long do FA Fragrance perfumes last?",
    a: "All FA Fragrance scents are crafted at Extrait de Parfum concentration (26%–32% oil), delivering 8–14+ hours of longevity depending on the fragrance family, skin chemistry, and weather.",
  },
  {
    q: "Can I order a smaller bottle to test a fragrance first?",
    a: "Absolutely! Every signature scent in our catalog is available in 30ml, 50ml, and 100ml flacons so you can explore our collection effortlessly.",
  },
];

export default function ContactPage() {
  const waUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${siteConfig.brandName}, I need assistance with my order.`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#D4AF37]/15 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
          Direct Concierge
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
          Contact FA Fragrance
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#A6A095]">
          Have a question about fragrance notes, gift recommendations, JazzCash
          verification, or parcel tracking? Reach our team directly by WhatsApp
          or phone.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="luxury-card flex flex-col justify-between rounded-2xl p-7">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#1E8E5A]/40 bg-[#1E8E5A]/15 text-[#24A368]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-editorial text-2xl font-semibold text-[#F5F2EB]">
              WhatsApp Concierge
            </h2>
            <p className="mt-2 text-sm text-[#A6A095]">
              Fastest way to order, share JazzCash screenshots, or get
              personalized scent advice.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1E8E5A] px-5 text-xs font-bold uppercase tracking-[0.16em] text-[#F5F2EB] transition-colors hover:bg-[#24A368]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="luxury-card flex flex-col justify-between rounded-2xl p-7">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0A0C] text-[#D4AF37]">
              <Phone className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-editorial text-2xl font-semibold text-[#F5F2EB]">
              Direct Phone Line
            </h2>
            <p className="mt-2 text-sm text-[#A6A095]">
              Speak directly with our boutique team for urgent orders or bulk
              wedding gifts.
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs text-[#A6A095]">
              <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
              {siteConfig.supportHours}
            </p>
          </div>
          <a
            href={siteConfig.phoneHref}
            className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 px-5 text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0A0A0C]"
          >
            <Phone className="h-4 w-4" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>

        <div className="luxury-card flex flex-col justify-between rounded-2xl p-7">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0A0C] text-[#D4AF37]">
              <Truck className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-editorial text-2xl font-semibold text-[#F5F2EB]">
              Pakistan Delivery
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A6A095]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                <span>{siteConfig.shipping.estimatedDaysMajorCities}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                <span>{siteConfig.shipping.estimatedDaysOtherCities}</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                <span>
                  Flat {formatPKR(siteConfig.shipping.deliveryFee)} &bull; FREE
                  over {formatPKR(siteConfig.shipping.freeDeliveryThreshold)}
                </span>
              </li>
            </ul>
          </div>
          <div className="mt-6 rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] px-4 py-3 text-xs">
            <span className="text-[#A6A095]">Official JazzCash: </span>
            <strong className="text-[#D4AF37]">
              {siteConfig.payment.jazzCashNumber}
            </strong>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <section className="mt-16">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-5 w-5 text-[#D4AF37]" />
          <h2 className="font-editorial text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FAQS.map((faq) => (
            <article
              key={faq.q}
              className="luxury-card rounded-2xl p-6"
            >
              <h3 className="font-editorial text-2xl font-semibold text-[#F5F2EB]">
                {faq.q}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A6A095]">
                {faq.a}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
