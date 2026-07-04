"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { buildWholesaleWhatsAppMessage, buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { CheckCircle2 } from "lucide-react";

const BUYER_TYPES = ["shop", "supermarket", "restaurant", "hotel", "distributor", "factory"];
const VOLUMES = ["Under 100L", "100L – 500L", "500L – 2,000L", "2,000L+"];

export function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    contactName: "",
    phone: "",
    email: "",
    region: "",
    buyerType: BUYER_TYPES[0],
    monthlyVolume: VOLUMES[0],
    message: "",
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/wholesale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const message = buildWholesaleWhatsAppMessage(form);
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
        <h3 className="text-xl font-semibold text-green-900">Request Sent!</h3>
        <p className="mt-2 text-sm text-muted">
          Our wholesale team will contact you within one business day. We&rsquo;ve also opened WhatsApp for a faster response.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[24px] border border-green-900/10 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Business Name" value={form.businessName} onChange={(e) => update("businessName", e.target.value)} className="input" />
        <input required placeholder="Contact Name" value={form.contactName} onChange={(e) => update("contactName", e.target.value)} className="input" />
        <input required placeholder="Phone Number" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input" />
        <input type="email" placeholder="Email (optional)" value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
        <input required placeholder="Region / City" value={form.region} onChange={(e) => update("region", e.target.value)} className="input" />
        <select value={form.buyerType} onChange={(e) => update("buyerType", e.target.value)} className="input">
          {BUYER_TYPES.map((type) => (
            <option key={type} value={type} className="capitalize">{type}</option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-muted">Estimated Monthly Volume</p>
        <div className="flex flex-wrap gap-2">
          {VOLUMES.map((v) => (
            <button
              type="button"
              key={v}
              onClick={() => update("monthlyVolume", v)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                form.monthlyVolume === v ? "border-green-800 bg-green-800 text-white" : "border-green-900/15"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <textarea
        placeholder="Anything else we should know? (optional)"
        rows={3}
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        className="input"
      />
      <Button type="submit" variant="gold" size="lg" disabled={submitting}>
        {submitting ? "Sending..." : "Request Wholesale Pricing"}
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
