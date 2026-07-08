"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/lib/store/cart";
import { branches as rawBranches } from "@/lib/data/branches";
import { BuyerType, OrderCustomer } from "@/lib/types";
import { buildQuoteWhatsAppMessage, buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { localizeBranch } from "@/lib/i18n/localizeBranch";
import { CheckCircle2 } from "lucide-react";

export default function QuoteRequestPage() {
  const { t, lang } = useLanguage();
  const branches = rawBranches.map((b) => localizeBranch(b, t));
  const items = useCartStore((s) => s.items);
  const deliveryNotes = useCartStore((s) => s.deliveryNotes);
  const clearCart = useCartStore((s) => s.clearCart);

  const [submitting, setSubmitting] = useState(false);
  const [confirmedRequestId, setConfirmedRequestId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    buyerType: "home" as BuyerType,
    location: "",
    address: "",
    fulfillment: "delivery" as "pickup" | "delivery",
    branchId: branches[0].id,
    notes: deliveryNotes,
  });

  const BUYER_TYPES: { value: BuyerType; label: string }[] = (
    Object.keys(t.checkoutPage.buyerTypes) as (keyof typeof t.checkoutPage.buyerTypes)[]
  ).map((value) => ({ value: value as BuyerType, label: t.checkoutPage.buyerTypes[value] }));

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);

    const customer: OrderCustomer = {
      name: form.name,
      phone: form.phone,
      email: form.email || undefined,
      buyerType: form.buyerType,
      location: form.location,
      address: form.fulfillment === "delivery" ? form.address : t.checkoutPage.pickup,
      fulfillment: form.fulfillment,
      branchId: form.branchId,
      payment: "cash",
      notes: form.notes || undefined,
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer, items }),
      });
      const data = await res.json();
      const requestId = data.order?.id ?? "PENDING";

      const displayCustomer = { ...customer, buyerType: t.checkoutPage.buyerTypes[form.buyerType] as BuyerType };
      const message = buildQuoteWhatsAppMessage({ requestId, customer: displayCustomer, items }, lang);
      const waLink = buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, message);

      setConfirmedRequestId(requestId);
      clearCart();
      window.open(waLink, "_blank");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedRequestId) {
    return (
      <Container className="py-24 text-center">
        <CheckCircle2 size={56} className="mx-auto mb-4 text-green-700" />
        <h1 className="text-3xl font-semibold text-green-900">{t.checkoutPage.confirmTitle}</h1>
        <p className="mt-2 text-muted">
          {t.checkoutPage.confirmBody} (#{confirmedRequestId})
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/products" variant="line">{t.common.continueShopping}</Button>
          <Button href="/" variant="gold">{t.common.backToHome}</Button>
        </div>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-2xl font-semibold text-green-900">{t.checkoutPage.emptyTitle}</h1>
        <Button href="/products" variant="gold" className="mt-6">{t.common.shopProducts}</Button>
      </Container>
    );
  }

  return (
    <section className="py-12">
      <Container className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-semibold text-green-900">{t.checkoutPage.heading}</h1>
            <p className="mt-2 text-sm text-muted">{t.checkoutPage.subheading}</p>
          </div>

          <div className="rounded-[24px] border border-green-900/10 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-green-900">{t.checkoutPage.yourDetails}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t.checkoutPage.fullName} required>
                <input required value={form.name} onChange={(e) => update("name", e.target.value)} className="input" />
              </Field>
              <Field label={t.common.phone} required>
                <input required value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder={t.checkoutPage.phonePlaceholder} className="input" />
              </Field>
              <Field label={t.common.email}>
                <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
              </Field>
              <Field label={t.checkoutPage.buyingFor}>
                <select value={form.buyerType} onChange={(e) => update("buyerType", e.target.value as BuyerType)} className="input">
                  {BUYER_TYPES.map((b) => (
                    <option key={b.value} value={b.value}>{b.label}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          <div className="rounded-[24px] border border-green-900/10 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-green-900">{t.checkoutPage.deliveryOrPickup}</h2>
            <div className="mb-4 flex gap-3">
              {(["delivery", "pickup"] as const).map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => update("fulfillment", option)}
                  className={`flex-1 rounded-2xl border-2 py-3 text-sm font-bold transition ${
                    form.fulfillment === option ? "border-green-800 bg-green-50 text-green-900" : "border-green-900/10 text-muted"
                  }`}
                >
                  {option === "delivery" ? t.checkoutPage.delivery : t.checkoutPage.pickup}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t.checkoutPage.nearestBranch}>
                <select value={form.branchId} onChange={(e) => update("branchId", e.target.value)} className="input">
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </Field>
              <Field label={t.checkoutPage.cityLocation} required>
                <input required value={form.location} onChange={(e) => update("location", e.target.value)} className="input" />
              </Field>
            </div>
            {form.fulfillment === "delivery" && (
              <div className="mt-4">
                <Field label={t.checkoutPage.deliveryAddress} required>
                  <textarea
                    required
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    rows={3}
                    className="input"
                  />
                </Field>
              </div>
            )}
            <div className="mt-4">
              <Field label={t.checkoutPage.notesOptional}>
                <textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={2} className="input" />
              </Field>
            </div>
          </div>

          <Button type="submit" variant="gold" size="lg" disabled={submitting}>
            {submitting ? t.common.sending : t.checkoutPage.submit}
          </Button>
        </form>

        <aside className="h-fit rounded-[24px] border border-green-900/10 bg-white p-6">
          <h2 className="text-lg font-semibold text-green-900">{t.checkoutPage.yourRequest}</h2>
          <div className="mt-4 flex flex-col gap-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.productName} ({item.sizeLabel})</span>
                <span className="font-semibold">x{item.quantity}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-xl bg-green-50 p-3 text-xs text-green-800">{t.checkoutPage.noPricesNotice}</p>
        </aside>
      </Container>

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
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}
