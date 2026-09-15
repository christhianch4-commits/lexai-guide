import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every canonical tag, sitemap entry, and internal <Link> in this app
  // was written with a trailing slash (e.g. "/self-help-guides/"), but
  // Next.js defaults to serving the no-slash form — so every page's own
  // canonical tag pointed at a URL that just 308-redirected back to it.
  // This makes the actual served URLs match what the rest of the code
  // already assumes. Files with an extension (ads.txt, sitemap.xml) are
  // exempt automatically, so verification/sitemap submission are unaffected.
  trailingSlash: true,
  // "/[state]-legal-guide/" isn't a valid App Router folder name (a
  // dynamic segment can't share a folder with a literal suffix), so the
  // actual page lives at /state-guide/[state]/ and gets rewritten here.
  async rewrites() {
    return [
      {
        source: "/:state-legal-guide",
        destination: "/state-guide/:state",
      },
      {
        source: "/:state-legal-guide/",
        destination: "/state-guide/:state",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
