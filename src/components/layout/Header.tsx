"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());

  const NAV_LINKS = [
    { href: "/wholesale", label: t.nav.wholesale },
    { href: "/distributors", label: t.nav.distributors },
    { href: "/about", label: t.nav.about },
    { href: "/branches", label: t.nav.branches },
    { href: "/vlogs", label: t.nav.vlogs },
    { href: "/contact", label: t.nav.contact },
  ];

  const PRODUCT_LINKS = [
    { href: "/products", label: t.productCatalog.tabs.all },
    { href: "/products?category=retail", label: t.productCatalog.tabs.retail },
    { href: "/products?category=wholesale", label: t.productCatalog.tabs.wholesale },
    { href: "/products?category=industrial", label: t.productCatalog.tabs.industrial },
  ];

  const MOBILE_LINKS = [{ href: "/", label: t.nav.home }, { href: "/products", label: t.nav.products }, ...NAV_LINKS];

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <Image src="/logo.png" alt="Singida Fresh" width={484} height={239} className="h-12 w-auto sm:h-14" priority />
        </Link>

        <nav className="ml-2 hidden items-center gap-7 lg:flex">
          <Link
            href="/"
            className={cn(
              "relative pb-1.5 text-[15px] font-semibold transition-colors",
              pathname === "/" ? "text-green-800" : "text-ink hover:text-green-800"
            )}
          >
            {t.nav.home}
            {pathname === "/" && (
              <span className="absolute -bottom-[1px] left-0 h-[2px] w-full rounded-full bg-green-700" />
            )}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <Link
              href="/products"
              className={cn(
                "relative flex items-center gap-1 pb-1.5 text-[15px] font-semibold transition-colors",
                pathname === "/products" ? "text-green-800" : "text-ink hover:text-green-800"
              )}
            >
              {t.nav.products} <ChevronDown size={15} />
              {pathname === "/products" && (
                <span className="absolute -bottom-[1px] left-0 h-[2px] w-full rounded-full bg-green-700" />
              )}
            </Link>
            <AnimatePresence>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full w-56 rounded-2xl border border-green-900/10 bg-white p-2 shadow-xl"
                >
                  {PRODUCT_LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink transition hover:bg-green-50 hover:text-green-800"
                    >
                      {l.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative pb-1.5 text-[15px] font-semibold transition-colors",
                pathname === link.href ? "text-green-800" : "text-ink hover:text-green-800"
              )}
            >
              {link.label}
              {pathname === link.href && (
                <span className="absolute -bottom-[1px] left-0 h-[2px] w-full rounded-full bg-green-700" />
              )}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 text-xs font-bold sm:flex">
            <button
              onClick={() => setLang("en")}
              className={cn("rounded px-1.5 py-1 transition", lang === "en" ? "text-green-800" : "text-ink/50 hover:text-ink")}
            >
              EN
            </button>
            <span className="text-ink/20">|</span>
            <button
              onClick={() => setLang("sw")}
              className={cn("rounded px-1.5 py-1 transition", lang === "sw" ? "text-green-800" : "text-ink/50 hover:text-ink")}
            >
              SW
            </button>
          </div>

          <Link
            href="/cart"
            aria-label={t.nav.cart}
            className="relative hidden h-10 w-10 items-center justify-center rounded-full text-ink/70 transition hover:bg-green-50 hover:text-green-800 sm:flex"
          >
            <ShoppingBag size={19} />
            <AnimatePresence>
              {mounted && totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-extrabold text-green-950"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <Button
            href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, "Hello Singida Fresh, I would like to place an order.")}
            target="_blank"
            rel="noreferrer"
            variant="whatsapp"
            size="sm"
          >
            <MessageCircle size={15} /> {t.hero.ctaOrder}
          </Button>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-green-50 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-green-900/10 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {MOBILE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-xl px-3.5 py-3 text-[15px] font-semibold transition",
                    pathname === link.href ? "bg-green-50 text-green-800" : "text-ink hover:bg-green-50"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-2 flex items-center justify-between border-t border-green-900/10 pt-3.5">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <button onClick={() => setLang("en")} className={cn(lang === "en" ? "text-green-800" : "text-ink/50")}>
                    EN
                  </button>
                  <span className="text-ink/20">|</span>
                  <button onClick={() => setLang("sw")} className={cn(lang === "sw" ? "text-green-800" : "text-ink/50")}>
                    SW
                  </button>
                </div>
                <Link href="/cart" className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <ShoppingBag size={16} />
                  {t.nav.cart}
                  {mounted && totalItems > 0 && ` (${totalItems})`}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
