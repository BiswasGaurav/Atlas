import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date() },
    ...site.projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: new Date() })),
    { url: `${site.url}/notes`, lastModified: new Date() },
    ...getNotes().map((n) => ({ url: `${site.url}/notes/${n.slug}`, lastModified: new Date(n.date) })),
  ];
}
