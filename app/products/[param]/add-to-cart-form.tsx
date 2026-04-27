"use client";

import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useState, useTransition } from "react";
import { addItemAction } from "@/actions/cart";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";

interface AddToCartFormProps {
  inStock: boolean;
  productId: string;
  stock: number;
}

export function AddToCartForm({
  productId,
  inStock,
  stock,
}: AddToCartFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();
  const setCart = useCartStore((s) => s.setCart);
  const cart = useCartStore((s) => s.cart);

  const inCartQty =
    cart?.items.find((item) => item.productId === productId)?.quantity ?? 0;
  const remainingStock = stock - inCartQty;
  const effectiveInStock = inStock && remainingStock > 0;

  function increment() {
    if (quantity < remainingStock) {
      setQuantity((q) => q + 1);
    }
  }

  function decrement() {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  }

  function handleSubmit() {
    startTransition(async () => {
      const cart = await addItemAction(productId, quantity);
      if (cart) {
        setCart(cart);
        setQuantity(1);
      }
    });
  }

  function getButtonLabel() {
    if (!effectiveInStock) return "Out of Stock";
    if (isPending) return "Adding...";
    return "Add to Cart";
  }

  return (
    <div className="flex flex-col gap-4">
      {effectiveInStock && (
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-foreground">Quantity:</span>
          <div className="flex items-center rounded-lg border border-border">
            <button
              type="button"
              onClick={decrement}
              disabled={quantity <= 1 || isPending}
              className="flex h-10 w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-12 text-center font-medium tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={increment}
              disabled={quantity >= remainingStock || isPending}
              className="flex h-10 w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </button>
          </div>
          {remainingStock < stock && (
            <span className="text-xs text-muted-foreground">
              ({inCartQty} in cart)
            </span>
          )}
        </div>
      )}

      <button
        type="button"
        className={cn(
          "flex h-12 w-full items-center justify-center gap-2 rounded-lg font-semibold text-sm transition-colors",
          effectiveInStock
            ? "bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
            : "bg-secondary text-muted-foreground cursor-not-allowed"
        )}
        disabled={!effectiveInStock || isPending}
        onClick={handleSubmit}
      >
        <ShoppingCart className="size-4" />
        {getButtonLabel()}
      </button>
    </div>
  );
}
