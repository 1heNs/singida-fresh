"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function BackToProductsLink() {
  const { t } = useLanguage();
  return (
    <Link href="/products" className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-green-800 hover:underline">
      <ChevronLeft size={16} /> {t.productCard.backToProducts}
    </Link>
  );
}

export function AlsoNeedHeading() {
  const { t } = useLanguage();
  return <h2 className="mb-6 text-2xl font-semibold text-green-900">{t.productCard.alsoNeed}</h2>;
}
