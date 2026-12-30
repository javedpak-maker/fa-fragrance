"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { useCart, type CartItem } from "@/context/CartContext";
import { buildWhatsAppUrl, formatPKR, siteConfig } from "@/config/site";

type PaymentMethod = "jazzcash" | "cod";

interface FormState {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  note: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  city?: string;
  address?: string;
}

interface ConfirmedOrder {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  customer: FormState;
  paymentMethod: PaymentMethod;
  whatsappUrl: string;
}

function generateOrderId(): string {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `FAF-${year}-${randomDigits}`;
}

export function CheckoutClient() {
  const {
    items,
    isMounted,
    subtotal,
    deliveryFee,
    grandTotal,
    isFreeDelivery,
    clearCart,
    showToast,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("jazzcash");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    city: "",
    address: "",
    note: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  const handleCopyJazzCash = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.payment.jazzCashNumber);
      setCopied(true);
      showToast(`Copied JazzCash number: ${siteConfig.payment.jazzCashNumber}`);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast(`JazzCash Number: ${siteConfig.payment.jazzCashNumber}`);
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      nextErrors.phone = "Please enter a valid Pakistani mobile / WhatsApp number.";
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = "Please enter your delivery city.";
    }
    if (form.address.trim().length < 8) {
      nextErrors.address = "Please enter your complete street/house delivery address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const orderId = generateOrderId();
    const itemLines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.size}) x${item.quantity} — ${formatPKR(
          item.price * item.quantity
        )}`
    );

    const paymentLine =
      paymentMethod === "jazzcash"
        ? "Payment: JazzCash Transfer — Sharing payment screenshot now"
        : "Payment: Cash on Delivery";

    const messageLines = [
      `*NEW ORDER — ${siteConfig.brandName.toUpperCase()}*`,
      `Order ID: *${orderId}*`,
      ``,
      `*Items Ordered:*`,
      ...itemLines,
      ``,
      `Subtotal: ${formatPKR(subtotal)}`,
      `Delivery Fee: ${isFreeDelivery ? "FREE" : formatPKR(deliveryFee)}`,
      `*Grand Total: ${formatPKR(grandTotal)}*`,
      ``,
      `*Customer Details:*`,
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `City: ${form.city.trim()}`,
      `Address: ${form.address.trim()}`,
      ...(form.note.trim() ? [`Note: ${form.note.trim()}`] : []),
      ``,
      `*${paymentLine}*`,
    ];

    const whatsappUrl = buildWhatsAppUrl(messageLines.join("\n"));

    setConfirmedOrder({
      orderId,
      items: [...items],
      subtotal,
      deliveryFee,
      grandTotal,
      customer: { ...form },
      paymentMethod,
      whatsappUrl,
    });

    clearCart();

    // Open WhatsApp in a new tab; on-screen fallback button handles popup blockers
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (!isMounted) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center text-sm text-[#A6A095]">
        Preparing your luxury checkout...
      </div>
    );
  }

  // ORDER CONFIRMED FALLBACK VIEW
  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#141418] p-7 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#24A368]/50 bg-[#1E8E5A]/20 text-[#24A368]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              Order Summary Generated
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#F5F2EB]">
              Thank You, {confirmedOrder.customer.fullName}!
            </h1>
            <p className="mt-2 text-sm text-[#A6A095]">
              Order ID:{" "}
              <strong className="text-[#D4AF37]">{confirmedOrder.orderId}</strong>
            </p>
          </div>

          {confirmedOrder.paymentMethod === "jazzcash" ? (
            <div className="mt-7 rounded-xl border border-[#D4AF37]/30 bg-[#0E0E12] p-5 text-sm text-[#F5F2EB]">
              <p className="font-semibold text-[#D4AF37]">
                Final Step — Send Your JazzCash Screenshot on WhatsApp:
              </p>
              <p className="mt-1.5 leading-relaxed text-[#A6A095]">
                Transfer{" "}
                <strong className="text-[#F5F2EB]">
                  {formatPKR(confirmedOrder.grandTotal)}
                </strong>{" "}
                to <strong className="text-[#F5F2EB]">{siteConfig.payment.jazzCashTitle}</strong>{" "}
                (<strong className="text-[#D4AF37]">{siteConfig.payment.jazzCashNumber}</strong>)
                and attach the screenshot in WhatsApp so we dispatch your order on
                priority.
              </p>
            </div>
          ) : (
            <div className="mt-7 rounded-xl border border-[#D4AF37]/25 bg-[#0E0E12] p-5 text-sm text-[#A6A095]">
              Please send your pre-filled order message on WhatsApp to confirm
              Cash on Delivery dispatch to{" "}
              <strong className="text-[#F5F2EB]">{confirmedOrder.customer.city}</strong>.
            </div>
          )}

          {/* Items Recap */}
          <div className="mt-6 space-y-2.5 border-t border-[#D4AF37]/15 pt-6 text-sm">
            {confirmedOrder.items.map((item) => (
              <div key={item.key} className="flex justify-between">
                <span className="text-[#A6A095]">
                  {item.name} ({item.size}) &times; {item.quantity}
                </span>
                <span className="font-medium text-[#F5F2EB]">
                  {formatPKR(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="flex justify-between border-t border-[#D4AF37]/15 pt-3 text-base font-bold">
              <span className="text-[#F5F2EB]">Total Payable</span>
              <span className="text-[#D4AF37]">
                {formatPKR(confirmedOrder.grandTotal)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={confirmedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2.5 rounded-full bg-[#1E8E5A] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F2EB] transition-colors hover:bg-[#24A368]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Open WhatsApp Again</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/shop"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#D4AF37]/35 px-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F2EB] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART STATE
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#141418] text-[#D4AF37]">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-editorial text-4xl font-semibold text-[#F5F2EB]">
          Your bag is currently empty
        </h1>
        <p className="mt-3 text-sm text-[#A6A095]">
          Add your favorite FA Fragrance Extrait de Parfum to proceed to
          checkout.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] hover:bg-[#E6C65C]"
        >
          <span>Explore Fragrances</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A6A095] hover:text-[#D4AF37]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Collection</span>
      </Link>

      <div className="mt-4 border-b border-[#D4AF37]/15 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
          Concierge Checkout
        </p>
        <h1 className="mt-1.5 font-editorial text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
          Complete Your Order
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left: Customer Details & Payment Method */}
        <div className="space-y-8 lg:col-span-7">
          {/* Customer Details Card */}
          <section className="rounded-2xl border border-[#D4AF37]/18 bg-[#141418] p-6 sm:p-7">
            <h2 className="font-editorial text-2xl font-semibold text-[#F5F2EB]">
              1. Delivery Details (Pakistan)
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A6A095]"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder="e.g. Muhammad Ali Khan"
                  className="mt-2 h-12 w-full rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] px-4 text-sm text-[#F5F2EB] placeholder-[#A6A095]/50 focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A6A095]"
                >
                  WhatsApp / Mobile Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => {
                    setForm({ ...form, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  placeholder="e.g. 0321-1234567"
                  className="mt-2 h-12 w-full rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] px-4 text-sm text-[#F5F2EB] placeholder-[#A6A095]/50 focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A6A095]"
                >
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => {
                    setForm({ ...form, city: e.target.value });
                    if (errors.city) setErrors({ ...errors, city: undefined });
                  }}
                  placeholder="e.g. Lahore, Karachi, Islamabad"
                  className="mt-2 h-12 w-full rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] px-4 text-sm text-[#F5F2EB] placeholder-[#A6A095]/50 focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.city}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A6A095]"
                >
                  Complete Delivery Address *
                </label>
                <textarea
                  id="address"
                  rows={3}
                  required
                  value={form.address}
                  onChange={(e) => {
                    setForm({ ...form, address: e.target.value });
                    if (errors.address) setErrors({ ...errors, address: undefined });
                  }}
                  placeholder="House / Flat #, Street, Sector / Phase, Nearby Landmark"
                  className="mt-2 w-full rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#A6A095]/50 focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.address}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="note"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A6A095]"
                >
                  Optional Note (Gift Wrap / Delivery Time)
                </label>
                <input
                  id="note"
                  type="text"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Optional instructions for our concierge..."
                  className="mt-2 h-12 w-full rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0C] px-4 text-sm text-[#F5F2EB] placeholder-[#A6A095]/50 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Payment Method Selector */}
          <section className="rounded-2xl border border-[#D4AF37]/18 bg-[#141418] p-6 sm:p-7">
            <h2 className="font-editorial text-2xl font-semibold text-[#F5F2EB]">
              2. Select Payment Method
            </h2>

            <div className="mt-5 space-y-4">
              {/* Option 1: Manual JazzCash Transfer (Default) */}
              <div
                onClick={() => setPaymentMethod("jazzcash")}
                className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                  paymentMethod === "jazzcash"
                    ? "border-[#D4AF37] bg-[#0E0E12] shadow-[0_0_25px_rgba(212,175,55,0.12)]"
                    : "border-[#D4AF37]/20 bg-[#0A0A0C] hover:border-[#D4AF37]/45"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="jazzcash"
                      checked={paymentMethod === "jazzcash"}
                      onChange={() => setPaymentMethod("jazzcash")}
                      className="mt-1 h-4 w-4 accent-[#D4AF37]"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#F5F2EB]">
                          JazzCash Transfer + WhatsApp Screenshot
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                          <Sparkles className="h-3 w-3" />
                          Recommended: Priority Dispatch
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#A6A095]">
                        Instant verification on WhatsApp — zero rider cash hassle.
                      </p>
                    </div>
                  </label>
                </div>

                {/* Premium Gold-Bordered JazzCash Payment Card */}
                {paymentMethod === "jazzcash" && (
                  <div className="mt-5 rounded-xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#191610] via-[#121216] to-[#0A0A0C] p-5">
                    <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                        Official JazzCash Account
                      </span>
                      <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A6A095]">
                          Account Title
                        </span>
                        <span className="mt-1 block text-base font-bold text-[#F5F2EB]">
                          {siteConfig.payment.jazzCashTitle}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A6A095]">
                          Exact Payable Total
                        </span>
                        <span className="mt-1 block text-lg font-bold text-[#D4AF37]">
                          {formatPKR(grandTotal)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D4AF37]/30 bg-[#0A0A0C]/90 px-4 py-3">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A6A095]">
                          JazzCash Number
                        </span>
                        <span className="font-mono text-lg font-bold tracking-wider text-[#F5F2EB]">
                          {siteConfig.payment.jazzCashNumber}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyJazzCash();
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 text-xs font-bold uppercase tracking-wider text-[#0A0A0C] transition-colors hover:bg-[#E6C65C]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Number</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-[#A6A095]">
                      {siteConfig.payment.jazzCashInstruction}
                    </p>
                  </div>
                )}
              </div>

              {/* Option 2: Cash on Delivery (Shown only when enableCOD === true) */}
              {siteConfig.payment.enableCOD && (
                <div
                  onClick={() => setPaymentMethod("cod")}
                  className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                    paymentMethod === "cod"
                      ? "border-[#D4AF37] bg-[#0E0E12]"
                      : "border-[#D4AF37]/20 bg-[#0A0A0C] hover:border-[#D4AF37]/45"
                  }`}
                >
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mt-1 h-4 w-4 accent-[#D4AF37]"
                    />
                    <div>
                      <span className="text-sm font-bold text-[#F5F2EB]">
                        Cash on Delivery (COD)
                      </span>
                      <p className="mt-1 text-xs text-[#A6A095]">
                        {siteConfig.payment.codNote}
                      </p>
                    </div>
                  </label>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right: Order Summary & Submit CTA */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-6 sm:p-7">
            <h2 className="font-editorial text-2xl font-semibold text-[#F5F2EB]">
              Order Summary
            </h2>

            <ul className="mt-5 divide-y divide-[#D4AF37]/12">
              {items.map((item) => (
                <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-[#D4AF37]/20 bg-[#0A0A0C]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-editorial text-lg font-semibold text-[#F5F2EB]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#A6A095]">
                      {item.size} &times; {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#F5F2EB]">
                    {formatPKR(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2.5 border-t border-[#D4AF37]/15 pt-4 text-sm">
              <div className="flex justify-between text-[#A6A095]">
                <span>Subtotal</span>
                <span className="text-[#F5F2EB]">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#A6A095]">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-[#D4AF37]" />
                  Nationwide Delivery
                </span>
                <span
                  className={
                    isFreeDelivery
                      ? "font-semibold text-[#24A368]"
                      : "text-[#F5F2EB]"
                  }
                >
                  {isFreeDelivery ? "FREE" : formatPKR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#D4AF37]/15 pt-3 text-lg font-bold">
                <span className="text-[#F5F2EB]">Grand Total</span>
                <span className="text-[#D4AF37]">{formatPKR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#1E8E5A] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F2EB] shadow-[0_8px_28px_rgba(30,142,90,0.35)] transition-colors hover:bg-[#24A368]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Confirm Order &amp; Send on WhatsApp</span>
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#A6A095]">
              Clicking confirm opens WhatsApp ({siteConfig.phoneDisplay}) with
              your formatted Order ID and bill summary.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
