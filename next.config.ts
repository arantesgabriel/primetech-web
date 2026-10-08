import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  images: {
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.primetechfotovoltaica.com.br",
          },
        ],
        destination: "https://primetechfotovoltaica.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
