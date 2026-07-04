"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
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
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-[24px] border border-green-900/10 bg-white p-8 text-center">
        <CheckCircle2 size={44} className="mx-auto mb-3 text-green-700" />
        <h3 className="text-xl font-semibold text-green-900">Message Sent!</h3>
        <p className="mt-2 text-sm text-muted">We&rsquo;ll get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-[24px] border border-green-900/10 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Your Name" value={form.name} onChange={(e) => update("name", e.target.value)} className="input" />
        <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => update("email", e.target.value)} className="input" />
      </div>
      <input placeholder="Phone Number (optional)" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input" />
      <textarea required placeholder="How can we help?" rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} className="input" />
      <Button type="submit" variant="gold" size="lg" disabled={submitting}>
        {submitting ? "Sending..." : "Send Message"}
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
