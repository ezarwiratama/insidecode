import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/website-umkm",
        destination: "/layanan/website#umkm",
        statusCode: 301,
      },
      {
        source: "/website-company-profile",
        destination: "/layanan/website#company-profile",
        statusCode: 301,
      },
      {
        source: "/sistem-informasi-custom",
        destination: "/layanan/sistem-dashboard",
        statusCode: 301,
      },
      {
        source: "/dashboard-iot",
        destination: "/layanan/iot",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
