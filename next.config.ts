import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links (and the assignment spec's previous naming) stay working.
  async redirects() {
    return [
      {
        source: "/all-books/:path*",
        destination: "/books/:path*",
        permanent: false,
      },
      { source: "/all-books", destination: "/books", permanent: false },
    ];
  },
  images: {
    // Allow common remote image sources (ImgBB, Google profile photos, demo covers).
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
  reactCompiler: true,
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
