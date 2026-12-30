"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPKR, siteConfig } from "@/config/site";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    subtotal,
    deliveryFee,
    grandTotal,
    isFreeDelivery,
    amountToFreeDelivery,
    freeDeliveryProgress,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Slide-Out Velvet Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/25 bg-[#141418] text-[#F5F2EB] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D4AF37]/15 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
                <h2 className="font-editorial text-2xl font-semibold tracking-wider text-[#F5F2EB]">
                  Your Fragrance Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/20 text-[#A6A095] transition-colors hover:border-[#D4AF37] hover:text-[#F5F2EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Delivery Progress Bar */}
            <div className="border-b border-[#D4AF37]/15 bg-[#0E0E12] px-6 py-4">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-[#F5F2EB]">
                  {isFreeDelivery ? (
                    <>
                      <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                      <span className="text-[#D4AF37]">
                        Complimentary Nationwide Delivery Unlocked!
                      </span>
                    </>
                  ) : (
                    <>
                      <Truck className="h-4 w-4 text-[#D4AF37]" />
                      <span>
                        Add{" "}
                        <strong className="text-[#D4AF37]">
                          {formatPKR(amountToFreeDelivery)}
                        </strong>{" "}
                        more for <strong className="text-[#F5F2EB]">FREE Delivery</strong>
                      </span>
                    </>
                  )}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#24242C]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#B88C24] via-[#D4AF37] to-[#E6C65C] transition-all duration-300"
                  style={{ width: `${freeDeliveryProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#0A0A0C]">
                    <ShoppingBag className="h-7 w-7 text-[#D4AF37]/70" />
                  </div>
                  <p className="mt-5 font-editorial text-2xl text-[#F5F2EB]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#A6A095]">
                    Explore our long-lasting Extrait de Parfum collection crafted for Pakistan.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] transition-colors hover:bg-[#E6C65C]"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-4 rounded-xl border border-[#D4AF37]/18 bg-[#0E0E12] p-3.5"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-[#D4AF37]/20 bg-[#0A0A0C]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeDrawer}
                              className="font-editorial text-lg font-semibold text-[#F5F2EB] hover:text-[#D4AF37]"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-[#A6A095]">
                              {item.size} &bull; {item.scentTag}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#A6A095] transition-colors hover:bg-[#1E1E24] hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-[#D4AF37]/25 bg-[#141418]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="inline-flex h-9 w-9 items-center justify-center text-[#F5F2EB] hover:text-[#D4AF37]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="inline-flex h-9 w-9 items-center justify-center text-[#F5F2EB] hover:text-[#D4AF37]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="text-sm font-semibold text-[#D4AF37]">
                            {formatPKR(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {items.length > 0 && (
              <div className="border-t border-[#D4AF37]/18 bg-[#0E0E12] px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#A6A095]">
                    <span>Subtotal</span>
                    <span className="text-[#F5F2EB]">{formatPKR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#A6A095]">
                    <span>Pakistan Delivery</span>
                    <span className={isFreeDelivery ? "font-semibold text-[#24A368]" : "text-[#F5F2EB]"}>
                      {isFreeDelivery
                        ? "FREE"
                        : formatPKR(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#D4AF37]/15 pt-3 text-base font-semibold">
                    <span className="text-[#F5F2EB]">Grand Total</span>
                    <span className="text-[#D4AF37]">{formatPKR(grandTotal)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] transition-colors hover:bg-[#E6C65C]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <p className="mt-3 text-center text-[11px] text-[#A6A095]">
                  Pay via JazzCash ({siteConfig.payment.jazzCashNumber})
                  {siteConfig.payment.enableCOD ? " or Cash on Delivery" : ""}
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
