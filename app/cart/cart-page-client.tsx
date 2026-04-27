"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import { CartItem } from "./cart-item";
import { CartLoading } from "./cart-loading";
import { EmptyCart } from "./empty-cart";

const emptySubscribe = () => () => {};

export function CartPageClient() {
  const cart = useCartStore((s) => s.cart);
  const status = useCartStore((s) => s.status);

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!hydrated || status === "loading") {
    return <CartLoading />;
  }

  if (!cart || cart.items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-bold text-2xl text-foreground tracking-tight sm:text-3xl">
          Your Cart
        </h1>
        <p className="mt-1 text-muted-foreground text-sm">
          {cart.totalItems} {cart.totalItems === 1 ? "item" : "items"}
        </p>

        <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-12">
          <section className="lg:col-span-7">
            <div className="flex flex-col gap-4">
              {cart.items.map((item) => (
                <CartItem item={item} key={item.productId} />
              ))}
            </div>
          </section>

          <aside className="mt-8 lg:col-span-5 lg:mt-0">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
              <h2 className="font-semibold text-foreground text-lg">
                Order Summary
              </h2>

              <dl className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground text-sm">Subtotal</dt>
                  <dd className="font-medium text-foreground text-sm tabular-nums">
                    {formatPrice(cart.subtotal, cart.currency)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground text-sm">Shipping</dt>
                  <dd className="text-muted-foreground text-sm">
                    Calculated at checkout
                  </dd>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <dt className="font-semibold text-foreground">Total</dt>
                    <dd className="font-semibold text-foreground tabular-nums">
                      {formatPrice(cart.subtotal, cart.currency)}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  className="w-full h-12 rounded-lg bg-primary text-primary-foreground font-semibold text-sm cursor-not-allowed opacity-50"
                  disabled
                >
                  Checkout
                </button>
                <Link
                  href="/search"
                  className="w-full h-12 rounded-lg border border-border bg-background text-foreground font-semibold text-sm flex items-center justify-center hover:bg-accent transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
