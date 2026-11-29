import type { NextConfig } from "next";

import { routes } from "./src/config/routes.ts";

const nextConfig: NextConfig = {
  experimental: {
    useTypeScriptCli: false,
    webpackBuildWorker: false,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  rewrites() {
    return {
      beforeFiles: [
        // Temporary "under construction" homepage; same rule as netlify.toml (rollback: "/ofertastudio/index.html").
        { source: routes.home, destination: "/w-budowie/index.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
