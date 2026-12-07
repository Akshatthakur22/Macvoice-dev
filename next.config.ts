import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // MacVoice installs with Homebrew now; old direct-DMG links land on the install page.
      // Permanent, so search engines move any link value from the old URLs to /download.
      {
        source: "/releases/:path*",
        destination: "/download",
        permanent: true,
      },
      {
        source: "/api/download",
        destination: "/download",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
