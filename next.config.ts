import type { NextConfig } from "next";
import { locales } from "./lib/i18n/config";

const nextConfig: NextConfig = {
  async redirects() {
    return locales.map((locale) => ({
      source: `/${locale}/work/trainge-seo-i18n`,
      destination: `/${locale}/work/trainge`,
      permanent: true,
    }));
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
