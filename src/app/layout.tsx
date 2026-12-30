import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | Ultra-Luxury Extrait de Parfum in Pakistan`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.brandDescription,
  keywords: [
    "FA Fragrance",
    "luxury perfumes Pakistan",
    "Extrait de Parfum Pakistan",
    "long lasting perfumes Pakistan",
    "Black Oud perfume",
    "Khamrah Qahwa Pakistan",
    "Janan Gold perfume",
    "Imperial Valley perfume",
    "Arabian oud perfumes",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} | Ultra-Luxury Extrait de Parfum in Pakistan`,
    description: siteConfig.brandDescription,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 675,
        alt: `${siteConfig.brandName} — Haute Parfumerie Pakistan`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | Ultra-Luxury Perfumes Pakistan`,
    description: siteConfig.brandDescription,
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/hero.jpg`,
    description: siteConfig.brandDescription,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneDisplay,
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} dark`}
    >
      <body className="min-h-screen bg-[#0A0A0C] text-[#F5F2EB] antialiased selection:bg-[#D4AF37]/30 selection:text-[#F5F2EB]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <CartProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
