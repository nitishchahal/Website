/** Sitemap priority and changefreq by route pattern (first match wins). */
export const SITEMAP_RULES = [
  { test: (path) => path === "/", priority: "1.0", changefreq: "weekly" },
  { test: (path) => path === "/services", priority: "0.9", changefreq: "weekly" },
  { test: (path) => path.startsWith("/services/"), priority: "0.85", changefreq: "monthly" },
  { test: (path) => path === "/projects", priority: "0.7", changefreq: "weekly" },
  { test: (path) => path.startsWith("/projects/"), priority: "0.65", changefreq: "monthly" },
  { test: (path) => path === "/about-us", priority: "0.8", changefreq: "monthly" },
  { test: (path) => path === "/contact", priority: "0.7", changefreq: "monthly" },
  { test: (path) => path === "/careers", priority: "0.7", changefreq: "weekly" },
  { test: (path) => path === "/testimonial", priority: "0.6", changefreq: "monthly" },
];

export function sitemapMetaForRoute(path) {
  const rule = SITEMAP_RULES.find((r) => r.test(path));
  return {
    priority: rule?.priority ?? "0.5",
    changefreq: rule?.changefreq ?? "monthly",
  };
}
