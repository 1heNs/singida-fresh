"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { buildDistributorWhatsAppMessage, buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { CheckCircle2 } from "lucide-react";

const BUSINESS_TYPE_KEYS = ["sole", "limited", "partnership", "cooperative"] as const;
const DEMAND_KEYS = ["under500", "to2000", "to10000", "over10000"] as const;

export function DistributorForm() {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    email: "",
    tin: "",
    businessType: BUSINESS_TYPE_KEYS[0] as string,
    region: "",
    monthlyDemand: DEMAND_KEYS[0] as string,
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/distributors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const message = buildDistributorWhatsAppMessage(
        {
          businessName: form.businessName,
          ownerName: form.ownerName,
          phone: form.phone,
          region: form.region,
          businessType: t.distributorForm.businessTypes[form.businessType as keyof typeof t.distributorForm.businessTypes],
          monthlyDemand: t.distributorForm.demands[form.monthlyDemand as keyof typeof t.distributorForm.demands],
        },
        lang
      );
      window.open(buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, message), "_blank");
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-[24px] border border-green-900/10 bg-white p-8 text-center">
        <CheckCircle2 size={44} className="mx-auto mb-3 text-green-700" />
        <h3 className="text-xl font-semibold text-green-900">{t.distributorForm.successTitle}</h3>
        <p className="mt-2 text-sm text-muted">{t.distributorForm.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[24px] border border-green-900/10 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder={t.common.businessName} value={form.businessName} onChange={(e) => update("businessName", e.target.value)} className="input" />
        <input required placeholder={t.distributorForm.ownerName} value={form.ownerName} onChange={(e) => update("ownerName", e.target.value)} className="input" />
        <input required placeholder={t.common.phone} value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input" />
        <input required type="email" placeholder={t.contactForm.emailAddress} value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
        <input required placeholder={t.distributorForm.tin} value={form.tin} onChange={(e) => update("tin", e.target.value)} className="input" />
        <input required placeholder={t.distributorForm.region} value={form.region} onChange={(e) => update("region", e.target.value)} className="input" />
        <select value={form.businessType} onChange={(e) => update("businessType", e.target.value)} className="input">
          {BUSINESS_TYPE_KEYS.map((key) => (
            <option key={key} value={key}>{t.distributorForm.businessTypes[key]}</option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-muted">{t.distributorForm.monthlyDemand}</p>
        <div className="flex flex-wrap gap-2">
          {DEMAND_KEYS.map((key) => (
            <button
              type="button"
              key={key}
              onClick={() => update("monthlyDemand", key)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                form.monthlyDemand === key ? "border-green-800 bg-green-800 text-white" : "border-green-900/15"
              }`}
            >
              {t.distributorForm.demands[key]}
            </button>
          ))}
        </div>
      </div>
      <Button type="submit" variant="gold" size="lg" disabled={submitting}>
        {submitting ? t.common.submitting : t.distributorForm.submit}
      </Button>

      <style jsx global>{`
        .input {
          width: 100%;
          border-radius: 14px;
          border: 1px solid rgba(18, 59, 34, 0.15);
          padding: 0.65rem 0.9rem;
          font-size: 0.9rem;
          outline: none;
          background: white;
        }
        .input:focus {
          border-color: #1b4d2e;
        }
      `}</style>
    </form>
  );
}
