import type { MetadataRoute } from "next";
import { siteUrl } from "./data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/ai-engineering-journey/`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  ];
}
