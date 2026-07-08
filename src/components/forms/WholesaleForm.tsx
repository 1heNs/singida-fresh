"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { buildWholesaleWhatsAppMessage, buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { products as rawProducts } from "@/lib/data/products";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { localizeProduct } from "@/lib/i18n/localizeProduct";
import { CheckCircle2 } from "lucide-react";

const BUYER_TYPE_KEYS = ["shop", "supermarket", "restaurant", "hotel", "distributor", "factory"] as const;
const VOLUME_KEYS = ["under100", "to500", "to2000", "over2000"] as const;

export function WholesaleForm() {
  const { t, lang } = useLanguage();
  const products = rawProducts.map((p) => localizeProduct(p, t));
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    contactName: "",
    phone: "",
    email: "",
    region: "",
    buyerType: BUYER_TYPE_KEYS[0] as string,
    monthlyVolume: VOLUME_KEYS[0] as string,
    productSlug: rawProducts[0].slug,
    sizeId: rawProducts[0].sizes[0].id,
    cartons: "",
    message: "",
  });

  const selectedProduct = products.find((p) => p.slug === form.productSlug) ?? products[0];

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateProduct(productSlug: string) {
    const product = products.find((p) => p.slug === productSlug) ?? products[0];
    setForm((prev) => ({ ...prev, productSlug, sizeId: product.sizes[0].id }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const size = selectedProduct.sizes.find((s) => s.id === form.sizeId);
    try {
      await fetch("/api/wholesale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          productName: selectedProduct.name,
          sizeLabel: size?.label,
        }),
      });
      const message = buildWholesaleWhatsAppMessage(
        {
          businessName: form.businessName,
          contactName: form.contactName,
          phone: form.phone,
          region: form.region,
          buyerType: t.wholesaleForm.buyerTypes[form.buyerType as keyof typeof t.wholesaleForm.buyerTypes],
          monthlyVolume: t.wholesaleForm.volumes[form.monthlyVolume as keyof typeof t.wholesaleForm.volumes],
          product: selectedProduct.name,
          size: size?.label,
          cartons: form.cartons,
          message: form.message,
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
        <h3 className="text-xl font-semibold text-green-900">{t.wholesaleForm.successTitle}</h3>
        <p className="mt-2 text-sm text-muted">{t.wholesaleForm.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[24px] border border-green-900/10 bg-white p-6">
      <p className="text-sm text-muted">{t.wholesaleForm.intro}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder={t.common.businessName} value={form.businessName} onChange={(e) => update("businessName", e.target.value)} className="input" />
        <input required placeholder={t.wholesaleForm.contactName} value={form.contactName} onChange={(e) => update("contactName", e.target.value)} className="input" />
        <input required placeholder={t.common.phone} value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input" />
        <input type="email" placeholder={t.common.email} value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
        <input required placeholder={t.wholesaleForm.location} value={form.region} onChange={(e) => update("region", e.target.value)} className="input" />
        <select value={form.buyerType} onChange={(e) => update("buyerType", e.target.value)} className="input">
          {BUYER_TYPE_KEYS.map((key) => (
            <option key={key} value={key}>{t.wholesaleForm.buyerTypes[key]}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">{t.wholesaleForm.productSelected}</span>
          <select value={form.productSlug} onChange={(e) => updateProduct(e.target.value)} className="input">
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">{t.wholesaleForm.sizeSelected}</span>
          <select value={form.sizeId} onChange={(e) => update("sizeId", e.target.value)} className="input">
            {selectedProduct.sizes.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">{t.wholesaleForm.cartons}</span>
          <input
            required
            type="number"
            min={1}
            placeholder={t.wholesaleForm.cartonsPlaceholder}
            value={form.cartons}
            onChange={(e) => update("cartons", e.target.value)}
            className="input"
          />
        </label>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-muted">{t.wholesaleForm.monthlyVolume}</p>
        <div className="flex flex-wrap gap-2">
          {VOLUME_KEYS.map((key) => (
            <button
              type="button"
              key={key}
              onClick={() => update("monthlyVolume", key)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                form.monthlyVolume === key ? "border-green-800 bg-green-800 text-white" : "border-green-900/15"
              }`}
            >
              {t.wholesaleForm.volumes[key]}
            </button>
          ))}
        </div>
      </div>
      <textarea
        placeholder={t.wholesaleForm.notesPlaceholder}
        rows={3}
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        className="input"
      />
      <Button type="submit" variant="gold" size="lg" disabled={submitting}>
        {submitting ? t.common.sending : t.wholesaleForm.submit}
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
