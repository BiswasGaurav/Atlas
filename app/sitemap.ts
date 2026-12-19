import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date() },
    ...site.projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: new Date() })),
  ];
}
