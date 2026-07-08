"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ArrowUpRight } from "lucide-react";

const IMAGES = {
  retail: { src: "/products.png", imageClass: "object-contain scale-[1.35] translate-y-[6%]" },
  wholesale: { src: "/process/packaging.jpg", imageClass: "object-cover" },
  industrial: { src: "/process/refining.jpg", imageClass: "object-cover" },
} as const;

export function Categories() {
  const { t } = useLanguage();

  const CATEGORIES = [
    { slug: "retail", ...IMAGES.retail, ...t.categories.items.retail },
    { slug: "wholesale", ...IMAGES.wholesale, ...t.categories.items.wholesale },
    { slug: "industrial", ...IMAGES.industrial, ...t.categories.items.industrial },
  ];

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={t.categories.eyebrow}
          title={t.categories.title}
          description={t.categories.description}
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            >
              <Link
                href={`/products?category=${cat.slug}#catalog`}
                className="group relative flex h-[320px] flex-col justify-end overflow-hidden rounded-[22px] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="absolute inset-0 bg-green-950">
                  <Image
                    src={cat.src}
                    alt={cat.title}
                    fill
                    className={`transition-transform duration-700 group-hover:scale-110 ${cat.imageClass}`}
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/50 to-transparent" />

                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold !text-white">{cat.title}</h3>
                    <ArrowUpRight size={18} className="text-gold-400 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{cat.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
