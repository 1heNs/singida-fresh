import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { recipes } from "@/lib/data/recipes";

export const metadata: Metadata = {
  title: "Recipes & Tips",
  description: "Cooking recipes, healthy living tips and business advice from Singida Fresh.",
};

export default function RecipesPage() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow="Recipes & Blog"
          title="Cooking Inspiration & Healthy Living Tips"
          description="Practical recipes and advice for families, kitchens, and businesses using Singida Fresh oil."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <Link
              key={recipe.slug}
              href={`/recipes/${recipe.slug}`}
              className="group overflow-hidden rounded-[22px] border border-green-900/10 bg-white shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-card-hover)]"
            >
              <PlaceholderArt tone="recipe" className="h-48 w-full" />
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wide text-gold-700">
                  {recipe.category} &middot; {recipe.readTime}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-green-900 group-hover:underline">{recipe.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{recipe.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
