import { Container } from "@/components/ui/Container";

const STATS = [
  { value: "20+", label: "Years of Experience" },
  { value: "500K+", label: "Customers Served" },
  { value: "5", label: "Nationwide Branches" },
  { value: "50K+", label: "Orders Delivered" },
];

export function TrustStats() {
  return (
    <section className="border-y border-green-900/10 bg-white py-10">
      <Container className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl font-bold text-green-900 sm:text-4xl">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted sm:text-sm">{stat.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
