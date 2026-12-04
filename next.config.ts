import type { NextConfig } from "next";

// Allows the theme boot script, Next.js runtime, JSON-LD, and the GA4 tag.
// Nonces would force every page to render dynamically.
// 'unsafe-eval' is only for local Next/React dev overlays — never needed in production.
const isDev = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    isDev ? "'unsafe-eval'" : null,
    "https://www.googletagmanager.com",
    "https://static.cloudflareinsights.com",
  ]
    .filter(Boolean)
    .join(" "),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://www.googletagmanager.com https://www.google-analytics.com",
  "font-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google.com https://cloudflareinsights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const crawlerHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Cache-Control", value: "public, max-age=3600" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Metadata always in <head>: link previews, crawlers and audit tools all see it.
  htmlLimitedBots: /.*/,
  // Talkel and Web Monitor moved from client work to their own product pages.
  async redirects() {
    return [
      { source: "/work/talkel", destination: "/products/talkel", permanent: true },
      { source: "/work/web-monitor", destination: "/products/webmonitor", permanent: true },
    ];
  },
  async headers() {
    return [
      // Keep sitemap/robots light — Google's fetch often fails on heavy Worker responses.
      { source: "/sitemap.xml", headers: crawlerHeaders },
      { source: "/robots.txt", headers: crawlerHeaders },
      { source: "/:path*", headers: securityHeaders },
    ];
  },
};

export default nextConfig;
