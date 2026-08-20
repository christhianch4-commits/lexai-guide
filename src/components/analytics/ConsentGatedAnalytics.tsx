"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { useConsent } from "@/lib/consent";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

/** Fires a GA4 page_view on every client-side route change. The App
 *  Router never does a full page load after the first one, so without
 *  this GA would only ever see a single pageview per visit. */
function PageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const consent = useConsent();
  const loaded = useRef(false);

  useEffect(() => {
    if (!gaId || consent !== "accepted") return;
    const url = searchParams.toString() ? `${pathname}?${searchParams}` : pathname;
    // Skip the very first render — the initial gtag('config', ...) call
    // below already records the landing pageview; this effect only
    // needs to fire on subsequent route changes.
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    gtag("event", "page_view", { page_path: url });
  }, [pathname, searchParams, consent]);

  return null;
}

/**
 * Loads GA4 only after the visitor accepts cookies via CookieConsent —
 * same rule as AdSense: no analytics script, no analytics cookie, until
 * there's explicit consent. Set NEXT_PUBLIC_GA_MEASUREMENT_ID (a
 * "G-XXXXXXXXXX" value from your GA4 property's Web data stream) and
 * this activates automatically, no other code changes needed.
 */
export default function ConsentGatedAnalytics() {
  const consent = useConsent();

  if (!gaId || consent !== "accepted") return null;

  return (
    <>
      <Script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });`}
      </Script>
      <Suspense fallback={null}>
        <PageviewTracker />
      </Suspense>
    </>
  );
}
