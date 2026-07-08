"use client";

import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { localizeProduct } from "@/lib/i18n/localizeProduct";
import { Clock, ShoppingCart, Zap } from "lucide-react";

const TONE_BY_CATEGORY = { retail: "bottle", wholesale: "field", industrial: "factory" } as const;

export function ProductDetailPurchase({ product: rawProduct }: { product: Product }) {
  const { t } = useLanguage();
  const product = localizeProduct(rawProduct, t);
  const searchParams = useSearchParams();
  const requestedSizeId = searchParams.get("size");
  const initialSizeId =
    requestedSizeId && product.sizes.some((s) => s.id === requestedSizeId) ? requestedSizeId : product.sizes[0].id;
  const [sizeId, setSizeId] = useState(initialSizeId);
  const [quantity, setQuantity] = useState(product.sizes.find((s) => s.id === initialSizeId)?.minQty ?? 1);
  const addItem = useCartStore((s) => s.addItem);

  const size = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const quoteOnly = product.requestQuoteOnly;
  const categoryLabel = t.productCatalog.tabs[product.category];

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

  const whatsappMessage = `${t.whatsappMsg.requestQuoteFor} ${quantity} x ${product.name} (${size.label}).`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-cream-2 to-white">
        <AnimatePresence mode="wait">
          {size.image ? (
            <motion.div
              key={size.image}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image src={size.image} alt={`${product.name} — ${size.label}`} fill className="object-contain p-8" priority />
            </motion.div>
          ) : (
            <motion.div
              key={`placeholder-${product.slug}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <PlaceholderArt tone={TONE_BY_CATEGORY[product.category]} className="h-full w-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-gold-700">{categoryLabel}</span>
        <h1 className="mt-2 text-3xl font-semibold text-green-900 sm:text-4xl">{product.name}</h1>
        <p className="mt-2 italic text-muted">{product.tagline}</p>
        <p className="mt-4 leading-relaxed text-ink/80">{product.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {product.badges.map((badge) => (
            <span key={badge} className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">
              {badge}
            </span>
          ))}
        </div>

        <div className="mt-8 rounded-[26px] border border-green-900/10 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{t.productCard.chooseSize}</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleSizeChange(s.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition",
                    s.id === sizeId
                      ? "border-green-800 bg-green-800 text-white"
                      : "border-green-900/15 bg-white text-ink hover:border-green-800",
                    s.comingSoon && s.id !== sizeId && "opacity-60"
                  )}
                >
                  {s.label}
                  {s.comingSoon && (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                        s.id === sizeId ? "bg-white/20 text-white" : "bg-gold-500/20 text-gold-700"
                      )}
                    >
                      {t.productCard.soon}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {size.comingSoon ? (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-green-900/15 bg-green-50/60 py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-900 text-gold-400">
                <Clock size={22} />
              </span>
              <p className="font-display text-xl font-semibold text-green-900">{t.productCard.comingSoonTitle}</p>
              <p className="max-w-xs text-sm text-muted">{t.productCard.comingSoonFull}</p>
            </div>
          ) : (
            <>
              <div className="mt-6 flex items-center justify-between border-y border-dashed border-green-900/10 py-5">
                <div>
                  <p className="font-display text-xl font-semibold text-green-900">{t.productCard.requestAQuote}</p>
                  <p className="text-xs text-muted">
                    {size.minQty ? `${t.productCard.minUnits} ${size.minQty} ${t.productCard.units} · ` : ""}
                    {t.common.quoteReassurance}
                  </p>
                </div>
                {!quoteOnly && (
                  <QuantitySelector quantity={quantity} onChange={setQuantity} min={size.minQty ?? 1} />
                )}
              </div>

              <div className="mt-6 hidden flex-col gap-3 sm:flex">
                <Button
                  href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  variant="gold"
                  size="lg"
                  fullWidth
                >
                  <Zap size={16} /> {t.productCard.requestQuote}
                </Button>
                {!quoteOnly && (
                  <Button variant="line" size="lg" onClick={addToCart} fullWidth>
                    <ShoppingCart size={16} /> {t.productCard.addToCart}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {!size.comingSoon && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2.5 border-t border-green-900/10 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-8px_rgba(12,42,23,0.15)] backdrop-blur-lg sm:hidden">
          {!quoteOnly && <QuantitySelector quantity={quantity} onChange={setQuantity} min={size.minQty ?? 1} />}
          {!quoteOnly && (
            <Button variant="line" size="md" onClick={addToCart} className="shrink-0">
              <ShoppingCart size={16} />
            </Button>
          )}
          <Button
            href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
            target="_blank"
            rel="noreferrer"
            variant="gold"
            size="md"
            fullWidth
          >
            <Zap size={16} /> {t.productCard.requestQuote}
          </Button>
        </div>
      )}
    </div>
  );
}
