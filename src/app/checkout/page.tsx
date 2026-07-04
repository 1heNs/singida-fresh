"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useCartStore, getCouponDiscountRate } from "@/lib/store/cart";
import { formatTZS } from "@/lib/utils";
import { branches } from "@/lib/data/branches";
import { BuyerType, OrderCustomer } from "@/lib/types";
import { buildOrderWhatsAppMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { CheckCircle2 } from "lucide-react";

const BUYER_TYPES: { value: BuyerType; label: string }[] = [
  { value: "home", label: "Home" },
  { value: "shop", label: "Shop" },
  { value: "restaurant", label: "Restaurant" },
  { value: "hotel", label: "Hotel" },
  { value: "supermarket", label: "Supermarket" },
  { value: "distributor", label: "Distributor" },
  { value: "factory", label: "Factory" },
  { value: "wholesale", label: "Wholesale" },
];

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const couponCode = useCartStore((s) => s.couponCode);
  const deliveryNotes = useCartStore((s) => s.deliveryNotes);
  const clearCart = useCartStore((s) => s.clearCart);

  const discountRate = getCouponDiscountRate(couponCode);
  const total = subtotal - subtotal * discountRate;

  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    buyerType: "home" as BuyerType,
    location: "",
    address: "",
    fulfillment: "delivery" as "pickup" | "delivery",
    branchId: branches[0].id,
    payment: "mobile_money" as "cash" | "mobile_money" | "bank_transfer",
    notes: deliveryNotes,
  });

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
      address: form.fulfillment === "delivery" ? form.address : "Branch Pickup",
      fulfillment: form.fulfillment,
      branchId: form.branchId,
      payment: form.payment,
      notes: form.notes || undefined,
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer, items }),
      });
      const data = await res.json();
      const orderId = data.order?.id ?? "PENDING";

      const branch = branches.find((b) => b.id === form.branchId);
      const message = buildOrderWhatsAppMessage({ orderId, customer, items, total, branch });
      const waLink = buildWhatsAppLink(branch?.whatsapp ?? "255677107378", message);

      setConfirmedOrderId(orderId);
      clearCart();
      window.open(waLink, "_blank");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedOrderId) {
    return (
      <Container className="py-24 text-center">
        <CheckCircle2 size={56} className="mx-auto mb-4 text-green-700" />
        <h1 className="text-3xl font-semibold text-green-900">Order Received!</h1>
        <p className="mt-2 text-muted">
          Your order <strong>#{confirmedOrderId}</strong> has been submitted. We&rsquo;ve opened WhatsApp so you can
          confirm details with our team.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/products" variant="line">Continue Shopping</Button>
          <Button href="/" variant="gold">Back to Home</Button>
        </div>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-2xl font-semibold text-green-900">Your cart is empty</h1>
        <Button href="/products" variant="gold" className="mt-6">Shop Products</Button>
      </Container>
    );
  }

  return (
    <section className="py-12">
      <Container className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <h1 className="text-3xl font-semibold text-green-900">Checkout</h1>

          <div className="rounded-[24px] border border-green-900/10 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-green-900">Your Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" required>
                <input required value={form.name} onChange={(e) => update("name", e.target.value)} className="input" />
              </Field>
              <Field label="Phone Number" required>
                <input required value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+255 7xx xxx xxx" className="input" />
              </Field>
              <Field label="Email (optional)">
                <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
              </Field>
              <Field label="Buying For">
                <select value={form.buyerType} onChange={(e) => update("buyerType", e.target.value as BuyerType)} className="input">
                  {BUYER_TYPES.map((b) => (
                    <option key={b.value} value={b.value}>{b.label}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          <div className="rounded-[24px] border border-green-900/10 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-green-900">Delivery or Pickup</h2>
            <div className="mb-4 flex gap-3">
              {(["delivery", "pickup"] as const).map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => update("fulfillment", option)}
                  className={`flex-1 rounded-2xl border-2 py-3 text-sm font-bold capitalize transition ${
                    form.fulfillment === option ? "border-green-800 bg-green-50 text-green-900" : "border-green-900/10 text-muted"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nearest Branch">
                <select value={form.branchId} onChange={(e) => update("branchId", e.target.value)} className="input">
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </Field>
              <Field label="City / Location" required>
                <input required value={form.location} onChange={(e) => update("location", e.target.value)} className="input" />
              </Field>
            </div>
            {form.fulfillment === "delivery" && (
              <div className="mt-4">
                <Field label="Delivery Address" required>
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
          </div>

          <div className="rounded-[24px] border border-green-900/10 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-green-900">Payment</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  { value: "cash", label: "Cash" },
                  { value: "mobile_money", label: "Mobile Money" },
                  { value: "bank_transfer", label: "Bank Transfer" },
                ] as const
              ).map((option) => (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => update("payment", option.value)}
                  className={`rounded-2xl border-2 py-3 text-sm font-bold transition ${
                    form.payment === option.value ? "border-green-800 bg-green-50 text-green-900" : "border-green-900/10 text-muted"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className="mt-4">
              <Field label="Notes (optional)">
                <textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={2} className="input" />
              </Field>
            </div>
          </div>

          <Button type="submit" variant="gold" size="lg" disabled={submitting}>
            {submitting ? "Submitting..." : "Place Order & Send via WhatsApp"}
          </Button>
        </form>

        <aside className="h-fit rounded-[24px] border border-green-900/10 bg-white p-6">
          <h2 className="text-lg font-semibold text-green-900">Order Summary</h2>
          <div className="mt-4 flex flex-col gap-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.productName} ({item.sizeLabel}) x{item.quantity}</span>
                <span className="font-semibold">{formatTZS(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-dashed border-green-900/10 pt-4 text-base font-bold text-green-900">
            <span>Total</span>
            <span>{formatTZS(total)}</span>
          </div>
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
