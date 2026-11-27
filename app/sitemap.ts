import type { MetadataRoute } from "next";

const siteUrl = "https://www.zaivis.co.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/portfolio", "/programs"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
