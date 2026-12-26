import type { NextConfig } from "next";

// Blog images are served by the API (BLOG_API_URL); next/image may optimize images from that host only.
const blogApiHost = (() => {
  try {
    return process.env.BLOG_API_URL ? new URL(process.env.BLOG_API_URL) : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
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
