"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ShieldCheck, Sparkles } from "lucide-react";

export function ProductsHero() {
  const { t } = useLanguage();

  return (
    <section className="pt-6 sm:pt-10">
      <Container size="wide">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-green-800 via-green-900 to-[#081f12] shadow-[0_30px_70px_-25px_rgba(12,42,23,0.5)]">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-green-600/20 blur-3xl" />

          <div className="relative grid items-center gap-10 px-6 py-14 sm:px-10 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:px-16 lg:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-[12px] font-bold tracking-wide text-gold-400">
                <Sparkles size={13} /> {t.productsPage.hero.badge}
              </span>
              <h1 className="mx-auto mt-5 max-w-[19ch] font-display text-[34px] font-semibold leading-[1.1] !text-white sm:text-[46px] lg:mx-0">
                {t.productsPage.hero.headline}
              </h1>
              <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/75 sm:text-base lg:mx-0">
                {t.productsPage.hero.description}
              </p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Button href="/products?category=retail#catalog" variant="gold" size="lg" className="w-full sm:w-auto">
                  {t.productsPage.hero.ctaRetail}
                </Button>
                <Button
                  href="/products?category=wholesale#catalog"
                  variant="ghost"
                  size="lg"
                  className="w-full border-white/30 sm:w-auto"
                >
                  {t.productsPage.hero.ctaWholesale}
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-lg"
            >
              <div className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/20 blur-[70px]" />
              <div className="relative animate-float">
                <Image
                  src="/hero-products.jpeg"
                  alt="Singida Fresh refined sunflower oil — perfect for every meal"
                  width={1125}
                  height={643}
                  className="h-auto w-full rounded-[26px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"
                  priority
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-[26px] bg-gradient-to-t from-green-950/70 to-transparent" />
                <div className="absolute -left-5 -top-5 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-xl">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-700 text-white">
                    <ShieldCheck size={14} />
                  </span>
                  <span className="text-xs font-bold text-green-900">100% Pure</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
