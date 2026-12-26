"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  slotId: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}

/**
 * CLS-safe Google AdSense container.
 * Renders cleanly ONLY when NEXT_PUBLIC_ADSENSE_ID is configured — zero ugly placeholders pre-approval.
 */
export function AdSlot({ slotId, format = "auto", className = "" }: AdSlotProps) {
  const clientId = SITE_CONFIG.adsenseId;

  useEffect(() => {
    if (!clientId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push on hot reloads
    }
  }, [clientId, slotId]);

  if (!clientId) return null;

  const minHeightClass =
    format === "horizontal"
      ? "min-h-[90px]"
      : format === "rectangle"
        ? "min-h-[250px]"
        : "min-h-[100px]";

  return (
    <div
      className={`my-6 w-full overflow-hidden rounded-xl border border-slate-200/70 bg-white/70 p-2 text-center dark:border-slate-800 dark:bg-slate-900/50 ${minHeightClass} ${className}`}
      aria-label="Advertisement"
    >
      <span className="mb-1 block text-[10px] font-medium uppercase tracking-widest text-slate-400">
        Sponsored
      </span>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
