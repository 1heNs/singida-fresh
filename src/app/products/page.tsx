import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow="Catalog"
          title="Shop Singida Fresh Refined Sunflower Oil"
          description="Retail bottles for the home, wholesale cartons for shops and hotels, and industrial bulk for manufacturers."
        />
        <Suspense>
          <ProductCatalog products={products} />
        </Suspense>
      </Container>
    </section>
  );
}
