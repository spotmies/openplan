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
    // The old blog lived at /blogs.
    return [{ source: "/blogs", destination: "/blog", permanent: true }];
  },
};

export default nextConfig;
