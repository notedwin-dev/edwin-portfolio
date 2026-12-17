/** @type {import('next').NextConfig} */

const isProduction = process.env.NODE_ENV === "production";

// Conservative CSP: no script-src restrictions so Next.js inline hydration
// scripts and the Cloudflare Turnstile widget keep working.
const contentSecurityPolicy = isProduction
  ? "frame-ancestors 'none'; upgrade-insecure-requests"
  : "frame-ancestors 'none'";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year in seconds
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        // Static app icons use stable filenames (/icons/icon-192.png, etc.)
        // rather than content hashes. Rename the files (or shorten this TTL)
        // whenever the artwork changes so clients pick up new versions.
        source: "/icons/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
