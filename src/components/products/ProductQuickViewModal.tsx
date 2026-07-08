"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Product, ProductSize } from "@/lib/types";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/lib/store/cart";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ArrowRight, Check, ShoppingCart, X, Zap } from "lucide-react";

const TONE_BY_CATEGORY = { retail: "bottle", wholesale: "field", industrial: "factory" } as const;

export function ProductQuickViewModal({
  product,
  size,
  onClose,
}: {
  product: Product;
  size: ProductSize;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const categoryLabel = t.productCatalog.tabs[product.category];
  const suitableFor = product.category === "wholesale" ? t.featuredShowcase.suitableForWholesale : t.featuredShowcase.suitableForRetail;
  const whatsappMessage = `${t.whatsappMsg.requestQuoteFor} 1 x ${product.name} (${size.label}).`;

  function handleAddToCart() {
    addItem({
      productSlug: product.slug,
      productName: product.name,
      sizeId: size.id,
      sizeLabel: size.label,
      unitPrice: size.price,
      quantity: size.minQty ?? 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid w-full max-w-lg gap-0 overflow-hidden rounded-[28px] bg-white shadow-2xl sm:max-w-2xl sm:grid-cols-2"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-green-900 shadow-md transition hover:bg-white"
          >
            <X size={18} />
          </button>

          <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-cream-2 to-white sm:h-auto">
            {size.image ? (
              <Image src={size.image} alt={`${product.name} — ${size.label}`} fill className="object-contain p-6" />
            ) : (
              <PlaceholderArt tone={TONE_BY_CATEGORY[product.category]} className="h-full w-full" />
            )}
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <span className="w-fit rounded-full bg-green-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-green-800">
              {categoryLabel}
            </span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-green-900">{size.label}</h3>
            <p className="text-sm text-muted">{product.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75 line-clamp-3">{product.description}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-green-900/5 px-2.5 py-1 text-[11px] font-semibold text-green-800">
                {suitableFor}
              </span>
              <span className="rounded-full bg-green-900/5 px-2.5 py-1 text-[11px] font-semibold text-green-800">
                {t.featuredShowcase.availableNationwide}
              </span>
              {product.category === "wholesale" && (
                <span className="rounded-full bg-gold-500/15 px-2.5 py-1 text-[11px] font-semibold text-gold-700">
                  {t.featuredShowcase.wholesaleAvailable}
                </span>
              )}
            </div>

            <p className="mt-5 text-sm font-semibold text-gold-700">{t.productCard.contactPricing}</p>

            <div className="mt-3 flex flex-col gap-2.5">
              <Button
                href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                variant="gold"
                size="md"
                fullWidth
              >
                <Zap size={15} /> {t.productCard.requestQuote}
              </Button>
              <Button variant="line" size="md" onClick={handleAddToCart} fullWidth>
                {added ? <Check size={16} /> : <ShoppingCart size={15} />}
                {added ? t.featuredShowcase.addedToCart : t.productCard.addToCart}
              </Button>
              <Link
                href={`/products/${product.slug}?size=${size.id}`}
                className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-green-900 transition hover:text-gold-700"
              >
                {t.featuredShowcase.viewFullDetails} <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
