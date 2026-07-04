"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Home, Store, UtensilsCrossed, Building2, ShoppingBasket, Truck, Factory, Boxes } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { BuyerType } from "@/lib/types";

const BUYER_TYPES: { value: BuyerType; label: string; icon: typeof Home }[] = [
  { value: "home", label: "Home", icon: Home },
  { value: "shop", label: "Shop", icon: Store },
  { value: "restaurant", label: "Restaurant", icon: UtensilsCrossed },
  { value: "hotel", label: "Hotel", icon: Building2 },
  { value: "supermarket", label: "Supermarket", icon: ShoppingBasket },
  { value: "distributor", label: "Distributor", icon: Truck },
  { value: "factory", label: "Factory", icon: Factory },
  { value: "wholesale", label: "Wholesale Buyer", icon: Boxes },
];

const BULK_BUYER_TYPES: BuyerType[] = ["distributor", "wholesale", "factory"];

function recommend(buyerType: BuyerType, liters: number) {
  if (buyerType === "factory") return { category: "industrial", label: "Industrial Bulk Supply" };
  if (BULK_BUYER_TYPES.includes(buyerType) || liters >= 60) {
    return { category: "wholesale", label: "Wholesale Cartons & Jerrycans" };
  }
  return { category: "retail", label: "Retail Packs" };
}

export function SmartOrderModal({
  trigger,
}: {
  trigger: (open: () => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [buyerType, setBuyerType] = useState<BuyerType | null>(null);
  const [liters, setLiters] = useState(5);
  const router = useRouter();

  function reset() {
    setStep(1);
    setBuyerType(null);
    setLiters(5);
  }

  function close() {
    setOpen(false);
    reset();
  }

  const result = buyerType ? recommend(buyerType, liters) : null;

  return (
    <>
      {trigger(() => setOpen(true))}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="w-full max-w-lg rounded-t-[28px] bg-white p-6 sm:rounded-[28px] sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-700">
                Smart Order &middot; Step {step} of 3
              </p>
              <button onClick={close} aria-label="Close" className="rounded-full p-1.5 hover:bg-green-50">
                <X size={20} />
              </button>
            </div>

            {step === 1 && (
              <>
                <h3 className="mb-4 text-2xl font-semibold text-green-900">Who are you buying for?</h3>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {BUYER_TYPES.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => {
                        setBuyerType(value);
                        setStep(2);
                      }}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-2xl border border-green-900/10 p-4 text-center transition hover:border-green-800 hover:bg-green-50",
                        buyerType === value && "border-green-800 bg-green-50"
                      )}
                    >
                      <Icon size={22} className="text-green-800" />
                      <span className="text-xs font-semibold">{label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="mb-2 text-2xl font-semibold text-green-900">How much oil do you need?</h3>
                <p className="mb-5 text-sm text-muted">Estimate total litres per order (e.g. 5L, 20L, 100L+).</p>
                <input
                  type="range"
                  min={1}
                  max={220}
                  value={liters}
                  onChange={(e) => setLiters(Number(e.target.value))}
                  className="w-full accent-green-800"
                />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-muted">1L</span>
                  <span className="font-display text-2xl font-bold text-green-900">{liters}L</span>
                  <span className="text-sm text-muted">220L+</span>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="line" onClick={() => setStep(1)} className="flex-1">
                    Back
                  </Button>
                  <Button variant="gold" onClick={() => setStep(3)} className="flex-1">
                    Continue
                  </Button>
                </div>
              </>
            )}

            {step === 3 && result && (
              <>
                <h3 className="mb-2 text-2xl font-semibold text-green-900">You&rsquo;re all set!</h3>
                <p className="mb-5 text-sm text-muted">
                  Based on your answers, we recommend our <strong>{result.label}</strong> pricing.
                </p>
                <div className="rounded-2xl bg-green-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-green-700">Recommended Category</p>
                  <p className="mt-1 font-display text-xl font-semibold text-green-900">{result.label}</p>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="line" onClick={() => setStep(2)} className="flex-1">
                    Back
                  </Button>
                  <Button
                    variant="gold"
                    className="flex-1"
                    onClick={() => {
                      close();
                      router.push(`/products?category=${result.category}`);
                    }}
                  >
                    Shop {result.label}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
