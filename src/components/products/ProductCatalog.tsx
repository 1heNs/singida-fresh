"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/lib/types";
import { ProductCard } from "@/components/products/ProductCard";

const TABS = [
  { value: "all", label: "All Products" },
  { value: "retail", label: "Retail" },
  { value: "wholesale", label: "Wholesale" },
  { value: "industrial", label: "Industrial" },
];

export function ProductCatalog({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = searchParams.get("category") ?? "all";
  const [query, setQuery] = useState("");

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
    router.push(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setCategory(tab.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                activeCategory === tab.value
                  ? "border-green-800 bg-green-800 text-white"
                  : "border-green-900/15 bg-white text-ink hover:border-green-800"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full border border-green-900/15 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-800"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-green-900/20 p-10 text-center text-muted">
          No products match your search. Try a different keyword or category.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
