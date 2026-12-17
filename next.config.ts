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
  // The old one-page-per-state template (/texas-legal-guide/ etc.) was
  // merged into the 50-state comparison table on /states/. Send any old
  // link or search result straight to that state's row.
  async redirects() {
    return [
      {
        source: "/:state-legal-guide",
        destination: "/states/#:state",
        permanent: true,
      },
      {
        source: "/:state-legal-guide/",
        destination: "/states/#:state",
        permanent: true,
      },
      {
        source: "/state-guide/:state",
        destination: "/states/#:state",
        permanent: true,
      },
      {
        source: "/state-guide/:state/",
        destination: "/states/#:state",
        permanent: true,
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
