import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Active l'export
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
