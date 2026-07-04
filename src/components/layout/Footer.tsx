import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Sun } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 bg-green-950 text-white/80">
      <Container className="grid gap-10 py-16 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-green-950">
              <Sun size={18} />
            </span>
            Singida Fresh
          </Link>
          <p className="mt-3 text-sm">Pure. Healthy. Everyday.</p>
          <p className="mt-6 text-sm">
            Tanzania&rsquo;s trusted refined sunflower oil since 2004 — from our land, to every Tanzanian home.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/products" className="hover:text-white">Products</Link></li>
            <li><Link href="/wholesale" className="hover:text-white">Wholesale</Link></li>
            <li><Link href="/distributors" className="hover:text-white">Become a Distributor</Link></li>
            <li><Link href="/branches" className="hover:text-white">Branch Locator</Link></li>
            <li><Link href="/recipes" className="hover:text-white">Recipes &amp; Tips</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0" />
              <span>+255 713 730 268 <br /> +255 677 107 378</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0" />
              <span>singidafreshoil@gmail.com</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>Utemini, Singida, P.O. Box 302, Singida, Tanzania</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400">Follow Us</h4>
          <div className="mt-4 flex gap-2.5">
            <a
              href="https://www.instagram.com/singidafresh_refined_sunflower"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
          <p className="mt-6 text-sm">@singidafresh_refined_sunflower</p>
        </div>
      </Container>

      <div className="border-t border-white/10 py-5">
        <Container className="flex flex-col gap-2 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Singida Fresh (Wildflowers Ltd). All rights reserved.</p>
          <p>From Singida to your home, quality you can trust, service you can rely on.</p>
        </Container>
      </div>
    </footer>
  );
}
