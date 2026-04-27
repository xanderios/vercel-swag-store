import type { ApiResponse, StockInfo } from "@/lib/types";
import { AddToCartForm } from "./add-to-cart-form";
import { StockIndicator } from "./stock-indicator";

interface StockSectionProps {
  stockPromise: Promise<ApiResponse<StockInfo>>;
  productId: string;
}

export async function StockSection({
  stockPromise,
  productId,
}: StockSectionProps) {
  let stock: StockInfo;
  try {
    const { data } = await stockPromise;
    stock = data;
  } catch {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      <StockIndicator stock={stock} />
      <AddToCartForm
        inStock={stock.inStock}
        productId={productId}
        stock={stock.stock}
      />
    </div>
  );
}

export function StockSectionSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="h-6 w-28 rounded bg-secondary animate-pulse" />
      <div className="h-11 w-full rounded-lg bg-secondary animate-pulse" />
    </div>
  );
}
