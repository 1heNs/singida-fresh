"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { useCartStore } from "@/lib/store/cart";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Trash2, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { t } = useLanguage();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const deliveryNotes = useCartStore((s) => s.deliveryNotes);
  const setDeliveryNotes = useCartStore((s) => s.setDeliveryNotes);

  const cartSlugs = new Set(items.map((i) => i.productSlug));
  const recommended = products.filter((p) => !cartSlugs.has(p.slug)).slice(0, 3);

  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <ShoppingBag size={48} className="mx-auto mb-4 text-green-900/30" />
        <h1 className="text-2xl font-semibold text-green-900">{t.cartPage.emptyTitle}</h1>
        <p className="mt-2 text-muted">{t.cartPage.emptyBody}</p>
        <Button href="/products" variant="gold" className="mt-6">
          {t.common.shopProducts}
        </Button>
      </Container>
    );
  }

  return (
    <section className="py-12">
      <Container className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <h1 className="mb-6 text-3xl font-semibold text-green-900">{t.cartPage.heading}</h1>
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-900/10 bg-white p-5"
              >
                <div>
                  <p className="font-semibold text-green-900">{item.productName}</p>
                  <p className="text-sm text-muted">{item.sizeLabel}</p>
                </div>
                <div className="flex items-center gap-4">
                  <QuantitySelector quantity={item.quantity} onChange={(q) => updateQuantity(item.id, q)} />
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label={t.cartPage.removeItem}
                    className="rounded-full p-2 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <label className="mb-2 block text-sm font-semibold text-green-900">{t.cartPage.deliveryNotes}</label>
            <textarea
              value={deliveryNotes}
              onChange={(e) => setDeliveryNotes(e.target.value)}
              placeholder={t.cartPage.deliveryNotesPlaceholder}
              rows={3}
              className="w-full rounded-2xl border border-green-900/15 bg-white p-4 text-sm outline-none focus:border-green-800"
            />
          </div>

          {recommended.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-4 text-xl font-semibold text-green-900">{t.cartPage.alsoLike}</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {recommended.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-[24px] border border-green-900/10 bg-white p-6">
          <h2 className="text-lg font-semibold text-green-900">{t.cartPage.readyForPricing}</h2>
          <p className="mt-2 text-sm text-muted">{t.common.quoteReassurance}</p>

          <p className="mt-4 rounded-xl bg-green-50 p-3 text-xs text-green-800">{t.cartPage.estimatedDelivery}</p>

          <Button href="/checkout" variant="gold" size="lg" fullWidth className="mt-5">
            {t.cartPage.continueToQuote}
          </Button>
          <Link href="/products" className="mt-3 block text-center text-sm font-semibold text-green-800 hover:underline">
            {t.common.continueShopping}
          </Link>
        </aside>
      </Container>
    </section>
  );
}
