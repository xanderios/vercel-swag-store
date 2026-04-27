import { Tag } from "lucide-react";
import { cacheLife } from "next/cache";
import { getPromotion } from "@/lib/api";
import type { Promotion } from "@/lib/types";

export async function PromoBanner() {
  "use cache: remote";
  cacheLife("minutes");

  let promo: Promotion;
  try {
    const result = await getPromotion();
    promo = result.data;
  } catch {
    return null;
  }

  if (!promo.active) {
    return null;
  }

  return (
    <div className="border-b border-border bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center sm:px-6 lg:px-8">
        <span className="flex items-center gap-1.5 font-semibold text-foreground text-sm">
          <Tag aria-hidden="true" className="size-3.5 shrink-0" />
          {promo.title}
        </span>

        <span
          aria-hidden="true"
          className="hidden text-muted-foreground sm:inline"
        >
          ·
        </span>

        <span className="text-muted-foreground text-sm">
          {promo.description}
        </span>

        {promo.code && promo.code !== "AUTO" && (
          <span className="flex items-center gap-1.5">
            <span className="text-muted-foreground text-xs">Code:</span>
            <code className="rounded bg-background/60 px-2 py-0.5 font-bold text-foreground text-xs tracking-wider ring-1 ring-border">
              {promo.code}
            </code>
          </span>
        )}

        {promo.discountPercent > 0 && (
          <span className="rounded bg-primary px-1.5 py-0.5 text-xs font-semibold text-primary-foreground">
            {promo.discountPercent}% OFF
          </span>
        )}
      </div>
    </div>
  );
}

export function PromoBannerSkeleton() {
  return (
    <div className="border-b border-border bg-secondary py-3">
      <div className="mx-auto flex max-w-7xl justify-center px-4">
        <div className="h-5 w-96 max-w-full rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}
