"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ProductCatalog({ products }: { products: Product[] }) {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = searchParams.get("category") ?? "all";
  const [query, setQuery] = useState("");

  const TABS = [
    { value: "all", label: t.productCatalog.tabs.all },
    { value: "retail", label: t.productCatalog.tabs.retail },
    { value: "wholesale", label: t.productCatalog.tabs.wholesale },
    { value: "industrial", label: t.productCatalog.tabs.industrial },
  ];

  const filtered = useMemo(() => {
    return products
      .filter((p) => activeCategory === "all" || p.category === activeCategory)
      .filter((p) => {
        if (!query.trim()) return true;
        const haystack = `${p.name} ${p.description} ${p.tagline}`.toLowerCase();
        return haystack.includes(query.toLowerCase());
      });
  }, [products, activeCategory, query]);

  function setCategory(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") params.delete("category");
    else params.set("category", value);
    router.push(`/products${params.toString() ? `?${params.toString()}` : ""}#catalog`, { scroll: false });
  }

  return (
    <div id="catalog" className="scroll-mt-28">
      <SectionHeading
        eyebrow={t.productsPage.eyebrow}
        title={t.productsPage.heading}
        description={t.productsPage.subheading}
      />
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setCategory(tab.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
                activeCategory === tab.value
                  ? "border-green-800 bg-green-800 text-white shadow-[0_8px_20px_-8px_rgba(12,42,23,0.5)]"
                  : "border-green-900/15 bg-white text-ink hover:border-green-800 hover:-translate-y-0.5"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.productCatalog.searchPlaceholder}
            className="w-full rounded-full border border-green-900/15 bg-white py-3 pl-11 pr-4 text-sm shadow-sm outline-none transition focus:border-green-800 focus:shadow-[0_8px_20px_-10px_rgba(12,42,23,0.3)]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-[24px] border border-dashed border-green-900/20 p-10 text-center text-muted">
          {t.productCatalog.noResults}
        </p>
      ) : (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
