import type { MetadataRoute } from "next";
import { SITE, JOURNAL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/portfolio", "/collections", "/services", "/why-srinjoy", "/about", "/journal", "/contact", "/careers", "/privacy", "/terms"];
  const now = new Date();
  const base = routes.map((r) => ({
    url: `${SITE.url}${r}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: r === "" ? 1 : 0.7,
  }));
  const posts = JOURNAL.map((p) => ({
    url: `${SITE.url}/journal/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  return [...base, ...posts];
}
