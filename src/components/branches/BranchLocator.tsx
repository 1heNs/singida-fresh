"use client";

import { useState } from "react";
import { branches } from "@/lib/data/branches";
import { rankBranchesByDistance, RankedBranch } from "@/lib/distance";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { LocateFixed, MapPin, Phone, Clock, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { BranchMap } from "@/components/branches/BranchMapClient";

const CATEGORY_OPTIONS = [
  { value: "retail", label: "Retail" },
  { value: "wholesale", label: "Wholesale" },
  { value: "industrial", label: "Industrial" },
];

const CATEGORY_TO_PRODUCT: Record<string, string> = {
  retail: "retail-refined-sunflower-oil",
  wholesale: "wholesale-cartons",
  industrial: "industrial-bulk-supply",
};

export function BranchLocator() {
  const [status, setStatus] = useState<"idle" | "locating" | "granted" | "denied">("idle");
  const [ranked, setRanked] = useState<RankedBranch[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState("retail");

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

  const list = orderedByStock ?? branches.map((b) => ({ ...b, distanceKm: 0, estimatedDeliveryMinutes: 0 }));

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 rounded-[22px] border border-green-900/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-green-900">Looking for</p>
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
          <LocateFixed size={16} /> {status === "locating" ? "Locating..." : "Find Nearest Branch"}
        </Button>
      </div>

      {status === "denied" && (
        <p className="mb-6 rounded-2xl bg-gold-500/10 p-4 text-sm text-amber">
          We couldn&rsquo;t access your location. Please select your region manually below.
        </p>
      )}

      {nearest && (
        <div className="mb-6 rounded-[22px] border-2 border-gold-500 bg-gold-500/10 p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-gold-700">
            {fallback ? "Nearest branch is out of stock — recommended branch" : "Your Nearest Branch"}
          </p>
          <BranchDetail branch={fallback ?? nearest} distanceKm={(fallback ?? nearest).distanceKm} eta={(fallback ?? nearest).estimatedDeliveryMinutes} />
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
                  <span className="text-xs font-bold text-gold-700">{branch.distanceKm.toFixed(0)} km</span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted">{branch.address}</p>
              {!branch.products.includes(productSlug) && (
                <p className="mt-1 text-xs font-semibold text-red-500">Out of stock for {category}</p>
              )}
            </button>
          ))}
        </div>
        <BranchMap branches={branches} highlightId={selectedId ?? undefined} />
      </div>
    </div>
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
  return (
    <div className="mt-3 grid gap-4 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="text-xl font-semibold text-green-900">{branch.name}</p>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/80">
          <span className="flex items-center gap-1.5"><MapPin size={15} /> {distanceKm.toFixed(1)} km away</span>
          <span className="flex items-center gap-1.5"><Clock size={15} /> ~{eta} min delivery</span>
          <span className="flex items-center gap-1.5"><Phone size={15} /> {branch.phone[0]}</span>
          <span className="flex items-center gap-1.5"><Package size={15} /> {branch.deliveryAreas.join(", ")}</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 sm:flex-col">
        <Button href={`tel:${branch.phone[0].replace(/\s/g, "")}`} variant="line" size="sm">Call</Button>
        <Button
          href={buildWhatsAppLink(branch.whatsapp, `Hello, I'd like to order from the ${branch.name}.`)}
          target="_blank"
          rel="noreferrer"
          variant="whatsapp"
          size="sm"
        >
          WhatsApp
        </Button>
        <Button
          href={`https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`}
          target="_blank"
          rel="noreferrer"
          variant="gold"
          size="sm"
        >
          Directions
        </Button>
      </div>
    </div>
  );
}
