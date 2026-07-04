"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Invalid credentials");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm rounded-[26px] border border-green-900/10 bg-white p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-900 text-gold-400">
            <Sun size={22} />
          </span>
          <h1 className="mt-4 text-xl font-semibold text-green-900">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Sign in to manage Singida Fresh</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <input
            required
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-2xl border border-green-900/15 px-4 py-3 text-sm outline-none focus:border-green-800"
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-green-900/15 px-4 py-3 text-sm outline-none focus:border-green-800"
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" variant="gold" size="lg" disabled={submitting} fullWidth>
            <Lock size={16} /> {submitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
