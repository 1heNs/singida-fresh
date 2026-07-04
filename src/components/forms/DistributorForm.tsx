"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { buildDistributorWhatsAppMessage, buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { CheckCircle2 } from "lucide-react";

const BUSINESS_TYPES = ["Sole Proprietorship", "Limited Company", "Partnership", "Cooperative"];
const DEMANDS = ["Under 500L", "500L – 2,000L", "2,000L – 10,000L", "10,000L+"];

export function DistributorForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    email: "",
    tin: "",
    businessType: BUSINESS_TYPES[0],
    region: "",
    monthlyDemand: DEMANDS[0],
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
      const message = buildDistributorWhatsAppMessage(form);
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
        <h3 className="text-xl font-semibold text-green-900">Application Submitted!</h3>
        <p className="mt-2 text-sm text-muted">
          Our distribution team will review your application and reach out within 2-3 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[24px] border border-green-900/10 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Business Name" value={form.businessName} onChange={(e) => update("businessName", e.target.value)} className="input" />
        <input required placeholder="Owner Name" value={form.ownerName} onChange={(e) => update("ownerName", e.target.value)} className="input" />
        <input required placeholder="Phone Number" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
        <input required placeholder="TIN (Tax ID Number)" value={form.tin} onChange={(e) => update("tin", e.target.value)} className="input" />
        <input required placeholder="Region / City" value={form.region} onChange={(e) => update("region", e.target.value)} className="input" />
        <select value={form.businessType} onChange={(e) => update("businessType", e.target.value)} className="input">
          {BUSINESS_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-muted">Estimated Monthly Demand</p>
        <div className="flex flex-wrap gap-2">
          {DEMANDS.map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => update("monthlyDemand", d)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                form.monthlyDemand === d ? "border-green-800 bg-green-800 text-white" : "border-green-900/15"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
      <Button type="submit" variant="gold" size="lg" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Distributor Application"}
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
