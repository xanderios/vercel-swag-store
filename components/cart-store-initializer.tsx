"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart";
import type { Cart } from "@/lib/types";

interface CartStoreInitializerProps {
  initialCart: Cart | null;
}

export function CartStoreInitializer({
  initialCart,
}: CartStoreInitializerProps) {
  const initialize = useCartStore((s) => s.initialize);

  useEffect(() => {
    initialize(initialCart);
  }, [initialize, initialCart]);

  return null;
}
