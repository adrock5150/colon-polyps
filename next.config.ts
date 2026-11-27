import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for next-mdx-remote under Turbopack -- see
  // https://github.com/vercel/next.js/issues/64525
  transpilePackages: ["next-mdx-remote"],
  // Lets local browser previews (e.g. a proxied 127.0.0.1 tunnel) load dev
  // assets without the cross-origin warning. Dev-only; irrelevant in prod.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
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
