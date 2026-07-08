"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DistributorForm } from "@/components/forms/DistributorForm";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Handshake, MapPinned, TrendingUp, Truck } from "lucide-react";

export function DistributorsPageContent() {
  const { t } = useLanguage();

  const PERKS = [
    { icon: TrendingUp, ...t.distributorsPage.perks.margins },
    { icon: MapPinned, ...t.distributorsPage.perks.territory },
    { icon: Truck, ...t.distributorsPage.perks.supply },
    { icon: Handshake, ...t.distributorsPage.perks.partnership },
  ];

  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow={t.distributorsPage.eyebrow}
          title={t.distributorsPage.heading}
          description={t.distributorsPage.subheading}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map(({ icon: Icon, title, description }) => (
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
            <h2 className="text-2xl font-semibold text-green-900">{t.distributorsPage.formHeading}</h2>
            <p className="mt-2 text-muted">{t.distributorsPage.formSubheading}</p>
          </div>
          <DistributorForm />
        </div>
      </Container>
    </section>
  );
}
