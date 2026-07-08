"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { branches } from "@/lib/data/branches";
import { rankBranchesByDistance, RankedBranch } from "@/lib/distance";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { localizeBranch } from "@/lib/i18n/localizeBranch";
import { LocateFixed, MapPin, Phone, Clock, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { BranchMap } from "@/components/branches/BranchMapClient";

const CATEGORY_TO_PRODUCT: Record<string, string> = {
  retail: "retail-refined-sunflower-oil",
  wholesale: "wholesale-cartons",
  industrial: "industrial-bulk-supply",
};

export function BranchLocator() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "locating" | "granted" | "denied">("idle");
  const [ranked, setRanked] = useState<RankedBranch[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState("retail");

  const CATEGORY_OPTIONS = [
    { value: "retail", label: t.branchLocator.categories.retail },
    { value: "wholesale", label: t.branchLocator.categories.wholesale },
    { value: "industrial", label: t.branchLocator.categories.industrial },
  ];

  function detectLocation() {
    setStatus("locating");
    if (!("geolocation" in navigator)) {
      setStatus("denied");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const result = rankBranchesByDistance(branches, latitude, longitude);
        setRanked(result);
        setSelectedId(result[0]?.id ?? null);
        setStatus("granted");
      },
      () => setStatus("denied"),
      { timeout: 8000 }
    );
  }

  const productSlug = CATEGORY_TO_PRODUCT[category];
  const orderedByStock = ranked
    ? [...ranked].sort((a, b) => {
        const aHas = a.products.includes(productSlug) ? 0 : 1;
        const bHas = b.products.includes(productSlug) ? 0 : 1;
        if (aHas !== bHas) return aHas - bHas;
        return a.distanceKm - b.distanceKm;
      })
    : null;

  const nearest = orderedByStock?.[0];
  const nearestHasStock = nearest ? nearest.products.includes(productSlug) : true;
  const fallback = nearestHasStock ? null : orderedByStock?.find((b) => b.products.includes(productSlug));

  const list = (orderedByStock ?? branches.map((b) => ({ ...b, distanceKm: 0, estimatedDeliveryMinutes: 0 }))).map(
    (b) => localizeBranch(b, t)
  );
  const localizedBranches = branches.map((b) => localizeBranch(b, t));

  return (
    <section className="py-14">
      <Container>
        <SectionHeading
          eyebrow={t.branchesPage.eyebrow}
          title={t.branchesPage.heading}
          description={t.branchesPage.subheading}
        />

        <div className="mb-6 flex flex-col gap-4 rounded-[22px] border border-green-900/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-green-900">{t.branchLocator.lookingFor}</p>
            <div className="mt-2 flex gap-2">
              {CATEGORY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setCategory(opt.value)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold",
                    category === opt.value ? "border-green-800 bg-green-800 text-white" : "border-green-900/15"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <Button onClick={detectLocation} variant="gold">
            <LocateFixed size={16} /> {status === "locating" ? t.branchLocator.locating : t.branchLocator.findNearest}
          </Button>
        </div>

        {status === "denied" && (
          <p className="mb-6 rounded-2xl bg-gold-500/10 p-4 text-sm text-amber">{t.branchLocator.locationDenied}</p>
        )}

        {nearest && (
          <div className="mb-6 rounded-[22px] border-2 border-gold-500 bg-gold-500/10 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-700">
              {fallback ? t.branchLocator.outOfStockRecommended : t.branchLocator.yourNearestBranch}
            </p>
            <BranchDetail branch={localizeBranch(fallback ?? nearest, t)} distanceKm={(fallback ?? nearest).distanceKm} eta={(fallback ?? nearest).estimatedDeliveryMinutes} />
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-3">
            {list.map((branch) => (
              <button
                key={branch.id}
                onClick={() => setSelectedId(branch.id)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition",
                  selectedId === branch.id ? "border-green-800 bg-green-50" : "border-green-900/10 bg-white hover:border-green-800"
                )}
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-green-900">{branch.name}</p>
                  {"distanceKm" in branch && branch.distanceKm > 0 && (
                    <span className="text-xs font-bold text-gold-700">{branch.distanceKm.toFixed(0)} {t.branchLocator.km}</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted">{branch.address}</p>
                {!branch.products.includes(productSlug) && (
                  <p className="mt-1 text-xs font-semibold text-red-500">
                    {t.branchLocator.outOfStockFor} {CATEGORY_OPTIONS.find((o) => o.value === category)?.label}
                  </p>
                )}
              </button>
            ))}
          </div>
          <BranchMap branches={localizedBranches} highlightId={selectedId ?? undefined} />
        </div>
      </Container>
    </section>
  );
}

function BranchDetail({
  branch,
  distanceKm,
  eta,
}: {
  branch: RankedBranch;
  distanceKm: number;
  eta: number;
}) {
  const { t } = useLanguage();
  return (
    <div className="mt-3 grid gap-4 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="text-xl font-semibold text-green-900">{branch.name}</p>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/80">
          <span className="flex items-center gap-1.5"><MapPin size={15} /> {distanceKm.toFixed(1)} {t.branchLocator.kmAway}</span>
          <span className="flex items-center gap-1.5"><Clock size={15} /> ~{eta} {t.branchLocator.minDelivery}</span>
          <span className="flex items-center gap-1.5"><Phone size={15} /> {branch.phone[0]}</span>
          <span className="flex items-center gap-1.5"><Package size={15} /> {branch.deliveryAreas.join(", ")}</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 sm:flex-col">
        <Button href={`tel:${branch.phone[0].replace(/\s/g, "")}`} variant="line" size="sm">{t.common.call}</Button>
        <Button
          href={buildWhatsAppLink(branch.whatsapp, `${t.whatsappMsg.orderFromBranch} ${branch.name}.`)}
          target="_blank"
          rel="noreferrer"
          variant="whatsapp"
          size="sm"
        >
          {t.common.whatsapp}
        </Button>
        <Button
          href={`https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`}
          target="_blank"
          rel="noreferrer"
          variant="gold"
          size="sm"
        >
          {t.common.directions}
        </Button>
      </div>
    </div>
  );
}
