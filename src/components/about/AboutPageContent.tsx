"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import {
  BadgeCheck,
  Boxes,
  Factory,
  Handshake,
  HeartPulse,
  Lightbulb,
  Recycle,
  Scale,
  Sprout,
  Target,
  Truck,
  Users,
  Droplets,
  Leaf,
  Briefcase,
  GraduationCap,
} from "lucide-react";

export function AboutPageContent() {
  const { t } = useLanguage();

  const CORE_VALUES = [
    { icon: BadgeCheck, ...t.aboutPage.coreValues.quality },
    { icon: Handshake, ...t.aboutPage.coreValues.customer },
    { icon: Scale, ...t.aboutPage.coreValues.integrity },
    { icon: Lightbulb, ...t.aboutPage.coreValues.innovation },
    { icon: Users, ...t.aboutPage.coreValues.local },
    { icon: HeartPulse, ...t.aboutPage.coreValues.health },
    { icon: Leaf, ...t.aboutPage.coreValues.sustainability },
  ];

  const SUSTAINABILITY_FOCUS = [
    { icon: Sprout, ...t.aboutPage.sustainability.sourcing },
    { icon: Leaf, ...t.aboutPage.sustainability.environment },
    { icon: Recycle, ...t.aboutPage.sustainability.waste },
    { icon: Droplets, ...t.aboutPage.sustainability.resources },
    { icon: Lightbulb, ...t.aboutPage.sustainability.innovation },
  ];

  const SOCIAL_IMPACT = [
    { icon: Sprout, ...t.aboutPage.socialImpact.empowering },
    { icon: Briefcase, ...t.aboutPage.socialImpact.jobs },
    { icon: GraduationCap, ...t.aboutPage.socialImpact.investing },
    { icon: Handshake, ...t.aboutPage.socialImpact.partnerships },
  ];

  const FUTURE_PLANS = [
    { icon: Factory, ...t.aboutPage.futurePlans.production },
    { icon: Truck, ...t.aboutPage.futurePlans.market },
    { icon: Boxes, ...t.aboutPage.futurePlans.diversifying },
    { icon: Leaf, ...t.aboutPage.futurePlans.sustainability },
    { icon: Handshake, ...t.aboutPage.futurePlans.socialImpact },
  ];

  const MARKETS = Object.values(t.aboutPage.markets);
  const MARKET_BULLETS = Object.values(t.aboutPage.marketBullets);

  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_-10%,#2b7a47_0%,#123b22_45%,#0c2a17_100%)] py-20 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/45 bg-gold-500/15 px-4 py-2 text-[13px] font-bold tracking-wide text-gold-400">
            {t.aboutPage.badge}
          </span>
          <h1 className="mt-5 max-w-2xl text-[clamp(30px,5vw,48px)] font-semibold leading-tight text-white">
            {t.aboutPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-white/80">{t.aboutPage.heroDescription}</p>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[24px] border border-green-900/10 bg-white p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-800">
              <Target size={22} />
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-green-900">{t.aboutPage.visionTitle}</h2>
            <p className="mt-2 text-ink/80">{t.aboutPage.visionBody}</p>
          </div>
          <div className="rounded-[24px] border border-green-900/10 bg-white p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-800">
              <Handshake size={22} />
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-green-900">{t.aboutPage.missionTitle}</h2>
            <p className="mt-2 text-ink/80">{t.aboutPage.missionBody}</p>
          </div>
        </Container>
      </section>

      <section className="bg-green-50/60 py-16">
        <Container>
          <SectionHeading eyebrow={t.aboutPage.valuesEyebrow} title={t.aboutPage.valuesTitle} align="center" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={20} />
                </span>
                <h3 className="mt-3 font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-sm text-muted">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[26px] shadow-[0_20px_50px_-20px_rgba(12,42,23,0.35)] lg:max-w-none">
              <Image
                src="/market-distribution.jpg"
                alt="Singida Fresh sunflower oil bottle"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <SectionHeading eyebrow={t.aboutPage.marketEyebrow} title={t.aboutPage.marketTitle} />
              <div className="flex flex-wrap gap-2">
                {MARKETS.map((m) => (
                  <span key={m} className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">
                    {m}
                  </span>
                ))}
              </div>
              <ul className="mt-5 space-y-2 text-sm text-ink/80">
                {MARKET_BULLETS.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-green-50/60 py-16">
        <Container>
          <SectionHeading eyebrow={t.aboutPage.sustainabilityEyebrow} title={t.aboutPage.sustainabilityTitle} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SUSTAINABILITY_FOCUS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={18} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-xs text-muted">{description}</p>
              </div>
            ))}
          </div>

          <SectionHeading eyebrow={t.aboutPage.communityEyebrow} title={t.aboutPage.communityTitle} className="mt-14" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_IMPACT.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={18} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-xs text-muted">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow={t.aboutPage.futureEyebrow} title={t.aboutPage.futureTitle} align="center" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {FUTURE_PLANS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-5 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={20} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-xs text-muted">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20 text-center">
        <Container>
          <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-[26px] bg-green-900 p-10 text-white">
            <h2 className="font-display text-2xl font-semibold text-white">{t.aboutPage.closingTitle}</h2>
            <p className="text-white/75">{t.aboutPage.closingBody}</p>
            <Button href="/products" variant="gold">{t.aboutPage.closingCta}</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
