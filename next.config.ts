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
        // Temporary "coming soon" homepage; same rule as netlify.toml (rollback: "/w-budowie/index.html").
        { source: routes.home, destination: "/coming-soon/index.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
