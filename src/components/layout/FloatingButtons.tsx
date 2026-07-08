"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function FloatingButtons() {
  const pathname = usePathname();
  const hasMobileStickyBar = /^\/products\/[^/]+$/.test(pathname ?? "");

  return (
    <div className={cn("fixed right-5 z-40 flex flex-col gap-3", hasMobileStickyBar ? "bottom-24 sm:bottom-5" : "bottom-5")}>
      <a
        href="tel:+255713730268"
        aria-label="Call Singida Fresh"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-800 text-white shadow-[0_8px_24px_rgba(12,42,23,0.35)] transition hover:scale-105 hover:bg-green-700"
      >
        <Phone size={22} />
      </a>
      <a
        href={`https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hello Singida Fresh, I would like to place an order."
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition hover:scale-105 hover:bg-[#1fb958]"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 0 0 3.85 1h.01A7.94 7.94 0 0 0 20 12a7.9 7.9 0 0 0-2.4-5.68Zm-5.55 12.2h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.5.65.67-2.44-.16-.25a6.58 6.58 0 0 1 10.2-8.24 6.55 6.55 0 0 1 1.94 4.66 6.6 6.6 0 0 1-6.54 6.68Zm3.6-4.93c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.45.1-.13.19-.51.64-.62.77-.12.13-.23.15-.42.05-.2-.1-.82-.3-1.56-.96a5.84 5.84 0 0 1-1.08-1.34c-.11-.2 0-.3.09-.4.1-.1.2-.23.3-.35.1-.12.13-.2.2-.33a.36.36 0 0 0-.02-.35c-.05-.1-.45-1.08-.61-1.48-.16-.38-.33-.33-.45-.34h-.38a.74.74 0 0 0-.53.25c-.18.2-.7.68-.7 1.66s.72 1.93.82 2.06c.1.13 1.4 2.15 3.4 3 .48.2.85.33 1.14.42.48.15.91.13 1.26.08.38-.06 1.17-.48 1.34-.94.16-.46.16-.86.11-.94-.05-.09-.18-.14-.38-.24Z" />
        </svg>
      </a>
    </div>
  );
}
