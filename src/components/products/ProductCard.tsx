"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { cn, formatTZS } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { ShoppingCart, Zap } from "lucide-react";

const TONE_BY_CATEGORY = { retail: "bottle", wholesale: "field", industrial: "factory" } as const;

export function ProductCard({ product }: { product: Product }) {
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
    <div className="flex flex-col overflow-hidden rounded-[22px] border border-green-900/10 bg-white shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-card-hover)]">
      <Link href={`/products/${product.slug}`} className="block">
        <PlaceholderArt tone={TONE_BY_CATEGORY[product.category]} className="h-52 w-full" />
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-700">{product.category}</span>
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1 text-xl font-semibold text-green-900 hover:underline">{product.name}</h3>
          </Link>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted">{product.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {product.badges.slice(0, 3).map((badge) => (
            <span key={badge} className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-800">
              {badge}
            </span>
          ))}
        </div>

        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-muted">Available Sizes</p>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((s) => (
              <button
                key={s.id}
                onClick={() => handleSizeChange(s.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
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

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-green-900/10 pt-4">
          <div>
            {product.requestQuoteOnly ? (
              <p className="font-display text-lg font-semibold text-green-900">Request Quote</p>
            ) : (
              <>
                <p className="font-display text-lg font-semibold text-green-900">{formatTZS(lineTotal)}</p>
                <p className="text-xs text-muted">{formatTZS(size.price)} / unit</p>
              </>
            )}
          </div>
          {!product.requestQuoteOnly && <QuantitySelector quantity={quantity} onChange={setQuantity} min={size.minQty ?? 1} />}
        </div>

        <div className="flex flex-wrap gap-2">
          {product.requestQuoteOnly ? (
            <Button
              href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              variant="gold"
              size="sm"
              fullWidth
            >
              <Zap size={15} /> Request Quote
            </Button>
          ) : (
            <>
              <Button variant="gold" size="sm" onClick={buyNow} className="flex-1">
                <Zap size={15} /> Buy Now
              </Button>
              <Button variant="line" size="sm" onClick={addToCart} className="flex-1">
                <ShoppingCart size={15} /> Add to Cart
              </Button>
              <Button
                href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="sm"
                fullWidth
              >
                Order via WhatsApp
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
