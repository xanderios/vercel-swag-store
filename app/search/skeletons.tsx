import { ProductCardSkeleton } from "@/components/product-card";

export function PageContentSkeleton() {
  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="h-10 flex-1 max-w-md rounded-lg bg-secondary animate-pulse" />
        <div className="h-10 w-full sm:w-48 rounded-lg bg-secondary animate-pulse" />
      </div>
      <ProductGridSkeleton />
    </>
  );
}

export function ProductGridSkeleton() {
  return (
    <div>
      <div className="mb-6 h-4 w-32 rounded bg-secondary animate-pulse" />
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
