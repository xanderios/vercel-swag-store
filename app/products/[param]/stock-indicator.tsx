import type { StockInfo } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StockIndicatorProps {
  stock: StockInfo;
}

export function StockIndicator({ stock }: StockIndicatorProps) {
  if (!stock.inStock) {
    return (
      <span
        className={cn(
          "inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-medium",
          "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
        )}
      >
        Out of Stock
      </span>
    );
  }

  if (stock.lowStock) {
    return (
      <span
        className={cn(
          "inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-medium",
          "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
        )}
      >
        Low Stock ({stock.stock} left)
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-medium",
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
      )}
    >
      In Stock ({stock.stock})
    </span>
  );
}
