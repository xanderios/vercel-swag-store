"use client";

import type { ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import type { Category } from "@/lib/types";
import { SearchForm } from "./search-form";
import { CategoryFilter } from "./category-filter";

interface SearchShellClientProps {
  categories: Category[];
  children: ReactNode;
}

export function SearchShellClient({
  categories,
  children,
}: SearchShellClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentQuery = searchParams.get("q") ?? "";
  const currentCategory = searchParams.get("category") ?? "";

  function navigate(params: { q?: string; category?: string }) {
    const newParams = new URLSearchParams();

    const q = params.q ?? currentQuery;
    const category = params.category ?? currentCategory;

    if (q) newParams.set("q", q);
    if (category) newParams.set("category", category);

    const queryString = newParams.toString();
    const url = queryString ? `/search?${queryString}` : "/search";

    startTransition(() => {
      router.push(url);
    });
  }

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <SearchForm
          defaultValue={currentQuery}
          onSearch={(q) => navigate({ q })}
          isPending={isPending}
        />
        <CategoryFilter
          categories={categories}
          value={currentCategory}
          onChange={(category) => navigate({ category })}
          isPending={isPending}
        />
      </div>
      <div
        className={`transition-opacity duration-200 ${isPending ? "pointer-events-none opacity-50" : ""}`}
      >
        {children}
      </div>
    </>
  );
}
