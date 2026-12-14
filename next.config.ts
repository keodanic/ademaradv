import type { NextConfig } from "next";
import { previewConfig } from "./src/data/client";

const nextConfig: NextConfig = {
  // Com a prévia pausada, toda URL (inclusive inexistente) serve a rota interna
  // vazia, para que o conteúdo das páginas nem chegue ao navegador.
  async rewrites() {
    if (!previewConfig.isPaused) return [];
    return {
      beforeFiles: [
        {
          source: "/((?!_next/|icon\\.svg$).*)",
          destination: "/previa-desativada",
        },
      ],
    };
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
