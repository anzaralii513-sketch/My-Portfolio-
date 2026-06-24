import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getAllSlugs } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now  = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base,             lastModified: now, changeFrequency: "monthly",  priority: 1   },
    { url: `${base}/projects`, lastModified: now, changeFrequency: "monthly",  priority: 0.9 },
    { url: `${base}/resume`,   lastModified: now, changeFrequency: "monthly",  priority: 0.8 },
    { url: `${base}/blog`,     lastModified: now, changeFrequency: "weekly",   priority: 0.8 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = getAllSlugs().map((slug) => ({
    url:             `${base}/blog/${slug}`,
    lastModified:    now,
    changeFrequency: "yearly",
    priority:        0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
