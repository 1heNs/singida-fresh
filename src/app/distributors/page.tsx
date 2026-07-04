import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DistributorForm } from "@/components/forms/DistributorForm";
import { Handshake, MapPinned, TrendingUp, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Become a Distributor",
  description: "Apply to become a Singida Fresh distributor and grow your business across Tanzania.",
};

const PERKS = [
  { icon: TrendingUp, title: "Attractive Margins", description: "Distributor-level pricing built for sustainable growth." },
  { icon: MapPinned, title: "Territory Support", description: "Structured regional coverage to reduce overlap and competition." },
  { icon: Truck, title: "Reliable Supply", description: "Consistent stock availability backed by our factory in Singida." },
  { icon: Handshake, title: "Long-Term Partnership", description: "We invest in distributors who grow with us for the long run." },
];

export default function DistributorsPage() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow="Distributor Network"
          title="Become a Singida Fresh Distributor"
          description="Join our growing network of distributors bringing trusted refined sunflower oil to every corner of Tanzania."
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
            <h2 className="text-2xl font-semibold text-green-900">Distributor Application</h2>
            <p className="mt-2 text-muted">
              Fill in your business details below. Our team reviews every application and reaches out with regional
              availability, pricing tiers, and onboarding support.
            </p>
          </div>
          <DistributorForm />
        </div>
      </Container>
    </section>
  );
}
