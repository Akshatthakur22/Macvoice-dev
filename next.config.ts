import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/releases/:path*",
        destination: "/download",
        permanent: false,
      },
      // MacVoice installs with Homebrew now; old direct-DMG links land on the install page.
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
