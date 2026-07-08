"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { BadgeCheck, Headset, Percent, ShieldCheck, Truck, Users, Zap } from "lucide-react";

const BENEFIT_ICONS = [Percent, Truck, BadgeCheck, Headset];

export function CtaBanner() {
  const { t } = useLanguage();
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="overflow-hidden rounded-[32px] shadow-[0_20px_60px_-20px_rgba(12,42,23,0.45)]">
          {/* Dark green hero */}
          <div className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-900 to-[#081f12] text-white">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-green-600/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_20%_0%,rgba(255,255,255,0.05)_0%,transparent_60%)]" />

            <div className="relative grid items-center gap-12 px-8 py-16 sm:px-14 sm:py-20 md:grid-cols-[1.05fr_0.95fr] md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-center md:text-left"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-[12px] font-bold tracking-wide text-gold-400">
                  <Zap size={13} /> {t.ctaBanner.fastResponse}
                </span>
                <h2 className="mx-auto mt-5 max-w-xl font-display text-[30px] font-semibold leading-[1.15] !text-white sm:text-[42px]">
                  {t.ctaBanner.title}
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-white/75 sm:text-base md:mx-0">
                  {t.ctaBanner.description}
                </p>

                <div className="mt-9 flex flex-col items-center gap-3 md:items-start">
                  <Button
                    href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, "Hello Singida Fresh, I would like to request a quote.")}
                    target="_blank"
                    rel="noreferrer"
                    variant="whatsapp"
                    size="lg"
                    className="w-full shadow-[0_14px_32px_-10px_rgba(37,211,102,0.55)] sm:w-auto"
                  >
                    {t.ctaBanner.requestQuote}
                  </Button>
                  <div className="flex flex-wrap justify-center gap-2.5 md:justify-start">
                    <Button href="/wholesale" variant="gold" size="sm">
                      {t.ctaBanner.orderWholesale}
                    </Button>
                    <Button href="/distributors" variant="ghost" size="sm" className="border-white/30 text-white/90">
                      {t.ctaBanner.becomeDistributor}
                    </Button>
                    <Button
                      href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, "Hello Singida Fresh, I'd like to talk to your sales team.")}
                      target="_blank"
                      rel="noreferrer"
                      variant="line"
                      size="sm"
                      className="border-white/30 bg-transparent text-white/90 hover:bg-white/10"
                    >
                      {t.ctaBanner.talkToSales}
                    </Button>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="relative mx-auto hidden w-full max-w-md md:block"
              >
                <div className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/20 blur-[60px]" />

                <div className="relative animate-float">
                  <Image
                    src="/hero-products.jpeg"
                    alt="Singida Fresh product lineup"
                    width={1280}
                    height={615}
                    className="h-auto w-full rounded-[26px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-[26px] bg-gradient-to-t from-green-950/70 to-transparent" />

                  <div className="absolute -left-5 -top-5 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-xl">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-700 text-white">
                      <ShieldCheck size={14} />
                    </span>
                    <span className="text-xs font-bold text-green-900">{t.ctaBanner.pureBadge}</span>
                  </div>

                  <div className="absolute -bottom-4 -right-4 rounded-2xl bg-green-950 px-4 py-2.5 shadow-xl">
                    <p className="text-[11px] font-semibold text-white/70">{t.ctaBanner.trustedSince}</p>
                    <p className="font-display text-lg font-bold text-gold-400">2004</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Yellow distributor strip */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative flex flex-col gap-7 bg-gradient-to-r from-gold-500 to-gold-400 px-8 py-9 sm:px-14 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
          >
            <div className="flex items-start gap-4 lg:items-center lg:gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-950 text-gold-400 shadow-lg">
                <Users size={24} />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold leading-tight text-green-950 sm:text-[26px]">
                  {t.distributorStrip.title}
                </h3>
                <p className="mt-1.5 text-sm text-green-950/75">{t.distributorStrip.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 lg:flex-nowrap lg:justify-start lg:border-x lg:border-green-950/15 lg:px-8">
              {t.distributorStrip.benefits.map((benefit, i) => {
                const Icon = BENEFIT_ICONS[i];
                return (
                  <div key={benefit} className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70 text-green-800">
                      <Icon size={14} />
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-green-950 sm:text-[13px]">{benefit}</span>
                  </div>
                );
              })}
            </div>

            <Button href="/distributors" variant="green" size="lg" className="w-full shrink-0 lg:w-auto">
              {t.distributorStrip.cta}
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
