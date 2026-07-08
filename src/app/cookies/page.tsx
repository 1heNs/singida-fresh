import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Singida Fresh uses cookies on this website.",
};

export default function CookiePolicyPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-green-900 sm:text-4xl">Cookie Policy</h1>
        <p className="mt-2 text-sm text-muted">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-8 flex flex-col gap-8 text-ink/80">
          <div>
            <h2 className="text-lg font-semibold text-green-900">1. What Are Cookies</h2>
            <p className="mt-2 leading-relaxed">
              Cookies and similar local storage technologies are small pieces of data stored in your browser to help
              a website function and remember your preferences.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">2. How We Use Them</h2>
            <p className="mt-2 leading-relaxed">
              We use local storage on this website to remember your language preference (English or Swahili) and the
              items in your quote request cart between visits. We do not use cookies for third-party advertising or
              cross-site tracking.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">3. Managing Storage</h2>
            <p className="mt-2 leading-relaxed">
              You can clear your browser&rsquo;s local storage at any time through your browser settings, which will
              reset your language preference and clear any saved cart items.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-green-900">4. Contact Us</h2>
            <p className="mt-2 leading-relaxed">
              Questions about this Cookie Policy can be sent to{" "}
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
