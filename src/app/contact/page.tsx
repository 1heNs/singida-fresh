import type { Metadata } from "next";
import { branches } from "@/lib/data/branches";
import { ContactPageContent } from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Singida Fresh — branches, phone numbers, email, WhatsApp and business hours.",
};

export default function ContactPage() {
  return <ContactPageContent branches={branches} />;
}
