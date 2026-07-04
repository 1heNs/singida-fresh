import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = [
  {
    slug: "retail",
    tone: "bottle" as const,
    title: "Retail",
    description: "Perfect for households — bottles and jerrycans in every size your family needs.",
  },
  {
    slug: "wholesale",
    tone: "field" as const,
    title: "Wholesale",
    description: "Cartons and jerrycans for shops, supermarkets, hotels, restaurants and caterers.",
  },
  {
    slug: "industrial",
    tone: "factory" as const,
    title: "Industrial",
    description: "Bulk drums and contract supply for food manufacturers and large kitchens.",
  },
];

export function Categories() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Shop By Need"
          title="One Trusted Oil, For Every Kitchen"
          description="Whether you're cooking for your family or supplying a hotel, we have the right size and price for you."
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group overflow-hidden rounded-[22px] border border-green-900/10 bg-white shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-card-hover)]"
            >
              <PlaceholderArt tone={cat.tone} className="h-40 w-full" />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-green-900">{cat.title}</h3>
                  <ArrowUpRight size={18} className="text-gold-700 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="mt-2 text-sm text-muted">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
