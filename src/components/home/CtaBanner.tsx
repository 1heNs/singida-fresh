import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-[28px] bg-green-900 px-8 py-12 text-center text-white sm:px-14">
          <h2 className="max-w-xl font-display text-3xl font-semibold text-white sm:text-4xl">
            From Singida to your home — quality you can trust, service you can rely on.
          </h2>
          <p className="max-w-lg text-white/75">
            Ready to order? Reach us on WhatsApp for the fastest response, or browse our full catalog.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/products" variant="gold" size="lg">
              Shop Products
            </Button>
            <Button
              href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, "Hello Singida Fresh, I would like to place an order.")}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="lg"
            >
              Order via WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
