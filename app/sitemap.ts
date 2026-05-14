import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { SERVICES } from "@/lib/services";

const STATIC_ROUTES = [
  "",
  "/work",
  "/work/ekatra-shark-tank-india",
  "/about",
  "/contact",
  "/pricing",
  "/blog",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map<MetadataRoute.Sitemap[number]>(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: path === "" ? 1 : 0.7,
    }),
  );

  const serviceEntries = SERVICES.map<MetadataRoute.Sitemap[number]>((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...serviceEntries];
}
