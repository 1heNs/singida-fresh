"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { CheckCircle2, Quote, Star } from "lucide-react";

const AVATAR_COLORS = ["bg-green-700", "bg-gold-600", "bg-green-900", "bg-gold-500"];

export function WhyUs() {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.3fr_0.82fr] lg:gap-6">
          {/* Left: Why choose us checklist */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h2 className="font-display text-2xl font-bold leading-tight text-green-900 sm:text-3xl">
              {t.whyChoose.title}
            </h2>
            <div className="mt-2.5 h-1 w-14 rounded-full bg-green-700" />
            <ul className="mt-7 space-y-1">
              {t.whyChoose.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="group flex items-start gap-3 rounded-xl px-2.5 py-2 transition-colors duration-200 hover:bg-green-50"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700 transition-colors duration-200 group-hover:bg-green-700 group-hover:text-white">
                    <CheckCircle2 size={15} />
                  </span>
                  <span className="pt-0.5 text-sm text-ink/80">{benefit}</span>
                </li>
              ))}
            </ul>
            <Button href="/products" variant="green" size="md" className="mt-6">
              {t.whyChoose.cta}
            </Button>
          </motion.div>

          {/* Center: Recipe promotion banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-green-800 via-green-900 to-[#081f12] p-8 shadow-[var(--shadow-card-hover)] sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-green-600/20 blur-3xl" />

            <div className="relative z-10 max-w-[260px]">
              <h3 className="font-display text-[26px] font-extrabold leading-[1.1] !text-white sm:text-[32px]">
                {t.recipeBanner.heading}
              </h3>
              <p className="mt-3.5 text-[15px] font-medium leading-relaxed !text-white/95">{t.recipeBanner.body}</p>
              <Button href="/vlogs#mapishi" variant="gold" size="md" className="mt-6">
                {t.recipeBanner.cta}
              </Button>
            </div>

            <div className="relative z-10 mt-8 flex justify-end">
              <div className="relative w-[75%] sm:w-[68%]">
                <div className="absolute -inset-3 -z-10 rotate-2 rounded-[22px] bg-gold-500/10" />
                <Image
                  src="/1l-lifestyle.jpg"
                  alt="Singida Fresh sunflower oil bottle with a home-cooked meal"
                  width={1125}
                  height={749}
                  className="w-full -rotate-1 rounded-[18px] object-cover shadow-2xl transition-transform duration-500 hover:rotate-0 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="font-display text-2xl font-bold leading-tight text-green-900 sm:text-3xl">
              {t.testimonials.title}
            </h2>

            <div className="mt-6 rounded-[22px] border border-green-900/10 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <Quote size={26} className="text-gold-500" fill="currentColor" />
              <div className="mt-3 flex gap-0.5 text-gold-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-3 text-sm italic leading-relaxed text-ink/80">&ldquo;{t.testimonials.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-semibold text-green-900">
                — {t.testimonials.author}, {t.testimonials.location}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {AVATAR_COLORS.map((color, i) => (
                  <span
                    key={i}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-sm ${color}`}
                  >
                    {["A", "J", "M", "F"][i]}
                  </span>
                ))}
              </div>
              <p className="text-xs font-semibold text-green-900">{t.testimonials.usersStat}</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
