"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildContactWhatsAppMessage, buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const message = buildContactWhatsAppMessage(form, lang);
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
        <h3 className="text-xl font-semibold text-green-900">{t.contactForm.successTitle}</h3>
        <p className="mt-2 text-sm text-muted">{t.contactForm.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[24px] border border-green-900/10 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder={t.contactForm.yourName} value={form.name} onChange={(e) => update("name", e.target.value)} className="input" />
        <input required type="email" placeholder={t.contactForm.emailAddress} value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
      </div>
      <input placeholder={t.contactForm.phoneOptional} value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input" />
      <textarea required placeholder={t.contactForm.messagePlaceholder} rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} className="input" />
      <Button type="submit" variant="gold" size="lg" disabled={submitting}>
        {submitting ? t.common.sending : t.contactForm.submit}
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
