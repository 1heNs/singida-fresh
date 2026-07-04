import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { Button } from "@/components/ui/Button";
import {
  BadgeCheck,
  Boxes,
  Factory,
  Handshake,
  HeartPulse,
  Lightbulb,
  Recycle,
  Scale,
  Sprout,
  Target,
  Truck,
  Users,
  Droplets,
  Leaf,
  Briefcase,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Singida Fresh's history, vision, mission, core values, sustainability commitments, and future plans since 2004.",
};

const CORE_VALUES = [
  { icon: BadgeCheck, title: "Quality & Safety First", description: "We are committed to delivering the highest quality products through strict quality-control systems and a culture of safety in everything we do." },
  { icon: Handshake, title: "Customer Commitment", description: "Our customers are at the heart of our business. We listen, understand, and consistently deliver value beyond expectations." },
  { icon: Scale, title: "Integrity & Ethical Conduct", description: "We conduct our business with honesty, fairness, and transparency. We do what is right, always." },
  { icon: Lightbulb, title: "Innovation & Continuous Improvement", description: "We embrace new ideas and technologies to improve our processes, products, and services for a better tomorrow." },
  { icon: Users, title: "Local Empowerment", description: "We believe in the growth of our communities. We support local farmers, create opportunities, and contribute to sustainable socio-economic development." },
  { icon: HeartPulse, title: "Health, Nutrition & Well-Being", description: "We are committed to producing nutritious and healthy products that promote the well-being of every family." },
  { icon: Leaf, title: "Sustainability & Environmental Care", description: "We care for our environment by using resources responsibly, reducing waste, supporting renewable practices, and protecting the planet for future generations." },
];

const SUSTAINABILITY_FOCUS = [
  { icon: Sprout, title: "Responsible Sourcing", description: "We work closely with local farmers to promote sustainable farming practices and ensure high-quality sunflower seeds." },
  { icon: Leaf, title: "Environmental Stewardship", description: "We use energy-efficient processes and strive to minimize waste, reduce emissions and protect our natural resources." },
  { icon: Recycle, title: "Waste Management", description: "We adopt responsible waste management practices and explore innovative ways to recycle and repurpose by-products." },
  { icon: Droplets, title: "Resource Efficiency", description: "We optimize the use of water, energy and raw materials to operate more efficiently and sustainably." },
  { icon: Lightbulb, title: "Innovation for a Better Future", description: "We continuously invest in technology and innovation to create healthier products and a sustainable future." },
];

const SOCIAL_IMPACT = [
  { icon: Sprout, title: "Empowering Communities", description: "We support local communities through various initiatives that improve livelihoods and promote social well-being." },
  { icon: Briefcase, title: "Creating Jobs", description: "We create employment opportunities and invest in the growth and development of our local workforce." },
  { icon: GraduationCap, title: "Investing in Communities", description: "We invest in education, health, and community initiatives that promote well-being and progress." },
  { icon: Handshake, title: "Building Strong Partnerships", description: "We collaborate with communities, partners and stakeholders to drive shared value and lasting positive change." },
];

const FUTURE_PLANS = [
  { icon: Factory, title: "Expanding Production Capacity", description: "Investing in modern technology and infrastructure to increase efficiency and meet growing demand." },
  { icon: Truck, title: "Growing Our Market Presence", description: "Expanding our distribution network to reach more customers across Tanzania and the region." },
  { icon: Boxes, title: "Diversifying Our Product Range", description: "Developing new healthy and innovative products to meet evolving consumer needs." },
  { icon: Leaf, title: "Strengthening Sustainability Practices", description: "Enhancing our environmental initiatives and promoting responsible sourcing across our value chain." },
  { icon: Handshake, title: "Creating Greater Social Impact", description: "Investing more in community development, education, and empowering local communities for a better tomorrow." },
];

const MARKETS = ["Retail Stores", "Wholesalers & Distributors", "Hotels, Restaurants & Caterers", "Supermarkets & Mini Markets", "Food Industries", "Households Nationwide"];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_85%_-10%,#2b7a47_0%,#123b22_45%,#0c2a17_100%)] py-20 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/45 bg-gold-500/15 px-4 py-2 text-[13px] font-bold tracking-wide text-gold-400">
            Company Profile 2025 – 2030
          </span>
          <h1 className="mt-5 max-w-2xl text-[clamp(30px,5vw,48px)] font-semibold leading-tight text-white">
            Leading Tanzania in Refined Sunflower Oil — Since 2004
          </h1>
          <p className="mt-4 max-w-xl text-white/80">
            Delivering purity, consistency and affordability to every Tanzanian household — pure from our land,
            healthy for our families, better for our future.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[24px] border border-green-900/10 bg-white p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-800">
              <Target size={22} />
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-green-900">Vision</h2>
            <p className="mt-2 text-ink/80">
              To become Tanzania&rsquo;s most trusted and most widely distributed refined cooking-oil brand — delivering
              purity, consistency, and affordability.
            </p>
          </div>
          <div className="rounded-[24px] border border-green-900/10 bg-white p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-800">
              <Handshake size={22} />
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-green-900">Mission</h2>
            <p className="mt-2 text-ink/80">
              To produce high-quality refined sunflower cooking oil using modern technology, uphold strong industry
              standards, support local farmers, and provide nutritious, reliable products nationwide.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-green-50/60 py-16">
        <Container>
          <SectionHeading eyebrow="What Drives Us" title="Our Core Values" align="center" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={20} />
                </span>
                <h3 className="mt-3 font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-sm text-muted">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <PlaceholderArt tone="factory" className="aspect-video w-full rounded-[26px]" />
            <div>
              <SectionHeading eyebrow="Market & Distribution" title="Trusted by Families & Businesses Nationwide" />
              <div className="flex flex-wrap gap-2">
                {MARKETS.map((m) => (
                  <span key={m} className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">
                    {m}
                  </span>
                ))}
              </div>
              <ul className="mt-5 space-y-2 text-sm text-ink/80">
                <li>✓ Extensive distribution network across all regions</li>
                <li>✓ Reliable logistics and timely delivery</li>
                <li>✓ Strong partnerships with local distributors</li>
                <li>✓ Consistent availability of quality products</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-green-50/60 py-16">
        <Container>
          <SectionHeading eyebrow="Sustainability & Social Impact" title="Our Sustainability Focus" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SUSTAINABILITY_FOCUS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={18} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-xs text-muted">{description}</p>
              </div>
            ))}
          </div>

          <SectionHeading eyebrow="Community" title="Our Social Impact" className="mt-14" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_IMPACT.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={18} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-xs text-muted">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Looking Ahead" title="Future Plans" align="center" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {FUTURE_PLANS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-[20px] border border-green-900/10 bg-white p-5 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-green-900 text-gold-400">
                  <Icon size={20} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-green-900">{title}</h3>
                <p className="mt-1.5 text-xs text-muted">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-4">
            <PlaceholderArt tone="field" className="aspect-square rounded-[20px]" />
            <PlaceholderArt tone="factory" className="aspect-square rounded-[20px]" />
            <PlaceholderArt tone="bottle" className="aspect-square rounded-[20px]" />
            <PlaceholderArt tone="people" className="aspect-square rounded-[20px]" />
          </div>
        </Container>
      </section>

      <section className="pb-20 text-center">
        <Container>
          <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-[26px] bg-green-900 p-10 text-white">
            <h2 className="font-display text-2xl font-semibold text-white">Cholesterol Free. Community Focused.</h2>
            <p className="text-white/75">Join thousands of Tanzanian families and businesses who trust Singida Fresh.</p>
            <Button href="/products" variant="gold">Shop Our Products</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
