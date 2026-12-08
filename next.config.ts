import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for next-mdx-remote under Turbopack -- see
  // https://github.com/vercel/next.js/issues/64525
  transpilePackages: ["next-mdx-remote"],
  // Lets local browser previews (e.g. a proxied 127.0.0.1 tunnel) load dev
  // assets without the cross-origin warning. Dev-only; irrelevant in prod.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Sent with every response. Vercel already adds Strict-Transport-Security.
  // The policy below is deliberately narrow: it stops the site being framed
  // by another site and blocks plugins and injected <base>/<form> targets,
  // without listing script sources (Analytics, and later the ad network,
  // load scripts from hosts that change).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
        ],
      },
      // Hero images keep their file name when replaced, so they are cached
      // for a week rather than forever; a replaced photo shows within days.
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  async redirects() {
    // Articles merged into another page: [old path, page that replaced it].
    const merged: [string, string][] = [
      ["/colon-polyps/types-of-colon-polyps", "/colon-polyps/what-is-a-colon-polyp"],
      ["/colon-polyps/polyp-size-number-cancer-risk", "/colon-polyps/adenomatous-polyps-cancer-risk"],
      ["/colon-cleansing/at-home-colon-cleanse-kit-safety", "/colon-cleansing/do-colon-cleanses-work"],
      ["/diet-prevention/calcium-evidence", "/diet-prevention/calcium-vitamin-d-colon-health"],
      ["/diet-prevention/vitamin-d-evidence", "/diet-prevention/calcium-vitamin-d-colon-health"],
      ["/diet-prevention/whole-grains-legumes-colon", "/diet-prevention/fiber-and-colon-polyp-risk"],
      ["/diet-prevention/hydration-bowel-regularity", "/colon-cleansing/natural-ways-to-stay-regular"],
      ["/screening-diagnostics/colonoscopy-prep-options", "/screening-diagnostics/how-to-prepare-for-colonoscopy"],
    ];
    // The "Product Reviews" hub became "Product Comparisons" on 2026-12-08,
    // and its pages lost the "best-" in their addresses.
    const productPages = [
      "calcium-supplements",
      "fiber-supplements",
      "probiotics-colon-health",
      "psyllium-supplements",
      "stool-softeners",
      "toilet-stools",
      "vitamin-d-supplements",
    ];
    const renamed: [string, string][] = [
      ["/product-reviews", "/product-comparisons"],
      ...productPages.map((slug): [string, string] => [
        `/product-reviews/best-${slug}`,
        `/product-comparisons/${slug}`,
      ]),
    ];
    return [
      // The project's own Vercel address serves the same site; send it to the
      // real domain so only one copy can be indexed. Preview and branch
      // deployments have other host names and are not affected.
      {
        source: "/:path*",
        has: [{ type: "host", value: "colon-polyps.vercel.app" }],
        destination: "https://colon-polyps.com/:path*",
        permanent: true,
      },
      ...[...merged, ...renamed].map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
