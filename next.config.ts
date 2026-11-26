import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: "security",
    // CSS embutido no HTML: elimina o pedido que bloqueava a primeira pintura
    inlineCss: true,
  },
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      // Apenas a entrada do Tailwind passa pelo loader; CSS próprio segue nativo.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
