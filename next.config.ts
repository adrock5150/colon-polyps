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
    ];
  },
  async redirects() {
    return [
      {
        source: "/colon-polyps/types-of-colon-polyps",
        destination: "/colon-polyps/what-is-a-colon-polyp",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
