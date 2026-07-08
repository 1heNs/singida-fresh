"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/lib/i18n/LanguageContext";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let frame: number;

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <p ref={ref} className="font-display text-3xl font-bold text-green-900 sm:text-4xl">
      {display}
      {suffix}
    </p>
  );
}

export function TrustStats() {
  const { t } = useLanguage();

  const STATS = [
    { value: 20, suffix: "+", label: t.trustStats.years },
    { value: 500, suffix: "K+", label: t.trustStats.customers },
    { value: 5, suffix: "", label: t.trustStats.branches },
    { value: 50, suffix: "K+", label: t.trustStats.orders },
  ];

  return (
    <section className="border-y border-green-900/10 bg-white py-10">
      <Container className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted sm:text-sm">{stat.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
