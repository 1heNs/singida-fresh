import type { Metadata } from "next";
import { BranchLocator } from "@/components/branches/BranchLocator";

export const metadata: Metadata = {
  title: "Branch Locator",
  description: "Find your nearest Singida Fresh branch in Arusha, Dar es Salaam, Dodoma, Mwanza or Singida.",
};

export default function BranchesPage() {
  return <BranchLocator />;
}
