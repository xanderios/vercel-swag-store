import { cacheLife } from "next/cache";
import Link from "next/link";
import { ProductCard, ProductCardSkeleton } from "@/components/product-card";
import { getProducts } from "@/lib/api";
import type { Product } from "@/lib/types";

export async function FeaturedProducts() {
  "use cache: remote";
  cacheLife("minutes");

  let products: Product[];
  try {
    const { data } = await getProducts({ featured: "true", limit: 6 });
    products = data;
  } catch {
    return null;
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section>
      <div className="mb-8 flex items-end justify-between">
				<h2 className="font-bold text-2xl text-foreground tracking-tight sm:text-3xl">
					Featured Products
				</h2>
        <Link
          className="font-medium text-muted-foreground text-sm transition-colors hover:text-foreground"
          href="/search"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} eager={index < 3} />
        ))}
      </div>
    </section>
  );
}

export function FeaturedProductsSkeleton() {
  return (
    <section>
      <div className="mb-8">
        <div className="h-8 w-48 rounded bg-secondary animate-pulse" />
        <div className="mt-2 h-4 w-64 rounded bg-secondary animate-pulse" />
      </div>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}
