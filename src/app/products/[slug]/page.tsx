import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { products as seedProducts } from "@/lib/data/products";
import { getStoreProduct, getStoreProducts } from "@/lib/store/server-store";
import { Container } from "@/components/ui/Container";
import { ProductDetailPurchase } from "@/components/products/ProductDetailPurchase";
import { ProductCard } from "@/components/products/ProductCard";
import { BackToProductsLink, AlsoNeedHeading } from "@/components/products/ProductPageText";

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
    <section className="py-10 pb-24 sm:pb-14 sm:py-14">
      <Container>
        <BackToProductsLink />

        <Suspense>
          <ProductDetailPurchase product={product} />
        </Suspense>

        <div className="mt-20">
          <AlsoNeedHeading />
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
