"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/distributors", label: "Distributors" },
  { href: "/branches", label: "Branches" },
  { href: "/about", label: "About" },
  { href: "/recipes", label: "Recipes" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-cream/90 backdrop-blur-xl">
      <Container className="flex h-[70px] items-center gap-5">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-green-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-900 text-gold-400">
            <Sun size={18} />
          </span>
          Singida <em className="italic text-gold-700 not-italic">Fresh</em>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-[14.5px] font-semibold text-ink transition hover:bg-green-100",
                pathname === link.href && "bg-green-800 text-white hover:bg-green-800"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <Button href="/cart" size="sm" className="relative">
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Cart</span>
            {mounted && totalItems > 0 && (
              <span className="ml-1 inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-gold-500 px-1 text-xs font-extrabold text-green-950">
                {totalItems}
              </span>
            )}
          </Button>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-900/15 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="flex flex-col gap-2 border-t border-green-900/10 bg-cream p-5 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-2xl border border-green-900/10 bg-white px-4 py-3.5 text-[17px] font-bold",
                pathname === link.href && "bg-green-800 text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
