import type { NextConfig } from "next";
import { locales } from "./lib/i18n/config";

const nextConfig: NextConfig = {
  async headers() {
    const immutableAssetHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];

    return [
      ...[
        "/models/phone.glb",
        "/models/spiderman-opt-low.glb",
        "/models/empire_state_building-opt-balanced.glb",
      ].map((source) => ({
        source,
        headers: immutableAssetHeaders,
      })),
      {
        source: "/basis/v1/:path*",
        headers: immutableAssetHeaders,
      },
    ];
  },
  async redirects() {
    return [
      ...locales.map((locale) => ({
        source: `/${locale}/work/trainge-seo-i18n`,
        destination: `/${locale}/work/trainge`,
        permanent: true,
      })),
      {
        source: "/work-media/trainge/problem/trainge-course.webp",
        destination: "/work-media/trainge/course-booking/trainge-course.webp",
        permanent: true,
      },
    ];
  },
  outputFileTracingExcludes: {
    "/*": ["./model-backups/**/*"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  allowedDevOrigins: [
    "192.168.100.9",
    "127.0.0.1",
    "*.ngrok-free.app",
    "*.ngrok-free.dev",
    "*.ngrok.io",
    "*.trycloudflare.com",
  ],
};

export default nextConfig;
