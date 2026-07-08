"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { RecipeDetailModal } from "@/components/vlogs/RecipeDetailModal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Clock, ChefHat, CalendarClock } from "lucide-react";

const TONES = ["bottle", "field", "people", "bottle", "field", "people"] as const;
const COMING_SOON_COUNT = 5;

export function VlogsPageContent() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedRecipe = selectedIndex !== null ? t.vlogsPage.recipes[selectedIndex] : null;

  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_-10%,#2b7a47_0%,#123b22_45%,#0c2a17_100%)] py-20 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/45 bg-gold-500/15 px-4 py-2 text-[13px] font-bold tracking-wide text-gold-400">
            {t.vlogsPage.badge}
          </span>
          <h1 className="mt-5 max-w-2xl text-[clamp(30px,5vw,48px)] font-semibold leading-tight !text-white">
            {t.vlogsPage.heading}
          </h1>
          <p className="mt-4 max-w-xl text-white/80">{t.vlogsPage.subheading}</p>
        </Container>
      </section>

      <section id="mapishi" className="scroll-mt-28 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={t.vlogsPage.mapishiEyebrow}
            title={t.vlogsPage.mapishiTitle}
            description={t.vlogsPage.mapishiDescription}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.vlogsPage.recipes.map((recipe, i) => (
              <button
                key={recipe.title}
                onClick={() => setSelectedIndex(i)}
                className="group overflow-hidden rounded-[22px] border border-green-900/10 bg-white text-left shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  {recipe.image ? (
                    <Image
                      src={recipe.image}
                      alt={recipe.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <PlaceholderArt
                      tone={TONES[i % TONES.length]}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-green-950/0 opacity-0 transition-all duration-300 group-hover:bg-green-950/40 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-green-900">
                      <ChefHat size={14} /> {t.vlogsPage.viewRecipe}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-gold-700">
                    <span>{recipe.category}</span>
                    <span className="flex items-center gap-1 text-muted normal-case">
                      <Clock size={13} /> {recipe.readTime} {t.vlogsPage.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-green-900">{recipe.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{recipe.excerpt}</p>
                </div>
              </button>
            ))}
            {Array.from({ length: COMING_SOON_COUNT }).map((_, i) => (
              <div
                key={`coming-soon-${i}`}
                className="flex flex-col overflow-hidden rounded-[22px] border border-dashed border-green-900/15 bg-cream-2/40"
              >
                <div className="flex h-48 w-full items-center justify-center bg-green-900/5">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-900/10 text-green-800">
                    <CalendarClock size={26} strokeWidth={1.5} />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-green-900">{t.vlogsPage.comingSoonTitle}</h3>
                  <p className="mt-1.5 text-sm text-muted">{t.vlogsPage.comingSoonBody}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <AnimatePresence>
        {selectedRecipe && (
          <RecipeDetailModal
            recipe={selectedRecipe}
            tone={TONES[selectedIndex! % TONES.length]}
            onClose={() => setSelectedIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
