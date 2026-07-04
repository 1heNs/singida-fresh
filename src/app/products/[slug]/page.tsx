import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products as seedProducts } from "@/lib/data/products";
import { getStoreProduct, getStoreProducts } from "@/lib/store/server-store";
import { Container } from "@/components/ui/Container";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { ProductDetailPurchase } from "@/components/products/ProductDetailPurchase";
import { ProductCard } from "@/components/products/ProductCard";
import { ChevronLeft } from "lucide-react";

const TONE_BY_CATEGORY = { retail: "bottle", wholesale: "field", industrial: "factory" } as const;

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return seedProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getStoreProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getStoreProduct(slug);
  if (!product) notFound();

  const related = getStoreProducts().filter((p) => p.slug !== product.slug);

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <Link href="/products" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-green-800 hover:underline">
          <ChevronLeft size={16} /> Back to Products
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <PlaceholderArt tone={TONE_BY_CATEGORY[product.category]} className="aspect-square w-full rounded-[28px]" />

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-700">{product.category}</span>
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

            <div className="mt-8">
              <ProductDetailPurchase product={product} />
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="mb-6 text-2xl font-semibold text-green-900">You may also need</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
