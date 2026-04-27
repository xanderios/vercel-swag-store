import type { Metadata } from "next";
import { Suspense } from "react";
import {
  FeaturedProducts,
  FeaturedProductsSkeleton,
} from "@/components/featured-products";
import { Hero } from "@/components/hero";
import { PromoBanner, PromoBannerSkeleton } from "@/components/promo-banner";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Official Vercel merchandise. Premium developer apparel, accessories, and gear.",
  openGraph: {
    title: "Vercel Swag Store - Official Developer Merch",
    description:
      "Shop premium developer apparel, drinkware, accessories, and gear from Vercel. Rep your favorite framework.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vercel Swag Store - Official Developer Merch",
    description:
      "Shop premium developer apparel, drinkware, accessories, and gear from Vercel.",
  },
};

export default function HomePage() {
  return (
    <main className="flex-1">
      <Suspense fallback={<PromoBannerSkeleton />}>
        <PromoBanner />
      </Suspense>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Hero />

        <section aria-label="Featured Products" className="pb-20">
          <Suspense fallback={<FeaturedProductsSkeleton />}>
            <FeaturedProducts />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
