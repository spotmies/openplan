import type { NextConfig } from "next";

// Blog images are served by the API (BLOG_API_URL); next/image may optimize images from that host only.
const blogApiHost = (() => {
  try {
    return process.env.BLOG_API_URL ? new URL(process.env.BLOG_API_URL) : null;
  } catch {
    return null;
  }
})();

/**
 * What pages may load. Report-only: browsers list violations in the console and block nothing. Before enforcing it,
 * run it on the live site for a while and add anything it reports.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' https:",
  // Analytics (after consent), and the waitlist and demo forms (Google Apps Script)
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://script.google.com https://script.googleusercontent.com",
  // CAPTCHA, the booking calendar, the office map, and the embeds articles may use (src/lib/blog/embeds.ts)
  "frame-src https://challenges.cloudflare.com https://calendar.google.com https://calendar.app.google https://www.google.com https://maps.google.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.loom.com https://www.figma.com https://codepen.io https://www.linkedin.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The dev server needs eval and web sockets, so the policy would only add noise there.
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy }] : []),
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  images: {
    remotePatterns: blogApiHost ? [new URL(`${blogApiHost.origin}/**`)] : [],
  },
  async redirects() {
    return [
      // The old blog lived at /blogs.
      { source: "/blogs", destination: "/blog", permanent: true },
      // Temporary on purpose: /customers comes back once there is a customer story to publish.
      { source: "/customers", destination: "/who-its-for", permanent: false },
    ];
  },
};

export default nextConfig;
