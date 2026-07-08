import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Singida Fresh's history, vision, mission, core values, sustainability commitments, and future plans since 2004.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
