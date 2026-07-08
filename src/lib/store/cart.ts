"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartLine } from "@/lib/types";

interface CartState {
  items: CartLine[];
  deliveryNotes: string;
  addItem: (item: Omit<CartLine, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  setDeliveryNotes: (notes: string) => void;
  clearCart: () => void;
  totalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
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
      clearCart: () => set({ items: [], deliveryNotes: "" }),
      totalItems: () => get().items.reduce((sum, line) => sum + line.quantity, 0),
    }),
    { name: "singida-fresh-cart" }
  )
);
