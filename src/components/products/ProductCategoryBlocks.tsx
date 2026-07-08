"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ArrowUpRight } from "lucide-react";

const BLOCKS = [
  { key: "retail", image: "/products.png", imageClass: "object-contain scale-[1.35] translate-y-[6%]" },
  { key: "wholesale", image: "/process/packaging.jpg", imageClass: "object-cover" },
  { key: "industrial", image: "/process/refining.jpg", imageClass: "object-cover" },
] as const;

export function ProductCategoryBlocks() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20">
      <Container size="wide">
        <SectionHeading
          eyebrow={t.productsPage.categoriesEyebrow}
          title={t.productsPage.categoriesTitle}
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {BLOCKS.map(({ key, image, imageClass }, i) => {
            const copy = t.productsPage.categories[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              >
                <Link
                  href={`/products?category=${key}#catalog`}
                  className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[28px] shadow-[0_20px_50px_-20px_rgba(12,42,23,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-18px_rgba(12,42,23,0.45)]"
                >
                  <div className="absolute inset-0 bg-green-950">
                    <Image
                      src={image}
                      alt={copy.title}
                      fill
                      className={`transition-transform duration-700 group-hover:scale-110 ${imageClass}`}
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/55 to-transparent" />

                  <div className="relative z-10 p-7 sm:p-8">
                    <h3 className="font-display text-2xl font-bold !text-white sm:text-[26px]">{copy.title}</h3>
                    <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-white/80">{copy.description}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold-400 transition-transform duration-300 group-hover:translate-x-1">
                      {copy.cta} <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
