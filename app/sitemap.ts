import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { site } from "@/content/site";

const base = site.url;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    ...getProjects().map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.8 })),
  ];
}
