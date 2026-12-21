import type { MetadataRoute } from "next";

const SITE_URL = "https://rfpasseiosdelanchaubatuba.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/politica-de-privacidade`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/termos-de-uso`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
