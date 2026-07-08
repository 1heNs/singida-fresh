import { Hero } from "@/components/home/Hero";
import { TrustStats } from "@/components/home/TrustStats";
import { Categories } from "@/components/home/Categories";
import { FeaturedShowcase } from "@/components/home/FeaturedShowcase";
import { WhyUs } from "@/components/home/WhyUs";
import { QualityProcess } from "@/components/home/QualityProcess";
import { CtaBanner } from "@/components/home/CtaBanner";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStats />
      <Categories />
      <FeaturedShowcase />
      <WhyUs />
      <QualityProcess />
      <CtaBanner />
    </>
  );
}
