import type { Metadata } from "next";
import { VlogsPageContent } from "@/components/vlogs/VlogsPageContent";

export const metadata: Metadata = {
  title: "Vlogs & Recipes",
  description: "Watch our latest vlogs and discover delicious recipes made with Singida Fresh refined sunflower oil.",
};

export default function VlogsPage() {
  return <VlogsPageContent />;
}
