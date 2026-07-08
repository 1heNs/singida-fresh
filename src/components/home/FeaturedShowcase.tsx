"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductQuickViewModal } from "@/components/products/ProductQuickViewModal";
import { products } from "@/lib/data/products";
import { Product, ProductSize } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { localizeProduct } from "@/lib/i18n/localizeProduct";
import { useCartStore } from "@/lib/store/cart";
import { cn } from "@/lib/utils";
import { Check, ChevronLeft, ChevronRight, Droplet, Eye, MapPin, Plus } from "lucide-react";

const SHOWCASE_ITEMS: { productSlug: string; sizeId: string }[] = [
  { productSlug: "retail-refined-sunflower-oil", sizeId: "1l" },
  { productSlug: "retail-refined-sunflower-oil", sizeId: "3l" },
  { productSlug: "retail-refined-sunflower-oil", sizeId: "5l" },
  { productSlug: "retail-refined-sunflower-oil", sizeId: "8.5kg-jerrycan" },
  { productSlug: "retail-refined-sunflower-oil", sizeId: "8.5kg-bucket" },
  { productSlug: "wholesale-cartons", sizeId: "10l-jerrycan" },
  { productSlug: "wholesale-cartons", sizeId: "10l-bucket" },
  { productSlug: "wholesale-cartons", sizeId: "17kg-jerrycan" },
  { productSlug: "wholesale-cartons", sizeId: "17kg-bucket" },
  { productSlug: "wholesale-cartons", sizeId: "20l-jerrycan" },
  { productSlug: "wholesale-cartons", sizeId: "20l-bucket" },
];

const AUTO_SCROLL_PX_PER_SEC = 40;

export function FeaturedShowcase() {
  const { t } = useLanguage();
  const addItem = useCartStore((s) => s.addItem);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [quickView, setQuickView] = useState<{ product: Product; size: ProductSize } | null>(null);

  const cards: { product: Product; size: ProductSize }[] = SHOWCASE_ITEMS.flatMap(({ productSlug, sizeId }) => {
    const rawProduct = products.find((p) => p.slug === productSlug);
    if (!rawProduct) return [];
    const product = localizeProduct(rawProduct, t);
    const size = product.sizes.find((s) => s.id === sizeId);
    if (!size) return [];
    return [{ product, size }];
  });

  // Render the set twice so the track can loop seamlessly.
  const loopedCards = [...cards, ...cards];

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let frame: number;
    let last = performance.now();

    function tick(now: number) {
      const dt = (now - last) / 1000;
      last = now;
      if (el && !paused) {
        const halfWidth = el.scrollWidth / 2;
        el.scrollLeft += AUTO_SCROLL_PX_PER_SEC * dt;
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  function scroll(direction: "left" | "right") {
    const el = scrollerRef.current;
    if (!el) return;
    setPaused(true);
    el.scrollBy({ left: direction === "left" ? -300 : 300, behavior: "smooth" });
    window.setTimeout(() => setPaused(false), 700);
  }

  function quickAdd(product: Product, size: ProductSize, key: string) {
    addItem({
      productSlug: product.slug,
      productName: product.name,
      sizeId: size.id,
      sizeLabel: size.label,
      unitPrice: size.price,
      quantity: size.minQty ?? 1,
    });
    setAddedId(key);
    window.setTimeout(() => setAddedId(null), 1500);
  }

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-green-600/10 blur-3xl" />

      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            eyebrow={t.featuredShowcase.eyebrow}
            title={t.featuredShowcase.title}
            description={t.featuredShowcase.description}
            className="mb-0"
          />
          <div className="flex items-center gap-3">
            <Button href="/products" variant="line" size="md">
              {t.featuredShowcase.viewAll}
            </Button>
            <div className="hidden gap-2.5 sm:flex">
              <button
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-green-900/15 bg-white text-green-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-green-800 hover:bg-green-800 hover:text-white hover:shadow-md"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-green-900/15 bg-white text-green-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-green-800 hover:bg-green-800 hover:text-white hover:shadow-md"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </Container>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-cream to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-cream to-transparent sm:w-24" />

        <div
          ref={scrollerRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className={cn(
            "flex gap-6 overflow-x-auto px-5 pb-6 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-[calc((100vw-1180px)/2+20px)] [&::-webkit-scrollbar]:hidden",
            paused && "snap-x snap-mandatory"
          )}
        >
          {loopedCards.map(({ product, size }, i) => {
            const key = `${size.id}-${i}`;
            const categoryLabel = t.productCatalog.tabs[product.category];
            const suitableFor =
              product.category === "wholesale" ? t.featuredShowcase.suitableForWholesale : t.featuredShowcase.suitableForRetail;

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % cards.length) * 0.05, ease: "easeOut" }}
                className="group relative flex w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] border border-green-900/10 bg-gradient-to-b from-white to-cream-2/60 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-2 hover:border-gold-500/40 hover:shadow-[0_28px_56px_-18px_rgba(12,42,23,0.28)] sm:w-[280px]"
              >
                {/* Image area — ~65% of the card */}
                <div className="relative h-[230px] w-full overflow-hidden bg-gradient-to-br from-cream-2 to-white sm:h-[250px]">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/25 blur-2xl" />
                  </div>

                  <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-green-800 shadow-sm backdrop-blur-sm">
                    {categoryLabel}
                  </span>
                  {product.category === "wholesale" && (
                    <span className="absolute right-3.5 top-3.5 z-10 rounded-full bg-gold-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-green-950 shadow-sm">
                      {t.featuredShowcase.wholesaleAvailable}
                    </span>
                  )}

                  {size.image ? (
                    <Image
                      src={size.image}
                      alt={`${product.name} — ${size.label}`}
                      fill
                      className="relative object-contain p-5 drop-shadow-[0_16px_20px_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-900/5 text-green-800 ring-1 ring-green-900/10">
                        <Droplet size={26} strokeWidth={1.5} />
                      </span>
                    </div>
                  )}

                  {/* Floating quick-add button */}
                  <button
                    onClick={() => quickAdd(product, size, key)}
                    aria-label={t.productCard.addToCart}
                    className="absolute bottom-3.5 right-3.5 z-10 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-green-900 text-white opacity-0 shadow-lg transition-all duration-300 hover:bg-green-800 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {addedId === key ? <Check size={18} /> : <Plus size={18} />}
                  </button>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col px-5 pb-5 pt-4 text-center sm:px-6 sm:pb-6">
                  <h3 className="min-h-[2.7em] text-base font-bold leading-tight text-green-900 sm:text-lg">
                    {size.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted sm:text-sm">{t.featuredShowcase.subtitle}</p>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-semibold text-green-800/80">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} /> {t.featuredShowcase.availableNationwide}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted">{suitableFor}</p>

                  <div className="mt-4 flex flex-col gap-2">
                    <Button
                      href={`/products/${product.slug}?size=${size.id}`}
                      variant="green"
                      size="sm"
                      fullWidth
                      className="transition-transform duration-300 group-hover:scale-[1.02]"
                    >
                      {t.featuredShowcase.cta} →
                    </Button>
                    <button
                      onClick={() => setQuickView({ product, size })}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-semibold text-green-900/70 transition hover:text-gold-700"
                    >
                      <Eye size={13} /> {t.featuredShowcase.quickView}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {quickView && (
        <ProductQuickViewModal
          product={quickView.product}
          size={quickView.size}
          onClose={() => setQuickView(null)}
        />
      )}
    </section>
  );
}
