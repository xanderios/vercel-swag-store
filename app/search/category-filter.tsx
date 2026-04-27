"use client";

import type { Category } from "@/lib/types";

interface CategoryFilterProps {
  categories: Category[];
  value: string;
  onChange: (category: string) => void;
  isPending: boolean;
}

export function CategoryFilter({
  categories,
  value,
  onChange,
  isPending,
}: CategoryFilterProps) {
  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    onChange(e.target.value);
  }

  return (
    <select
      aria-label="Filter by category"
      className="h-10 cursor-pointer rounded-lg border border-border bg-background px-3 text-foreground text-sm focus:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/70 sm:w-48"
      onChange={handleChange}
      value={value}
      disabled={isPending}
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat.slug} value={cat.slug}>
          {cat.name} ({cat.productCount})
        </option>
      ))}
    </select>
  );
}
