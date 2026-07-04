import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { recipes, getRecipe } from "@/lib/data/recipes";
import { Container } from "@/components/ui/Container";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { ChevronLeft } from "lucide-react";

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) return {};
  return { title: recipe.title, description: recipe.excerpt };
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  return (
    <section className="py-10 sm:py-14">
      <Container className="max-w-3xl">
        <Link href="/recipes" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-green-800 hover:underline">
          <ChevronLeft size={16} /> Back to Recipes
        </Link>
        <PlaceholderArt tone="recipe" className="aspect-video w-full rounded-[26px]" />
        <span className="mt-6 inline-block text-xs font-bold uppercase tracking-wide text-gold-700">
          {recipe.category} &middot; {recipe.readTime}
        </span>
        <h1 className="mt-2 text-3xl font-semibold text-green-900 sm:text-4xl">{recipe.title}</h1>
        <div className="prose mt-6 flex flex-col gap-4 text-ink/85">
          {recipe.content.map((paragraph, i) => (
            <p key={i} className="leading-relaxed">{paragraph}</p>
          ))}
        </div>
      </Container>
    </section>
  );
}
