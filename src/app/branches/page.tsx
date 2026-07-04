import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BranchLocator } from "@/components/branches/BranchLocator";

export const metadata: Metadata = {
  title: "Branch Locator",
  description: "Find your nearest Singida Fresh branch in Arusha, Dar es Salaam, Dodoma, Mwanza or Singida.",
};

export default function BranchesPage() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow="Popote Ulipo, Tupo Pamoja Nawe"
          title="Find Your Nearest Branch"
          description="We proudly serve customers across Tanzania through branches in Arusha, Singida, Dodoma, Mwanza and Dar es Salaam."
        />
        <BranchLocator />
      </Container>
    </section>
  );
}
