const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * Loads the AdSense library unconditionally (not gated on cookie
 * consent) whenever NEXT_PUBLIC_ADSENSE_CLIENT is set.
 *
 * Deliberately a plain native <script> tag, NOT next/script's <Script>
 * component. next/script's "afterInteractive"/"lazyOnload" strategies
 * don't render a real <script> element into the server-sent HTML at
 * all — they only leave a <link rel="preload"> hint and inject the
 * actual tag client-side after hydration. Google's site-verification
 * crawler fetches raw HTML without running JS, so that hint is
 * invisible to it, which is exactly why verification can fail even
 * though everything works for real visitors. A native <script> tag
 * from a Server Component, by contrast, is part of the literal HTML
 * response — visible to any crawler, no JS execution required — while
 * still loading asynchronously (`async`) so it never blocks rendering.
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
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
      crossOrigin="anonymous"
    />
  );
}
