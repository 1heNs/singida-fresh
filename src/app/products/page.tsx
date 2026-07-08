import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProductsHero } from "@/components/products/ProductsHero";
import { ProductCategoryBlocks } from "@/components/products/ProductCategoryBlocks";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { getStoreProducts } from "@/lib/store/server-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Singida Fresh refined sunflower oil — retail bottles, wholesale cartons, and industrial bulk supply.",
};

export default function ProductsPage() {
  const products = getStoreProducts();
  return (
    <>
      <ProductsHero />
      <ProductCategoryBlocks />
      <section className="pb-20 pt-4 sm:pb-24">
        <Container size="wide">
          <Suspense>
            <ProductCatalog products={products} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
