import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "./search-results";
import { SearchShell } from "./search-shell";
import { PageContentSkeleton, ProductGridSkeleton } from "./skeletons";

interface SearchParams {
  q?: string;
  category?: string;
}

export const metadata: Metadata = {
  title: "Search",
  description:
    "Browse and search the full collection of Vercel swag - apparel, drinkware, accessories, and more.",
  openGraph: {
    title: "Browse Products - Vercel Swag Store",
    description:
      "Search and filter the full collection of Vercel developer merchandise.",
    url: "/search",
  },
  twitter: {
    card: "summary_large_image",
    title: "Browse Products - Vercel Swag Store",
    description:
      "Search and filter the full collection of Vercel developer merchandise.",
  },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-bold text-2xl text-foreground tracking-tight sm:text-3xl">
            Browse Products
          </h1>
          <p className="mt-1 text-muted-foreground text-sm">
            Search and filter our collection of Vercel swag
          </p>
        </div>

        <Suspense fallback={<PageContentSkeleton />}>
          <SearchShell>
            <Suspense fallback={<ProductGridSkeleton />}>
              <SearchResults searchParams={searchParams} />
            </Suspense>
          </SearchShell>
        </Suspense>
      </div>
    </main>
  );
}
