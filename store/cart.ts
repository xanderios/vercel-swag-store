import { create } from "zustand";
import type { Cart } from "@/lib/types";

type CartStatus = "idle" | "loading" | "ready";

interface CartState {
  cart: Cart | null;
  status: CartStatus;
  setCart: (cart: Cart | null) => void;
  initialize: (cart: Cart | null) => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  status: "idle",
  setCart: (cart) => set({ cart }),
  initialize: (cart) => set({ cart, status: "ready" }),
}));
