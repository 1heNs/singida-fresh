"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Home, Store, UtensilsCrossed, Building2, ShoppingBasket, Truck, Factory, Boxes } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { BuyerType } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const BULK_BUYER_TYPES: BuyerType[] = ["distributor", "wholesale", "factory"];

export function SmartOrderModal({
  trigger,
}: {
  trigger: (open: () => void) => React.ReactNode;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [buyerType, setBuyerType] = useState<BuyerType | null>(null);
  const [liters, setLiters] = useState(5);
  const router = useRouter();

  const BUYER_TYPES: { value: BuyerType; label: string; icon: typeof Home }[] = [
    { value: "home", label: t.smartOrder.buyerTypes.home, icon: Home },
    { value: "shop", label: t.smartOrder.buyerTypes.shop, icon: Store },
    { value: "restaurant", label: t.smartOrder.buyerTypes.restaurant, icon: UtensilsCrossed },
    { value: "hotel", label: t.smartOrder.buyerTypes.hotel, icon: Building2 },
    { value: "supermarket", label: t.smartOrder.buyerTypes.supermarket, icon: ShoppingBasket },
    { value: "distributor", label: t.smartOrder.buyerTypes.distributor, icon: Truck },
    { value: "factory", label: t.smartOrder.buyerTypes.factory, icon: Factory },
    { value: "wholesale", label: t.smartOrder.buyerTypes.wholesale, icon: Boxes },
  ];

  function recommend(type: BuyerType, litersValue: number) {
    if (type === "factory") return { category: "industrial", label: t.smartOrder.categoryLabels.industrial };
    if (BULK_BUYER_TYPES.includes(type) || litersValue >= 60) {
      return { category: "wholesale", label: t.smartOrder.categoryLabels.wholesale };
    }
    return { category: "retail", label: t.smartOrder.categoryLabels.retail };
  }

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
                {t.smartOrder.stepLabel} &middot; {t.qualityProcess.step} {step} {t.smartOrder.of} 3
              </p>
              <button onClick={close} aria-label={t.smartOrder.close} className="rounded-full p-1.5 hover:bg-green-50">
                <X size={20} />
              </button>
            </div>

            {step === 1 && (
              <>
                <h3 className="mb-4 text-2xl font-semibold text-green-900">{t.smartOrder.step1Title}</h3>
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
                <h3 className="mb-2 text-2xl font-semibold text-green-900">{t.smartOrder.step2Title}</h3>
                <p className="mb-5 text-sm text-muted">{t.smartOrder.step2Subtitle}</p>
                <input
                  type="range"
                  min={1}
                  max={220}
                  value={liters}
                  onChange={(e) => setLiters(Number(e.target.value))}
                  className="w-full accent-green-800"
                />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-muted">{t.smartOrder.rangeMin}</span>
                  <span className="font-display text-2xl font-bold text-green-900">{liters}L</span>
                  <span className="text-sm text-muted">{t.smartOrder.rangeMax}</span>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="line" onClick={() => setStep(1)} className="flex-1">
                    {t.common.back}
                  </Button>
                  <Button variant="gold" onClick={() => setStep(3)} className="flex-1">
                    {t.common.continue}
                  </Button>
                </div>
              </>
            )}

            {step === 3 && result && (
              <>
                <h3 className="mb-2 text-2xl font-semibold text-green-900">{t.smartOrder.step3Title}</h3>
                <p className="mb-5 text-sm text-muted">
                  {t.smartOrder.step3Subtitle} <strong>{result.label}</strong> {t.smartOrder.step3SubtitleSuffix}
                </p>
                <div className="rounded-2xl bg-green-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-green-700">{t.smartOrder.recommendedCategory}</p>
                  <p className="mt-1 font-display text-xl font-semibold text-green-900">{result.label}</p>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="line" onClick={() => setStep(2)} className="flex-1">
                    {t.common.back}
                  </Button>
                  <Button
                    variant="gold"
                    className="flex-1"
                    onClick={() => {
                      close();
                      router.push(`/products?category=${result.category}`);
                    }}
                  >
                    {t.smartOrder.shop} {result.label}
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
