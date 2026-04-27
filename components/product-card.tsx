import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  eager?: boolean;
}

export function ProductCard({ product, eager }: ProductCardProps) {
  const image = product.images[0];

  return (
    <Link href={`/products/${product.slug}`} className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-muted-foreground text-sm">No image</span>
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <span className="text-sm font-medium leading-tight text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </span>
        <span className="text-sm text-muted-foreground shrink-0">
          {formatPrice(product.price, product.currency)}
        </span>
      </div>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="aspect-square rounded-lg bg-secondary animate-pulse" />
      <div className="mt-3 flex flex-col gap-1">
        <div className="h-4 w-3/4 rounded bg-secondary animate-pulse" />
        <div className="h-4 w-1/4 rounded bg-secondary animate-pulse" />
      </div>
    </div>
  );
}
