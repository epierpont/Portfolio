import type { MetadataRoute } from "next";
import { siteConfig } from "@config";
import { getCaseStudies, getNotes } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [work, notes] = await Promise.all([getCaseStudies(), getNotes()]);
  const u = (path: string) => `${siteConfig.url}${path}`;
  return [
    { url: u("/") },
    { url: u("/notes") },
    ...work.map((w) => ({ url: u(`/work/${w.slug}`) })),
    ...notes.map((n) => ({ url: u(`/notes/${n.slug}`), lastModified: n.date })),
  ];
}
