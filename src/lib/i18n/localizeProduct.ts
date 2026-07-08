import { Product } from "@/lib/types";
import { Dictionary } from "@/lib/i18n/translations";

export function localizeProduct(product: Product, t: Dictionary): Product {
  const entry = t.products[product.slug as keyof typeof t.products];
  if (!entry) return product;
  return {
    ...product,
    name: entry.name,
    description: entry.description,
    badges: [...entry.badges],
    sizes: product.sizes.map((size) => ({
      ...size,
      label: entry.sizes[size.id as keyof typeof entry.sizes] ?? size.label,
    })),
  };
}
