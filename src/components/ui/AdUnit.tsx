"use client";

import { useEffect, useRef } from "react";
import { useConsent } from "@/lib/consent";

const SIZES = {
  hero: { w: 728, h: 90 },
  "mid-1": { w: 336, h: 280 },
  "mid-2": { w: 336, h: 280 },
  "above-footer": { w: 728, h: 90 },
  sidebar: { w: 300, h: 250 },
} as const;

type AdPosition = keyof typeof SIZES;

// One real ad unit per placement — create each in AdSense (Ads > By ad
// unit > Display ads) and drop its numeric slot ID in here via env var.
// A position with no slot ID configured yet renders nothing at all
// (see canServe below) rather than an empty reserved box, so placements
// activate independently as you create each ad unit — no "half wired"
// state ever ships.
const SLOT_IDS: Record<AdPosition, string | undefined> = {
  hero: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HERO,
  "mid-1": process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID_1,
  "mid-2": process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID_2,
  "above-footer": process.env.NEXT_PUBLIC_ADSENSE_SLOT_ABOVE_FOOTER,
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
};

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * AdSense unit wrapper. Renders nothing at all — no box, no "Advertisement"
 * label — until this exact placement has a real, Google-issued ad unit AND
 * the visitor has accepted cookies. A made-up `data-ad-slot` value (e.g.
 * "lexai-hero") is worse than showing nothing: `adsbygoogle.push({})` still
 * runs and reserves the full ad height, but Google can't resolve a slot
 * that doesn't exist, so visitors who accept cookies see a large blank gap
 * instead of an ad. Real slot IDs avoid that entirely.
 *
 * Setup once you have an approved AdSense account:
 * 1. NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX (already set)
 * 2. In AdSense: Ads > By ad unit > Display ads > Create ad unit — one per
 *    placement (hero, mid-1, mid-2, above-footer, sidebar). Each gives you
 *    a numeric slot ID.
 * 3. Set the matching env var (NEXT_PUBLIC_ADSENSE_SLOT_HERO, etc.) to that
 *    ID. That placement goes live on the next deploy — the others stay
 *    invisible until you do the same for them.
 */
export default function AdUnit({
  position,
  sticky = false,
}: {
  position: AdPosition;
  sticky?: boolean;
}) {
  const size = SIZES[position];
  const slotId = SLOT_IDS[position];
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const consent = useConsent();
  const canServe = Boolean(adsenseClient) && Boolean(slotId) && consent === "accepted";

  useEffect(() => {
    if (!canServe || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense script not loaded yet (e.g. blocked by an ad blocker) —
      // fail silently rather than throwing in the console.
    }
  }, [canServe]);

  if (!canServe) return null;

  return (
    <div
      className={`ad-container ad-${position} my-8 flex flex-col items-center gap-1.5 ${
        sticky ? "lg:sticky lg:top-24" : ""
      }`}
      aria-label="Advertisement"
    >
      <span className="text-caption-mono uppercase tracking-wider text-ink-soft/50">
        Advertisement
      </span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", width: size.w, maxWidth: "100%" }}
        data-ad-client={adsenseClient}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
