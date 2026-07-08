import type { Metadata } from "next";
import { DistributorsPageContent } from "@/components/distributors/DistributorsPageContent";

export const metadata: Metadata = {
  title: "Become a Distributor",
  description: "Apply to become a Singida Fresh distributor and grow your business across Tanzania.",
};

export default function DistributorsPage() {
  return <DistributorsPageContent />;
}
