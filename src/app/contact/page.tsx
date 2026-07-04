import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { branches } from "@/lib/data/branches";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { BranchMap } from "@/components/branches/BranchMapClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Singida Fresh — branches, phone numbers, email, WhatsApp and business hours.",
};

export default function ContactPage() {
  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow="Get in Touch"
          title="We Are Always Ready to Connect With You"
          description="For inquiries, partnerships, or orders, reach us through any of the channels below."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-6">
            <div className="rounded-[22px] border border-green-900/10 bg-white p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <ContactItem icon={Phone} label="Phone">
                  +255 713 730 268 <br /> +255 677 107 378
                </ContactItem>
                <ContactItem icon={Mail} label="Email">
                  singidafreshoil@gmail.com
                </ContactItem>
                <ContactItem icon={MapPin} label="Head Office">
                  Utemini, Singida, P.O. Box 302, Singida, Tanzania
                </ContactItem>
                <ContactItem icon={Instagram} label="Instagram">
                  <a href="https://www.instagram.com/singidafresh_refined_sunflower" target="_blank" rel="noreferrer" className="underline">
                    @singidafresh_refined_sunflower
                  </a>
                </ContactItem>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-dashed border-green-900/10 pt-5">
                <span className="text-xs font-bold uppercase tracking-wide text-muted">Follow Us</span>
                <a
                  href="https://www.instagram.com/singidafresh_refined_sunflower"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-800 hover:bg-green-800 hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-800 hover:bg-green-800 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-semibold text-green-900">Our Branches</h2>
              <div className="flex flex-col gap-3">
                {branches.map((branch) => (
                  <div key={branch.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-green-900/10 bg-white p-4">
                    <div>
                      <p className="font-semibold text-green-900">{branch.name}</p>
                      <p className="text-xs text-muted">{branch.address}</p>
                      <p className="text-xs text-muted">{branch.hours}</p>
                    </div>
                    <div className="flex gap-2 text-xs font-semibold">
                      <a href={`tel:${branch.phone[0].replace(/\s/g, "")}`} className="rounded-full bg-green-100 px-3 py-1.5 text-green-800">
                        {branch.phone[0]}
                      </a>
                      <a
                        href={buildWhatsAppLink(branch.whatsapp, `Hello, I'd like to reach the ${branch.name}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[#25D366]/15 px-3 py-1.5 text-[#128c48]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <BranchMap branches={branches} />
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-800">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p>
        <p className="mt-0.5 text-sm text-ink">{children}</p>
      </div>
    </div>
  );
}
