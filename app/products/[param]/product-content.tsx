import Image from "next/image";
import type { ReactNode } from "react";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductContentProps {
  product: Product;
  children: ReactNode;
}

export function ProductContent({ product, children }: ProductContentProps) {
  const image = product.images[0];

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
            {image ? (
              <Image
                alt={product.name}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                src={image}
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="text-muted-foreground text-sm">No image</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="font-medium text-muted-foreground text-sm uppercase tracking-wider">
                {product.category}
              </p>
              <h1 className="font-bold text-3xl text-foreground tracking-tight sm:text-4xl">
                {product.name}
              </h1>
              <p className="font-semibold text-2xl text-foreground">
                {formatPrice(product.price, product.currency)}
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {children}

            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-border pt-6">
                {product.tags.map((tag) => (
                  <span
                    className="rounded-full border border-border px-3 py-1 text-muted-foreground text-xs"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
