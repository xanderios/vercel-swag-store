"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTransition } from "react";
import { removeItemAction, updateItemAction } from "@/actions/cart";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import type { CartItem as CartItemType } from "@/lib/types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { product, quantity, lineTotal, productId } = item;
  const image = product.images[0];
  const [isPending, startTransition] = useTransition();
  const setCart = useCartStore((s) => s.setCart);

  function handleDecrement() {
    if (quantity <= 1) return;
    startTransition(async () => {
      const cart = await updateItemAction(productId, quantity - 1);
      if (cart) setCart(cart);
    });
  }

  function handleIncrement() {
    startTransition(async () => {
      const cart = await updateItemAction(productId, quantity + 1);
      if (cart) setCart(cart);
    });
  }

  function handleRemove() {
    startTransition(async () => {
      const cart = await removeItemAction(productId);
      if (cart) setCart(cart);
    });
  }

  return (
    <div
      className={`flex gap-4 rounded-lg border border-border bg-card p-4 transition-opacity ${isPending ? "opacity-50" : ""}`}
    >
      <Link
        className="relative size-20 shrink-0 overflow-hidden rounded-md bg-secondary sm:size-24"
        href={`/products/${product.slug}`}
      >
        {image ? (
          <Image
            alt={product.name}
            className="object-cover"
            fill
            loading="eager"
            sizes="96px"
            src={image}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-muted-foreground text-xs">No image</span>
          </div>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <Link
            className="line-clamp-2 font-medium text-foreground text-sm transition-colors hover:text-primary"
            href={`/products/${product.slug}`}
          >
            {product.name}
          </Link>
          <span className="shrink-0 font-semibold text-foreground text-sm tabular-nums">
            {formatPrice(lineTotal, product.currency)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center rounded-md border border-border">
            <button
              onClick={handleDecrement}
              disabled={isPending || quantity <= 1}
              className="flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              <Minus className="size-3" />
            </button>
            <span className="w-8 text-center text-sm tabular-nums">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              disabled={isPending}
              className="flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              <Plus className="size-3" />
            </button>
          </div>

          <button
            onClick={handleRemove}
            disabled={isPending}
            className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-destructive disabled:opacity-40"
            aria-label="Remove item"
          >
            <Trash2 className="size-3" />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>
    </div>
  );
}
