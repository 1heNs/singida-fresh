"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReactNode, useState } from "react";

type Variant = "gold" | "green" | "ghost" | "line" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  gold: "bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 text-green-950 shadow-[0_8px_20px_rgba(217,154,0,0.35)] hover:shadow-[0_14px_32px_rgba(217,154,0,0.5)] hover:-translate-y-0.5",
  green: "bg-green-800 text-white hover:bg-green-700 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(12,42,23,0.35)]",
  ghost: "bg-white/10 text-white border border-white/40 backdrop-blur hover:bg-white/20 hover:-translate-y-0.5",
  line: "bg-white border-2 border-green-800 text-green-800 hover:bg-green-50 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(12,42,23,0.12)]",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1fb958] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(37,211,102,0.4)]",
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

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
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
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const classes = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97]",
    "[&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:group-hover:translate-x-0.5 [&_svg]:group-hover:-translate-y-0.5",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  function spawnRipple(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.4;
    const id = Date.now();
    setRipples((prev) => [
      ...prev,
      { id, x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2, size },
    ]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
  }

  const rippleLayer = ripples.map((r) => (
    <span
      key={r.id}
      aria-hidden
      className="pointer-events-none absolute animate-[ripple_0.65s_ease-out] rounded-full bg-white/40"
      style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
    />
  ));

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        target={target}
        rel={rel}
        onClick={(e) => {
          spawnRipple(e);
          onClick?.();
        }}
      >
        {rippleLayer}
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={(e) => {
        spawnRipple(e);
        onClick?.();
      }}
      className={classes}
      disabled={disabled}
    >
      {rippleLayer}
      {children}
    </button>
  );
}
