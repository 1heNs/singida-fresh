import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WholesaleForm } from "@/components/forms/WholesaleForm";
import { BadgeCheck, Headset, PackageCheck, Percent, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Wholesale",
  description: "Wholesale pricing, bulk discounts and dedicated account support for shops, hotels, restaurants and supermarkets.",
};

const BENEFITS = [
  { icon: Percent, title: "Lower Prices", description: "Unlock better per-litre pricing the moment your order qualifies as bulk." },
  { icon: PackageCheck, title: "Bulk Discounts", description: "The more you order, the more you save — scaled discounts on cartons and jerrycans." },
  { icon: Headset, title: "Dedicated Account Manager", description: "A single point of contact for repeat orders, invoicing and support." },
  { icon: Truck, title: "Fast Delivery", description: "Priority scheduling from your nearest branch's fleet." },
  { icon: BadgeCheck, title: "Business Support", description: "Guidance on stock planning and standing orders for your business." },
];

export default function WholesalePage() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow="Wholesale Partners"
          title="Grow Your Business With Singida Fresh"
          description="Built for retail shops, supermarkets, hotels, restaurants, caterers and distributors who need volume and reliability."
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
            <h2 className="text-2xl font-semibold text-green-900">Request Wholesale Pricing</h2>
            <p className="mt-2 text-muted">
              Tell us about your business and estimated monthly volume — our wholesale team will respond within one
              business day with pricing and next steps.
            </p>
          </div>
          <WholesaleForm />
        </div>
      </Container>
    </section>
  );
}
