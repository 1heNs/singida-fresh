"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Clock, Users, X } from "lucide-react";

type Recipe = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image?: string;
  servings: string;
  ingredients: string[];
  steps: string[];
};

export function RecipeDetailModal({
  recipe,
  tone,
  onClose,
}: {
  recipe: Recipe;
  tone: "bottle" | "field" | "people";
  onClose: () => void;
}) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.97 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl sm:max-w-2xl sm:max-h-[85vh]"
      >
        <button
          onClick={onClose}
          aria-label={t.vlogsPage.close}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-green-900 shadow-md transition hover:bg-white"
        >
          <X size={18} />
        </button>

        <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-56">
          {recipe.image ? (
            <Image src={recipe.image} alt={recipe.title} fill className="object-cover" />
          ) : (
            <PlaceholderArt tone={tone} className="h-full w-full" />
          )}
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          <span className="w-fit rounded-full bg-green-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-green-800">
            {recipe.category}
          </span>
          <h3 className="mt-3 font-display text-2xl font-semibold text-green-900">{recipe.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{recipe.excerpt}</p>

          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-green-800">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} /> {recipe.readTime} {t.vlogsPage.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users size={15} /> {recipe.servings}
            </span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-gold-700">{t.vlogsPage.ingredientsLabel}</h4>
              <ul className="mt-2.5 flex flex-col gap-2 text-sm text-ink/80">
                {recipe.ingredients.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-gold-700">{t.vlogsPage.instructionsLabel}</h4>
              <ol className="mt-2.5 flex flex-col gap-3 text-sm text-ink/80">
                {recipe.steps.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-900 text-xs font-bold text-gold-400">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
