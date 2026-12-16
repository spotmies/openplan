/** Public marketing pages, for the sitemap. Test pages are left out on purpose; the waitlist is the main call to action, so it is listed. */
export const STATIC_ROUTES: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/industries/medtech", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries/drone", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries/automotive", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries/consumer-electronics", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries/industrial-equipment", priority: 0.8, changeFrequency: "monthly" },
  { path: "/customers", priority: 0.7, changeFrequency: "monthly" },
  { path: "/security", priority: 0.7, changeFrequency: "monthly" },
  { path: "/docs", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/waitlist", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];
