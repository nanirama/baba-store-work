import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function serverActionAllowedOrigins() {
  const hosts = new Set([
    "localhost:3000",
    "127.0.0.1:3000",
    "localhost:3001",
    "127.0.0.1:3001",
  ]);
  const vercel = process.env.VERCEL_URL?.replace(/^https?:\/\//, "");
  if (vercel) hosts.add(vercel);
  for (const key of ["NEXTAUTH_URL", "NEXT_PUBLIC_SITE_URL"]) {
    const raw = process.env[key];
    if (!raw) continue;
    try {
      hosts.add(new URL(raw).host);
    } catch {
      /* ignore */
    }
  }
  return [...hosts];
}

function serverActionsBodySizeLimit() {
  return process.env.VERCEL === "1" ? "4mb" : "50mb";
}

function supabaseStorageRemotePatterns() {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  if (!raw) return [];
  try {
    const { hostname } = new URL(raw);
    return [
      { protocol: "https", hostname, pathname: "/storage/v1/object/public/**" },
      { protocol: "https", hostname, pathname: "/storage/v1/render/image/public/**" },
    ];
  } catch {
    return [];
  }
}

const isProd = process.env.NODE_ENV === "production";

/** @type {import("next").NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.join(__dirname, ".."),
  reactStrictMode: true,
  compiler: {
    removeConsole: isProd ? { exclude: ["error", "warn"] } : false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "baba.ge", pathname: "/**" },
      { protocol: "https", hostname: "www.baba.ge", pathname: "/**" },
      ...supabaseStorageRemotePatterns(),
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "source.unsplash.com" },
      { protocol: "https", hostname: "via.placeholder.com" },
      { protocol: "https", hostname: "cdn.cms.steerhealth.io" },
    ],
    unoptimized: !isProd,
    minimumCacheTTL: 60 * 60 * 24,
  },
  experimental: {
    useCache: true,
    serverActions: {
      bodySizeLimit: serverActionsBodySizeLimit(),
      allowedOrigins: serverActionAllowedOrigins(),
    },
    optimizeCss: {
      pruneSource: true,
      mergeStylesheets: true,
      preload: "swap",
    },
    staleTimes: {
      dynamic: 30,
      static: 300,
    },
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-label",
      "@radix-ui/react-slot",
      "zod",
    ],
  },
  compress: true,
  poweredByHeader: false,
  output: "standalone",
  productionBrowserSourceMaps: false,
  async headers() {
    return [
      {
        source: "/fonts/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/images/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/_next/static/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" }],
      },
    ];
  },
};

export default nextConfig;
