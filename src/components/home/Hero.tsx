"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SmartOrderModal } from "@/components/products/SmartOrderModal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import {
  Award,
  Calendar,
  Droplet,
  Leaf,
  MapPinned,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";

export function Hero() {
  const { t } = useLanguage();

  const FEATURES = [
    { icon: Leaf, ...t.hero.features.pure },
    { icon: Droplet, ...t.hero.features.fortified },
    { icon: Award, ...t.hero.features.healthy },
    { icon: ShieldCheck, ...t.hero.features.refined },
  ];

  const STATS = [
    { icon: Calendar, ...t.hero.stats.founded },
    { icon: MapPinned, ...t.hero.stats.branches },
    { icon: Users, ...t.hero.stats.families },
    { icon: Droplet, ...t.hero.stats.pure },
    { icon: Truck, ...t.hero.stats.delivery },
  ];

  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="relative lg:min-h-[640px]">
        {/* Full-bleed lifestyle photograph — desktop: bleeds off the right edge of the page */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] lg:block">
          <Image
            src="/1l-lifestyle.jpg"
            alt="Singida Fresh refined sunflower oil bottle in a sunlit kitchen with fresh vegetables and a home-cooked meal"
            fill
            className="object-cover object-center"
            priority
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #fbf8f0 0%, rgba(251,248,240,0.92) 12%, rgba(251,248,240,0.55) 28%, rgba(251,248,240,0) 50%)",
            }}
          />
        </div>

        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-green-600/10 blur-3xl" />

        <Container className="relative z-10 pb-0 pt-16 md:pt-20 lg:flex lg:min-h-[640px] lg:items-center lg:py-0">
          {/* Mobile / tablet: full-width banner photo above the text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative -mx-5 mb-8 h-[260px] overflow-hidden sm:h-[320px] lg:hidden"
          >
            <Image
              src="/1l-lifestyle.jpg"
              alt="Singida Fresh refined sunflower oil bottle in a sunlit kitchen with fresh vegetables and a home-cooked meal"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/10 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 max-w-xl lg:max-w-[540px]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-green-800/20 bg-green-50 px-4 py-2 text-[13px] font-bold tracking-wide text-green-800">
              {t.hero.badge}
            </span>
            <h1 className="mt-5 text-[clamp(34px,6vw,58px)] font-semibold leading-[1.05] text-green-900">
              {t.hero.headline1} <br />
              {t.hero.headline2}{" "}
              <span className="text-gold-600">{t.hero.headline3}</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-ink/75">{t.hero.description}</p>

            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-4 lg:grid-cols-2">
              {FEATURES.map(({ icon: Icon, title, subtitle }) => (
                <div key={title} className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-green-700 text-green-700">
                    <Icon size={16} />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[13px] font-bold text-green-900">{title}</p>
                    <p className="text-[11px] text-muted">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <SmartOrderModal trigger={(openModal) => (
                <Button variant="green" size="lg" onClick={openModal}>
                  <ShoppingBag size={18} /> {t.hero.ctaOrder}
                </Button>
              )} />
              <Button href="/products" variant="gold" size="lg">
                {t.hero.ctaShop}
              </Button>
              <Button href="/distributors" variant="line" size="lg">
                <Truck size={18} /> {t.hero.ctaDistributor}
              </Button>
            </div>
          </motion.div>
        </Container>
      </div>

      <Container className="relative z-10 pb-10 pt-10 md:pb-20 md:pt-14">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 rounded-[26px] bg-gradient-to-br from-green-900 to-green-950 px-6 py-7 shadow-[var(--shadow-card-hover)] sm:justify-between sm:px-10">
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <div key={label + i} className="flex items-center gap-3">
              <Icon size={22} className="shrink-0 text-gold-400" strokeWidth={1.75} />
              <div>
                <p className="text-base font-bold leading-tight text-white sm:text-lg">{value}</p>
                <p className="text-xs leading-tight text-white/70">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 text-white">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="h-10 w-full sm:h-14">
          <path fill="currentColor" d="M0,24 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
