"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ChevronRight, Factory, FlaskConical, Filter, PackageCheck, Tractor, Truck, Wheat } from "lucide-react";

type StepKey = "farm" | "seeds" | "extraction" | "refining" | "testing" | "packaging" | "delivery";

const STEP_META: { key: StepKey; icon: typeof Tractor; image?: string }[] = [
  { key: "farm", icon: Tractor, image: "/process/farm.jpg" },
  { key: "seeds", icon: Wheat, image: "/process/seeds.jpg" },
  { key: "extraction", icon: Factory, image: "/process/extraction.jpg" },
  { key: "refining", icon: Filter, image: "/process/refining.jpg" },
  { key: "testing", icon: FlaskConical, image: "/process/testing.jpg" },
  { key: "packaging", icon: PackageCheck, image: "/process/packaging.jpg" },
  { key: "delivery", icon: Truck, image: "/process/delivery.jpg" },
];

const COLUMNS = 4;

export function QualityProcess() {
  const { t } = useLanguage();
  const steps = t.qualityProcess.steps;

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={t.qualityProcess.eyebrow}
          title={t.qualityProcess.title}
          description={t.qualityProcess.description}
          align="center"
        />
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEP_META.map(({ key, icon: Icon, image }, i) => {
            const { title, description } = steps[key];
            const isRowEnd = (i + 1) % COLUMNS === 0;
            const isLast = i === STEP_META.length - 1;

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % COLUMNS) * 0.08, ease: "easeOut" }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_10px_30px_-14px_rgba(12,42,23,0.2)] ring-1 ring-green-900/[0.06] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_28px_56px_-16px_rgba(12,42,23,0.3)]"
              >
                <div className="relative h-[190px] w-full overflow-hidden bg-gradient-to-br from-green-800 via-green-900 to-[#0b2415]">
                  {image ? (
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_45%)]" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-gold-400 ring-1 ring-white/15">
                          <Icon size={28} strokeWidth={1.5} />
                        </span>
                      </div>
                    </>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-green-950 shadow-sm">
                    {t.qualityProcess.step} {i + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-6 py-6">
                  <h3 className="text-lg font-bold leading-snug text-green-900 sm:text-xl">{title}</h3>
                  <p className="mt-2 min-h-[70px] text-sm leading-relaxed text-muted">{description}</p>
                </div>

                {!isRowEnd && !isLast && (
                  <span className="absolute -right-4 top-[95px] z-10 hidden h-8 w-8 items-center justify-center rounded-full bg-white text-green-800 shadow-md ring-1 ring-green-900/10 lg:flex">
                    <ChevronRight size={16} />
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
