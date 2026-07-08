import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Singida Fresh website and services.",
};

export default function TermsPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-green-900 sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="mt-2 text-sm text-muted">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-8 flex flex-col gap-8 text-ink/80">
          <div>
            <h2 className="text-lg font-semibold text-green-900">1. Acceptance of Terms</h2>
            <p className="mt-2 leading-relaxed">
              By using this website, you agree to these Terms &amp; Conditions. If you do not agree, please do not
              use this site.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">2. Products &amp; Pricing</h2>
            <p className="mt-2 leading-relaxed">
              Product sizes, descriptions, and availability shown on this website are for informational purposes.
              Prices are not displayed on the site and are confirmed directly by our team via WhatsApp or phone at
              the time of your request, as prices may change over time.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">3. Requests &amp; Orders</h2>
            <p className="mt-2 leading-relaxed">
              Submitting a quote request, wholesale inquiry, or distributor application through this website does not
              guarantee availability, pricing, or approval. All requests are subject to confirmation by our team.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">4. Intellectual Property</h2>
            <p className="mt-2 leading-relaxed">
              All logos, product names, packaging designs, and content on this website are the property of Singida
              Fresh (Wild Flower Grains &amp; Oil Mills Company Limited) and may not be reproduced without
              permission.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">5. Limitation of Liability</h2>
            <p className="mt-2 leading-relaxed">
              We make reasonable efforts to keep information on this website accurate and up to date, but we do not
              guarantee it is free of errors. We are not liable for any indirect or incidental loss arising from use
              of this website.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">6. Governing Law</h2>
            <p className="mt-2 leading-relaxed">
              These terms are governed by the laws of the United Republic of Tanzania.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">7. Contact Us</h2>
            <p className="mt-2 leading-relaxed">
              Questions about these terms can be sent to{" "}
              <a href="mailto:singidafreshoil@gmail.com" className="font-semibold text-green-800 underline">
                singidafreshoil@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
