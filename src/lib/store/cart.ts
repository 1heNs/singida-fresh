"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartLine } from "@/lib/types";

interface CartState {
  items: CartLine[];
  couponCode: string | null;
  deliveryNotes: string;
  addItem: (item: Omit<CartLine, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  setDeliveryNotes: (notes: string) => void;
  applyCoupon: (code: string | null) => void;
  clearCart: () => void;
  totalItems: () => number;
  subtotal: () => number;
}

const COUPONS: Record<string, number> = {
  FRESH10: 0.1,
  SINGIDA5: 0.05,
};

export function getCouponDiscountRate(code: string | null) {
  if (!code) return 0;
  return COUPONS[code.toUpperCase()] ?? 0;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      deliveryNotes: "",
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (line) => line.productSlug === item.productSlug && line.sizeId === item.sizeId
          );
          if (existing) {
            return {
              items: state.items.map((line) =>
                line.id === existing.id
                  ? { ...line, quantity: line.quantity + item.quantity }
                  : line
              ),
            };
          }
          const id = `${item.productSlug}-${item.sizeId}-${Date.now()}`;
          return { items: [...state.items, { ...item, id }] };
        }),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((line) => line.id !== id) })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items
            .map((line) => (line.id === id ? { ...line, quantity } : line))
            .filter((line) => line.quantity > 0),
        })),
      setDeliveryNotes: (notes) => set({ deliveryNotes: notes }),
      applyCoupon: (code) => set({ couponCode: code }),
      clearCart: () => set({ items: [], couponCode: null, deliveryNotes: "" }),
      totalItems: () => get().items.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: () => get().items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
    }),
    { name: "singida-fresh-cart" }
  )
);
