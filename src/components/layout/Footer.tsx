"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  ArrowUp,
  BadgeCheck,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { buildNewsletterWhatsAppMessage, buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Footer() {
  const { t, lang } = useLanguage();
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const QUICK_LINKS = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.products },
    { href: "/wholesale", label: t.nav.wholesale },
    { href: "/distributors", label: t.nav.distributors },
    { href: "/branches", label: t.nav.branches },
    { href: "/vlogs", label: t.nav.vlogs },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("failed");
      const message = buildNewsletterWhatsAppMessage({ email }, lang);
      window.open(buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, message), "_blank");
      setStatus("sent");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-b from-green-950 via-green-950 to-[#061a0f] text-white/80">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-gold-500/5 blur-3xl" />

      <button
        onClick={scrollToTop}
        aria-label={t.footer.backToTop}
        className="absolute right-6 top-0 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-gold-500 text-green-950 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-[calc(50%+4px)] hover:shadow-xl sm:right-10"
      >
        <ArrowUp size={20} />
      </button>

      {/* Newsletter */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative border-b border-white/10"
      >
        <Container className="flex flex-col items-center gap-6 py-12 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white sm:text-[26px]">{t.footer.newsletterTitle}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-white/65 lg:mx-0">{t.footer.newsletterDescription}</p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full max-w-md">
            <div className="flex w-full gap-2.5">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.newsletterPlaceholder}
                className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white shadow-inner shadow-black/10 outline-none backdrop-blur-md transition-colors placeholder:text-white/40 focus:border-gold-400/70 focus:bg-white/10"
              />
              <Button type="submit" variant="gold" size="md" disabled={status === "sending"} className="shrink-0">
                {status === "sending" ? <Loader2 size={17} className="animate-spin" /> : <Send size={16} />}
              </Button>
            </div>
            <p aria-live="polite" className="mt-2.5 text-left text-xs font-semibold">
              {status === "sending" && <span className="text-white/50">{t.footer.newsletterSending}</span>}
              {status === "sent" && <span className="text-green-400">{t.footer.newsletterSent}</span>}
              {status === "error" && <span className="text-red-400">{t.footer.newsletterError}</span>}
            </p>
          </form>
        </Container>
      </motion.div>

      {/* Main columns */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      >
        <Container className="grid gap-12 py-16 lg:grid-cols-[1.3fr_0.9fr_1fr_0.9fr] lg:gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image src="/logo.png" alt="Singida Fresh" width={484} height={239} className="h-16 w-auto" />
            </Link>
            <p className="mt-4 font-display text-base font-semibold text-white">{t.footer.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">{t.footer.about}</p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold-400">{t.footer.manufacturedBy}</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-white">{t.footer.companyName}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {t.footer.trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/70"
                >
                  <BadgeCheck size={12} className="text-gold-400" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400">{t.footer.quickLinks}</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "relative inline-flex items-center transition-colors duration-200 hover:text-white",
                        active ? "font-semibold text-gold-400" : "text-white/70"
                      )}
                    >
                      {active && <span className="mr-2 h-1 w-1 rounded-full bg-gold-400" />}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400">{t.footer.contact}</h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-white/50" />
                <span className="flex flex-col">
                  <a href="tel:+255713730268" className="transition hover:text-white">+255 713 730 268</a>
                  <a href="tel:+255677107378" className="transition hover:text-white">+255 677 107 378</a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-white/50" />
                <a href="mailto:singidafreshoil@gmail.com" className="transition hover:text-white">
                  singidafreshoil@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-white/50" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Utemini+Singida+Tanzania"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Utemini, Singida, P.O. Box 302, Singida, Tanzania
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={16} className="mt-0.5 shrink-0 text-white/50" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wide text-white/45">{t.footer.businessHours}</span>
                  {t.branches.singida.hours}
                </span>
              </li>
            </ul>
            <Link
              href="/branches"
              className="mt-4 inline-block text-sm font-semibold text-gold-400 underline-offset-2 hover:underline"
            >
              {t.footer.viewBranches}
            </Link>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400">{t.footer.followUs}</h4>
            <div className="mt-4 flex gap-2.5">
              <a
                href="https://www.instagram.com/singidafresh_refined_sunflower"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888]"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1877F2]"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A66C2]"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[15px] font-bold transition-all duration-300 hover:-translate-y-1 hover:bg-black"
                aria-label="TikTok"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                  <path d="M16.6 5.82c-.9-.87-1.4-2.07-1.4-3.32h-3.02v13.1c0 1.5-1.22 2.72-2.72 2.72a2.72 2.72 0 0 1 0-5.44c.27 0 .53.04.78.11V9.66a5.78 5.78 0 0 0-.78-.05A5.75 5.75 0 0 0 3.7 15.36a5.75 5.75 0 0 0 5.76 5.76 5.75 5.75 0 0 0 5.76-5.76V9.4a7.3 7.3 0 0 0 4.28 1.38V7.76a4.85 4.85 0 0 1-2.9-1.94Z" />
                </svg>
              </a>
              <a
                href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, "Hello Singida Fresh, I have a question.")}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/90 transition-all duration-300 hover:-translate-y-1 hover:bg-[#25D366]"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 0 0 3.85 1h.01A7.94 7.94 0 0 0 20 12a7.9 7.9 0 0 0-2.4-5.68Z" />
                </svg>
              </a>
            </div>
            <p className="mt-6 text-sm text-white/70">@singidafresh_refined_sunflower</p>
          </div>
        </Container>
      </motion.div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 py-6">
        <Container className="flex flex-col items-center gap-4 text-xs text-white/55 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Singida Fresh. {t.footer.copyright}</p>
          <div className="flex items-center gap-2">
            <Link href="/privacy-policy" className="transition hover:text-white">{t.footer.legal.privacy}</Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="transition hover:text-white">{t.footer.legal.terms}</Link>
            <span className="text-white/20">|</span>
            <Link href="/cookies" className="transition hover:text-white">{t.footer.legal.cookies}</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
