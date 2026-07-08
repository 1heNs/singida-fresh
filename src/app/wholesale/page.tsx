import type { Metadata } from "next";
import { WholesalePageContent } from "@/components/wholesale/WholesalePageContent";

export const metadata: Metadata = {
  title: "Wholesale",
  description: "Wholesale pricing, bulk discounts and dedicated account support for shops, hotels, restaurants and supermarkets.",
};

export default function WholesalePage() {
  return <WholesalePageContent />;
}
