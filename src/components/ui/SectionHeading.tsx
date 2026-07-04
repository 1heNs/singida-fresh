import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-green-700 before:content-[''] before:w-[22px] before:h-[2px] before:bg-gold-600 before:rounded-full",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-[640px] mb-10", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow className={light ? "text-gold-400 before:bg-gold-400" : ""}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "mt-2.5 text-[clamp(28px,4.2vw,42px)] font-semibold leading-[1.12]",
          light ? "text-white" : "text-green-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 text-[15px] leading-relaxed", light ? "text-white/80" : "text-muted")}>
          {description}
        </p>
      )}
    </div>
  );
}
