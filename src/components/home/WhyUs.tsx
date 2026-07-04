import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeartPulse, ShieldCheck, Sprout, Truck } from "lucide-react";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Quality & Safety First",
    description: "Strict quality-control systems and a culture of safety in every drop of oil.",
  },
  {
    icon: HeartPulse,
    title: "Healthy & Cholesterol Free",
    description: "Rich in Vitamin E, cholesterol free, and produced for the well-being of every family.",
  },
  {
    icon: Sprout,
    title: "Local Empowerment",
    description: "We support local sunflower farmers and invest in sustainable socio-economic development.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "A modern fleet and 5 branches ensure fast, reliable delivery across Tanzania.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-green-50/60 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Why Singida Fresh"
          title="Trusted By Families & Businesses Across Tanzania"
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-[22px] border border-green-900/10 bg-white p-6 text-center shadow-[var(--shadow-card)]">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-900 text-gold-400">
                <Icon size={24} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-green-900">{title}</h3>
              <p className="mt-2 text-sm text-muted">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
