"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { SmartOrderModal } from "@/components/products/SmartOrderModal";
import { DEFAULT_WHATSAPP_NUMBER, buildWhatsAppLink } from "@/lib/whatsapp";
import { Phone, ShoppingBag, Truck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_-10%,#2b7a47_0%,#123b22_45%,#0c2a17_100%)] text-white">
      <Container className="grid items-center gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/45 bg-gold-500/15 px-4 py-2 text-[13px] font-bold tracking-wide text-gold-400">
            Proudly Tanzanian &middot; Since 2004
          </span>
          <h1 className="mt-5 text-[clamp(34px,6vw,58px)] font-semibold leading-[1.05] text-white">
            Tanzania&rsquo;s Trusted <span className="text-gold-400">Refined Sunflower Oil.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/85">
            Healthy. Pure. Affordable. Made in Tanzania — delivered from 5 branches nationwide.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <SmartOrderModal trigger={(openModal) => (
              <Button variant="gold" size="lg" onClick={openModal}>
                <ShoppingBag size={18} /> Order Now
              </Button>
            )} />
            <Button href="/products" variant="ghost" size="lg">
              Shop Products
            </Button>
            <Button href="/distributors" variant="ghost" size="lg">
              <Truck size={18} /> Become a Distributor
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, "Hello Singida Fresh, I would like to place an order.")}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="sm"
            >
              WhatsApp Us
            </Button>
            <Button href="tel:+255713730268" variant="line" size="sm" className="!bg-white/10 !text-white !border-white/30">
              <Phone size={15} /> Call Now
            </Button>
          </div>
        </div>

        <div className="relative hidden md:block">
          <PlaceholderArt tone="bottle" className="aspect-[3/4] w-full rounded-[32px] shadow-2xl animate-float" />
        </div>
      </Container>
    </section>
  );
}
