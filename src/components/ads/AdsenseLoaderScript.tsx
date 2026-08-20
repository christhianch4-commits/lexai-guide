import Script from "next/script";

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * Loads the AdSense library unconditionally (not gated on cookie
 * consent) whenever NEXT_PUBLIC_ADSENSE_CLIENT is set.
 *
 * This is deliberately different from how ad *requests* are handled:
 * Google's site-verification crawler fetches raw HTML without running
 * client-side JS, so a script that only appears after a user clicks
 * "Accept" is invisible to it — which is exactly why verification can
 * fail even though everything works for real visitors. The
 * <meta name="google-adsense-account"> tag (in RootLayout) and this
 * script are the two things Google checks for ownership verification,
 * so both need to be present in the initial server-rendered HTML.
 *
 * This script tag alone doesn't request or render an ad — it only
 * defines `window.adsbygoogle`. Actually asking Google to fill a slot
 * (AdUnit.tsx calling `adsbygoogle.push({})`, which is what triggers ad
 * personalization/tracking) still only happens after the visitor
 * accepts cookies via CookieConsent. See privacy-policy for the
 * distinction as disclosed to visitors.
 */
export default function AdsenseLoaderScript() {
  if (!adsenseClient) return null;

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
