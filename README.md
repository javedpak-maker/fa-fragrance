# FA Fragrance — Luxury Perfume E-Commerce (Pakistan)

Ultra-luxury, SEO-optimized Next.js (App Router) e-commerce storefront for **FA Fragrance**, featuring an Obsidian & Champagne Gold aesthetic, static pre-rendered product pages (`generateStaticParams`), slide-out cart with live Free Delivery progress bar, and a zero-gateway **Manual JazzCash + WhatsApp Screenshot** (and toggleable COD) checkout flow.

---

## 1. Quick Customization (Logo, Business Info & Real Products)

### A. Swap Logo, JazzCash, Shipping Fee, or COD Toggle
Edit **`src/config/site.ts`**:
- **Custom Logo**: Place your logo file at `public/logo.png`, then change `logoPath: null` to `logoPath: "/logo.png"`.
- **WhatsApp / Phone**: Update `phoneDisplay`, `phoneHref`, `whatsappNumberInternational`, and `whatsappBaseUrl`.
- **Shipping**: Adjust `shipping.deliveryFee` (`200`) and `shipping.freeDeliveryThreshold` (`5000`).
- **JazzCash & COD**: Update `payment.jazzCashTitle`, `payment.jazzCashNumber`, or set `payment.enableCOD: false` to disable Cash on Delivery.
- **Domain**: Set `NEXT_PUBLIC_SITE_URL` in Vercel (or edit `siteUrl` in `src/config/site.ts`) for canonical URLs, OpenGraph WhatsApp previews, and `/sitemap.xml`.

### B. Replace Dummy Perfumes with Your Original Catalog
1. Drop your real perfume photos into `public/images/products/` (e.g., `public/images/products/my-oud.jpg`).
2. Edit **`src/data/products.ts`** to update product names, slugs, `30ml` / `50ml` / `100ml` PKR prices, olfactory notes, longevity/sillage ratings, and `images` paths.
3. Every product slug is automatically statically pre-rendered at `/product/<slug>` with unique SEO metadata, WhatsApp OpenGraph preview cards, `Product` JSON-LD schema, and `/sitemap.xml` entries.

---

## 2. Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 3. Push to GitHub

Create an empty repository on GitHub (e.g. `fa-fragrance`), then run:

```bash
git init
git add .
git commit -m "Initial commit: FA Fragrance luxury storefront"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/fa-fragrance.git
git push -u origin main
```

---

## 4. One-Click Vercel Deployment

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Select your `fa-fragrance` repository and click **Import**.
3. Keep the default Next.js build settings (`npm run build`).
4. *(Optional)* Add Environment Variable `NEXT_PUBLIC_SITE_URL` set to your live domain (e.g. `https://fafragrance.pk`).
5. Click **Deploy**. Every `/product/[slug]` page is pre-rendered as static HTML on Vercel's Edge CDN with zero 404s on refresh (`F5`).
