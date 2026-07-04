"use client";

import { useEffect, useState } from "react";
import { Product } from "@/lib/types";
import { formatTZS } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Save } from "lucide-react";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [drafts, setDrafts] = useState<Record<string, number>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/products")
      .then((r) => r.json())
      .then((data) => setProducts(data.products));
  }, []);

  function draftKey(slug: string, sizeId: string) {
    return `${slug}::${sizeId}`;
  }

  async function savePrice(slug: string, sizeId: string) {
    const key = draftKey(slug, sizeId);
    const price = drafts[key];
    if (price === undefined) return;
    setSavingKey(key);
    try {
      await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, sizeId, price }),
      });
      setProducts((prev) =>
        prev.map((p) =>
          p.slug === slug
            ? { ...p, sizes: p.sizes.map((s) => (s.id === sizeId ? { ...s, price } : s)) }
            : p
        )
      );
      setSavedKey(key);
      setTimeout(() => setSavedKey((current) => (current === key ? null : current)), 2000);
    } finally {
      setSavingKey(null);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-green-900">Products & Pricing</h1>
      <p className="mt-1 text-sm text-muted">Edit prices below — changes apply instantly on the storefront.</p>

      <div className="mt-6 flex flex-col gap-6">
        {products.map((product) => (
          <div key={product.slug} className="rounded-2xl border border-green-900/10 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-700">{product.category}</p>
            <h2 className="mt-1 text-lg font-semibold text-green-900">{product.name}</h2>
            <div className="mt-4 flex flex-col gap-3">
              {product.sizes.map((size) => {
                const key = draftKey(product.slug, size.id);
                const value = drafts[key] ?? size.price;
                return (
                  <div key={size.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-green-900/10 p-3">
                    <span className="w-48 text-sm font-semibold">{size.label}</span>
                    <span className="text-xs text-muted">Current: {product.requestQuoteOnly ? "Quote only" : formatTZS(size.price)}</span>
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
                      className="ml-auto w-32 rounded-lg border border-green-900/15 px-3 py-1.5 text-sm"
                    />
                    <Button size="sm" variant="line" onClick={() => savePrice(product.slug, size.id)} disabled={savingKey === key}>
                      <Save size={14} /> {savedKey === key ? "Saved!" : "Save"}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
