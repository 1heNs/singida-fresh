import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type Variant = "gold" | "green" | "ghost" | "line" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  gold: "bg-gradient-to-b from-gold-500 to-gold-600 text-green-950 shadow-[0_8px_20px_rgba(217,154,0,0.35)] hover:shadow-[0_12px_28px_rgba(217,154,0,0.5)] hover:-translate-y-0.5",
  green: "bg-green-800 text-white hover:bg-green-700 hover:-translate-y-0.5",
  ghost: "bg-white/10 text-white border border-white/40 backdrop-blur hover:bg-white/20",
  line: "bg-white border-2 border-green-800 text-green-800 hover:bg-green-50",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1fb958] hover:-translate-y-0.5",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2.5 text-sm gap-1.5",
  md: "px-6 py-3.5 text-[15px] gap-2",
  lg: "px-8 py-4 text-base gap-2.5",
};

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  target?: string;
  rel?: string;
}

export function Button({
  children,
  variant = "green",
  size = "md",
  href,
  onClick,
  type = "button",
  className,
  fullWidth,
  disabled,
  target,
  rel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97]",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
