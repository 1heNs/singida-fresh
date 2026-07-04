import { Hero } from "@/components/home/Hero";
import { TrustStats } from "@/components/home/TrustStats";
import { Categories } from "@/components/home/Categories";
import { WhyUs } from "@/components/home/WhyUs";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { getStoreProducts } from "@/lib/store/server-store";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export default function Home() {
  const products = getStoreProducts();
  return (
    <>
      <Hero />
      <TrustStats />
      <Categories />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Our Products"
              title="Featured Products"
              description="Order in under 60 seconds — pick a size, choose your quantity, and check out."
            />
            <Button href="/products" variant="line">
              View Full Catalog
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </section>

      <WhyUs />
      <CtaBanner />
    </>
  );
}
