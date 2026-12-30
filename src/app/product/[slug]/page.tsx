import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import { formatPKR, siteConfig } from "@/config/site";
import { ProductDetailClient } from "@/components/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Static Site Generation (SSG):
 * Pre-renders every perfume page as static HTML at build time for instant
 * Vercel Edge CDN delivery and zero 404s on refresh (F5) or direct URL visits.
 */
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Fragrance Not Found",
    };
  }

  const canonicalUrl = `${siteConfig.siteUrl}/product/${product.slug}`;
  const ogImage = product.images[0]?.url.endsWith(".jpg")
    ? product.images[0].url
    : "/images/hero.jpg";

  return {
    title: `${product.name} (${product.scentTag}) — From ${formatPKR(product.prices["30ml"])}`,
    description: product.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: siteConfig.brandName,
      title: `${product.name} | ${siteConfig.brandName} Pakistan`,
      description: `${product.shortDescription} Available in 30ml (${formatPKR(
        product.prices["30ml"]
      )}), 50ml (${formatPKR(product.prices["50ml"])}) & 100ml (${formatPKR(
        product.prices["100ml"]
      )}).`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: `${product.name} by ${siteConfig.brandName}`,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seoDescription,
    image: product.images.map((img) => `${siteConfig.siteUrl}${img.url}`),
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: siteConfig.brandName,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: siteConfig.currencyCode,
      lowPrice: product.prices["30ml"],
      highPrice: product.prices["100ml"],
      offerCount: 3,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteConfig.siteUrl}/product/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
