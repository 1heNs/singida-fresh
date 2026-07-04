"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { cn, formatTZS } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { ShoppingCart, Zap } from "lucide-react";

export function ProductDetailPurchase({ product }: { product: Product }) {
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [quantity, setQuantity] = useState(product.sizes[0].minQty ?? 1);
  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();

  const size = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const lineTotal = size.price * quantity;

  function handleSizeChange(id: string) {
    setSizeId(id);
    const next = product.sizes.find((s) => s.id === id);
    setQuantity(next?.minQty ?? 1);
  }

  function addToCart() {
    addItem({
      productSlug: product.slug,
      productName: product.name,
      sizeId: size.id,
      sizeLabel: size.label,
      unitPrice: size.price,
      quantity,
    });
  }

  function buyNow() {
    addToCart();
    router.push("/checkout");
  }

  const whatsappMessage = `Hello Singida Fresh, I would like to order ${quantity} x ${product.name} (${size.label}).`;

  return (
    <div className="rounded-[26px] border border-green-900/10 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">Choose a size</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSizeChange(s.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                s.id === sizeId
                  ? "border-green-800 bg-green-800 text-white"
                  : "border-green-900/15 bg-white text-ink hover:border-green-800"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-y border-dashed border-green-900/10 py-5">
        <div>
          {product.requestQuoteOnly ? (
            <p className="font-display text-2xl font-semibold text-green-900">Request Quote</p>
          ) : (
            <>
              <p className="font-display text-2xl font-semibold text-green-900">{formatTZS(lineTotal)}</p>
              <p className="text-xs text-muted">{formatTZS(size.price)} / unit{size.minQty ? ` · min ${size.minQty} units` : ""}</p>
            </>
          )}
        </div>
        {!product.requestQuoteOnly && (
          <QuantitySelector quantity={quantity} onChange={setQuantity} min={size.minQty ?? 1} />
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {product.requestQuoteOnly ? (
          <Button
            href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
            target="_blank"
            rel="noreferrer"
            variant="gold"
            size="lg"
            fullWidth
          >
            <Zap size={16} /> Request Quote on WhatsApp
          </Button>
        ) : (
          <>
            <Button variant="gold" size="lg" onClick={buyNow} fullWidth>
              <Zap size={16} /> Buy Now
            </Button>
            <Button variant="line" size="lg" onClick={addToCart} fullWidth>
              <ShoppingCart size={16} /> Add to Cart
            </Button>
            <Button
              href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
              fullWidth
            >
              Order via WhatsApp
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
