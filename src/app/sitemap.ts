import type { MetadataRoute } from "next";
import { brand } from "@/shared/config/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${brand.siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
