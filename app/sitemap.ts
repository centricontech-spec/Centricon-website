import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/work", "/tools", "/tools/brief", "/tools/storyboard", "/tools/prompt-lab", "/tools/teaser", "/studio", "/contact", "/privacy"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.startsWith("/tools") ? 0.9 : 0.7,
  }));
}
