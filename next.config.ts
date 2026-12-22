import type { NextConfig } from "next";

// Backend URL used by the Next.js server to proxy /api/* requests.
// Server-side only — always reachable via localhost during local dev.
const BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8081";

// Origin of the API the browser may call directly (NEXT_PUBLIC_API_URL).
const API_ORIGIN = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_API_URL || "").origin;
  } catch {
    return "";
  }
})();

const isProd = process.env.NODE_ENV === "production";

// Content-Security-Policy. Allow-lists only what the app uses: Google Sign-In,
// Razorpay checkout, Cloudinary/remote images, OSM Nominatim and India Post
// pincode lookups, Google Fonts, and the Vercel toolbar/analytics.
// Next.js inline bootstrap scripts need script-src 'unsafe-inline' unless a
// per-request nonce is used (which forces dynamic rendering of every page).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://accounts.google.com https://checkout.razorpay.com https://cdn.razorpay.com https://vercel.live https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline' https://accounts.google.com https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com https://cdn.razorpay.com",
  `connect-src 'self' ${API_ORIGIN} https://*.dealspotconnect.com https://accounts.google.com https://api.razorpay.com https://lumberjack.razorpay.com https://checkout.razorpay.com https://nominatim.openstreetmap.org https://api.postalpincode.in https://res.cloudinary.com https://vercel.live https://va.vercel-scripts.com wss://ws-us3.pusher.com`,
  "media-src 'self' blob: data: https:",
  "frame-src https://accounts.google.com https://api.razorpay.com https://checkout.razorpay.com https://vercel.live",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://api.razorpay.com https://accounts.google.com",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=(self)" },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "riley-arturo-unjudicable.ngrok-free.dev",
    "*.ngrok-free.dev",
    "*.ngrok-free.app",
    "*.ngrok.io",
    "*.devtunnels.ms",
    "*.trycloudflare.com",
    "10.182.211.233",
    "10.90.218.233",
    "192.168.31.186",
    "192.168.1.159",
    "192.168.*",
    "localhost",
    "127.0.0.1",
  ],
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
