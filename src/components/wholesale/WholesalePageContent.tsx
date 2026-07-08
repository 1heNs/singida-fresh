"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WholesaleForm } from "@/components/forms/WholesaleForm";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { BadgeCheck, Headset, PackageCheck, Percent, Truck } from "lucide-react";

export function WholesalePageContent() {
  const { t } = useLanguage();

  const BENEFITS = [
    { icon: Percent, ...t.wholesalePage.benefits.prices },
    { icon: PackageCheck, ...t.wholesalePage.benefits.discounts },
    { icon: Headset, ...t.wholesalePage.benefits.manager },
    { icon: Truck, ...t.wholesalePage.benefits.delivery },
    { icon: BadgeCheck, ...t.wholesalePage.benefits.support },
  ];

  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow={t.wholesalePage.eyebrow}
          title={t.wholesalePage.heading}
          description={t.wholesalePage.subheading}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-900 text-gold-400">
                <Icon size={20} />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-green-900">{title}</h3>
              <p className="mt-1.5 text-xs text-muted">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-green-900">{t.wholesalePage.formHeading}</h2>
            <p className="mt-2 text-muted">{t.wholesalePage.formSubheading}</p>
          </div>
          <WholesaleForm />
        </div>
      </Container>
    </section>
  );
}
