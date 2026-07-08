"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
import { ChevronDown, Clock, ShoppingCart, Zap } from "lucide-react";

const TONE_BY_CATEGORY = { retail: "bottle", wholesale: "field", industrial: "factory" } as const;

export function ProductCard({ product: rawProduct }: { product: Product }) {
  const { t } = useLanguage();
  const product = localizeProduct(rawProduct, t);
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [quantity, setQuantity] = useState(product.sizes[0].minQty ?? 1);
  const [detailsOpen, setDetailsOpen] = useState(false);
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
    <div className="group flex flex-col overflow-hidden rounded-[26px] border border-green-900/10 bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      <Link
        href={`/products/${product.slug}`}
        className="relative block h-72 w-full overflow-hidden bg-gradient-to-br from-cream-2 to-white sm:h-80"
      >
        <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-green-800 shadow-sm backdrop-blur-sm">
          {categoryLabel}
        </span>
        <AnimatePresence mode="wait">
          {size.image ? (
            <motion.div
              key={size.image}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <Image
                src={size.image}
                alt={`${product.name} — ${size.label}`}
                fill
                className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
          ) : (
            <motion.div
              key={`placeholder-${product.slug}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <PlaceholderArt tone={TONE_BY_CATEGORY[product.category]} className="h-full w-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-xl font-bold leading-snug text-green-900 transition group-hover:text-green-700">
            {product.name}
          </h3>
        </Link>

        <div className="flex flex-wrap gap-1.5">
          {product.sizes.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSizeChange(s.id)}
              className={cn(
                "flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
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
                    "rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide",
                    s.id === sizeId ? "bg-white/20 text-white" : "bg-gold-500/20 text-gold-700"
                  )}
                >
                  {t.productCard.soon}
                </span>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => setDetailsOpen((v) => !v)}
          className="flex items-center gap-1 self-start text-xs font-bold uppercase tracking-wide text-muted transition hover:text-green-800"
        >
          {t.productCard.details}
          <ChevronDown size={13} className={cn("transition-transform duration-300", detailsOpen && "rotate-180")} />
        </button>
        <AnimatePresence initial={false}>
          {detailsOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="-mt-2 overflow-hidden"
            >
              <p className="text-sm leading-relaxed text-muted">{product.description}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {product.badges.slice(0, 3).map((badge) => (
                  <span key={badge} className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-800">
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {size.comingSoon ? (
          <div className="mt-auto flex items-center gap-2 rounded-2xl border border-dashed border-green-900/15 bg-green-50/60 px-4 py-3">
            <Clock size={16} className="shrink-0 text-green-800" />
            <p className="text-xs text-muted">
              <span className="font-semibold text-green-900">{t.productCard.comingSoonTitle}</span> —{" "}
              {t.productCard.comingSoonBody}
            </p>
          </div>
        ) : (
          <>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-green-900/10 pt-4">
              <p className="text-sm font-semibold text-gold-700">{t.productCard.contactPricing}</p>
              {!quoteOnly && <QuantitySelector quantity={quantity} onChange={setQuantity} min={size.minQty ?? 1} />}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                variant="gold"
                size="sm"
                fullWidth={quoteOnly}
                className={quoteOnly ? undefined : "flex-1"}
              >
                <Zap size={15} /> {t.productCard.requestQuote}
              </Button>
              {!quoteOnly && (
                <Button variant="line" size="sm" onClick={addToCart} className="flex-1">
                  <ShoppingCart size={15} /> {t.productCard.addToCart}
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
