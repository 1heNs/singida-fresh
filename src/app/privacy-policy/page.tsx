import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Singida Fresh privacy policy — how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-green-900 sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-8 flex flex-col gap-8 text-ink/80">
          <div>
            <h2 className="text-lg font-semibold text-green-900">1. Information We Collect</h2>
            <p className="mt-2 leading-relaxed">
              When you submit an order, quote request, wholesale inquiry, distributor application, or contact form on
              this website, we collect information you provide directly — such as your name, phone number, email
              address, business name, and delivery location. We do not collect payment card information through this
              website, as orders are confirmed and completed directly via WhatsApp or phone.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">2. How We Use Your Information</h2>
            <p className="mt-2 leading-relaxed">
              We use the information you provide to respond to your request, confirm order details and pricing,
              coordinate delivery or pickup, and improve our products and services. We do not sell your personal
              information to third parties.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">3. Sharing of Information</h2>
            <p className="mt-2 leading-relaxed">
              Your information may be shared internally with our sales, distribution, and branch teams to fulfil your
              request. We may also use trusted service providers (such as email delivery services) strictly to
              operate this website and communicate with you.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">4. Your Rights</h2>
            <p className="mt-2 leading-relaxed">
              You may contact us at any time to ask what information we hold about you, to request a correction, or
              to request that we delete your information, subject to any legal or business record-keeping
              requirements.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">5. Contact Us</h2>
            <p className="mt-2 leading-relaxed">
              For any questions about this Privacy Policy, contact us at{" "}
              <a href="mailto:singidafreshoil@gmail.com" className="font-semibold text-green-800 underline">
                singidafreshoil@gmail.com
              </a>{" "}
              or +255 677 107 378.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
