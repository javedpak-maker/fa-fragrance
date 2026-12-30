import React from "react";
import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Checkout — JazzCash & WhatsApp Order Confirmation",
  description: `Complete your ${siteConfig.brandName} order with JazzCash priority dispatch or Cash on Delivery across Pakistan.`,
  alternates: {
    canonical: `${siteConfig.siteUrl}/checkout`,
  },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
