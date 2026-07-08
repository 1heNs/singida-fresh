import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AssistantWidget } from "@/components/assistant/AssistantWidget";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const SITE_URL = "https://www.singidafresh.example";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Singida Fresh — Tanzania's Trusted Refined Sunflower Oil",
    template: "%s | Singida Fresh",
  },
  description:
    "Order Singida Fresh refined sunflower oil online. Pure, healthy, affordable — delivered from branches in Singida, Dodoma, Dar es Salaam, Arusha & Mwanza. Retail, wholesale & distributor pricing.",
  keywords: [
    "Singida Fresh",
    "sunflower oil Tanzania",
    "mafuta ya alizeti",
    "cooking oil Tanzania",
    "wholesale cooking oil Tanzania",
    "Kilimo Kwanza",
  ],
  openGraph: {
    title: "Singida Fresh — Tanzania's Trusted Refined Sunflower Oil",
    description: "Pure. Healthy. Affordable. Made in Tanzania. Order in under 60 seconds via WhatsApp.",
    type: "website",
    locale: "en_TZ",
    siteName: "Singida Fresh",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Singida Fresh (Wild Flower Grains and Oil Mills)",
  url: SITE_URL,
  slogan: "Pure. Healthy. Everyday.",
  email: "singidafreshoil@gmail.com",
  telephone: "+255677107378",
  foundingDate: "2004",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Utemini, P.O. Box 302",
    addressLocality: "Singida",
    addressCountry: "TZ",
  },
  sameAs: ["https://www.instagram.com/singidafresh_refined_sunflower"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingButtons />
          <AssistantWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
