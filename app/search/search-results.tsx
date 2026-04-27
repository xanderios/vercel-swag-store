import { PackageSearch } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/api";

interface SearchParams {
  q?: string;
  category?: string;
}

export async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const category = params.category ?? "";

  const { data: products } = await getProducts({
    ...(query && { search: query, limit: 5 }),
    ...(category && { category }),
    ...(!query && !category && { limit: 12 }),
  });

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <PackageSearch className="size-12 text-muted-foreground/50 mb-4" />
        <h3 className="font-semibold text-lg text-foreground">
          No products found
        </h3>
        <p className="mt-1 text-sm text-muted-foreground max-w-md">
          {query
            ? `We couldn't find any products matching "${query}".`
            : "No products match your current filters."}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-6 text-sm text-muted-foreground">
        {query ? (
          <>
            {products.length} result{products.length !== 1 ? "s" : ""} for
            &ldquo;{query}&rdquo;
            {products.length === 5 && " (showing top 5)"}
          </>
        ) : (
          <>Showing {products.length} products</>
        )}
      </p>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} eager={index < 5} />
        ))}
      </div>
    </div>
  );
}
