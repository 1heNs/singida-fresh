import { cn } from "@/lib/utils";
import {
  Droplet,
  Factory,
  Handshake,
  LucideIcon,
  MapPin,
  Sun,
  UtensilsCrossed,
} from "lucide-react";

const TONES = {
  field: "from-green-700 via-green-800 to-green-950",
  bottle: "from-gold-400 via-gold-500 to-gold-700",
  factory: "from-green-800 via-green-900 to-green-950",
  people: "from-green-600 via-green-700 to-green-900",
  map: "from-green-900 via-green-950 to-black",
  recipe: "from-amber via-gold-600 to-green-900",
} as const;

const ICONS: Record<keyof typeof TONES, LucideIcon> = {
  field: Sun,
  bottle: Droplet,
  factory: Factory,
  people: Handshake,
  map: MapPin,
  recipe: UtensilsCrossed,
};

export function PlaceholderArt({
  tone = "field",
  className,
  icon,
}: {
  tone?: keyof typeof TONES;
  className?: string;
  icon?: LucideIcon;
}) {
  const Icon = icon ?? ICONS[tone];
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        TONES[tone],
        className
      )}
    >
      <div className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -right-6 h-40 w-40 rounded-full bg-black/10 blur-2xl" />
      <SunflowerPattern className="absolute inset-0 opacity-[0.08]" />
      <Icon className="relative text-white/90" size={40} strokeWidth={1.5} />
    </div>
  );
}

function SunflowerPattern({ className }: { className?: string }) {
  return (
    <svg className={className} width="100%" height="100%" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="sunflower-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="2.5" fill="white" />
          <circle cx="0" cy="0" r="2.5" fill="white" />
          <circle cx="40" cy="40" r="2.5" fill="white" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sunflower-dots)" />
    </svg>
  );
}
