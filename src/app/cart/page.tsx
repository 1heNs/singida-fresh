"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { getCouponDiscountRate, useCartStore } from "@/lib/store/cart";
import { formatTZS } from "@/lib/utils";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { Trash2, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const deliveryNotes = useCartStore((s) => s.deliveryNotes);
  const setDeliveryNotes = useCartStore((s) => s.setDeliveryNotes);
  const couponCode = useCartStore((s) => s.couponCode);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const subtotal = useCartStore((s) => s.subtotal());

  const [couponInput, setCouponInput] = useState(couponCode ?? "");
  const discountRate = getCouponDiscountRate(couponCode);
  const discount = subtotal * discountRate;
  const total = subtotal - discount;

  const cartSlugs = new Set(items.map((i) => i.productSlug));
  const recommended = products.filter((p) => !cartSlugs.has(p.slug)).slice(0, 3);

  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <ShoppingBag size={48} className="mx-auto mb-4 text-green-900/30" />
        <h1 className="text-2xl font-semibold text-green-900">Your cart is empty</h1>
        <p className="mt-2 text-muted">Browse our products and add items to get started.</p>
        <Button href="/products" variant="gold" className="mt-6">
          Shop Products
        </Button>
      </Container>
    );
  }

  return (
    <section className="py-12">
      <Container className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <h1 className="mb-6 text-3xl font-semibold text-green-900">Your Cart</h1>
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-900/10 bg-white p-5"
              >
                <div>
                  <p className="font-semibold text-green-900">{item.productName}</p>
                  <p className="text-sm text-muted">{item.sizeLabel}</p>
                  <p className="mt-1 text-sm font-semibold text-gold-700">{formatTZS(item.unitPrice)} / unit</p>
                </div>
                <div className="flex items-center gap-4">
                  <QuantitySelector quantity={item.quantity} onChange={(q) => updateQuantity(item.id, q)} />
                  <p className="w-28 text-right font-display font-semibold text-green-900">
                    {formatTZS(item.unitPrice * item.quantity)}
                  </p>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="rounded-full p-2 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <label className="mb-2 block text-sm font-semibold text-green-900">Delivery Notes (optional)</label>
            <textarea
              value={deliveryNotes}
              onChange={(e) => setDeliveryNotes(e.target.value)}
              placeholder="E.g. call before delivery, gate code, preferred delivery time..."
              rows={3}
              className="w-full rounded-2xl border border-green-900/15 bg-white p-4 text-sm outline-none focus:border-green-800"
            />
          </div>

          {recommended.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-4 text-xl font-semibold text-green-900">You may also like</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {recommended.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-[24px] border border-green-900/10 bg-white p-6">
          <h2 className="text-lg font-semibold text-green-900">Order Summary</h2>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">Coupon Code</label>
            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="e.g. FRESH10"
                className="w-full rounded-full border border-green-900/15 px-4 py-2 text-sm outline-none focus:border-green-800"
              />
              <Button size="sm" variant="line" onClick={() => applyCoupon(couponInput)}>
                Apply
              </Button>
            </div>
            {couponCode && discountRate === 0 && (
              <p className="mt-1.5 text-xs text-red-500">Coupon not recognized.</p>
            )}
            {discountRate > 0 && (
              <p className="mt-1.5 text-xs text-green-700">Coupon applied: {Math.round(discountRate * 100)}% off</p>
            )}
          </div>

          <div className="mt-5 space-y-2 border-t border-dashed border-green-900/10 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span>{formatTZS(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Discount</span>
                <span>-{formatTZS(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold text-green-900">
              <span>Total</span>
              <span>{formatTZS(total)}</span>
            </div>
          </div>

          <p className="mt-4 rounded-xl bg-green-50 p-3 text-xs text-green-800">
            Estimated delivery: 45 minutes – 3 days depending on your branch and location.
          </p>

          <Button href="/checkout" variant="gold" size="lg" fullWidth className="mt-5">
            Proceed to Checkout
          </Button>
          <Link href="/products" className="mt-3 block text-center text-sm font-semibold text-green-800 hover:underline">
            Continue Shopping
          </Link>
        </aside>
      </Container>
    </section>
  );
}
