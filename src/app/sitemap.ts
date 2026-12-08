import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

const publicPages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] =
  [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/historia", priority: 0.8, changeFrequency: "monthly" },
    { path: "/biscotto", priority: 0.85, changeFrequency: "monthly" },
    { path: "/farinha", priority: 0.75, changeFrequency: "monthly" },
    { path: "/privacidade", priority: 0.3, changeFrequency: "yearly" },
  ];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = new Date();

  return publicPages.map(({ path, priority, changeFrequency }) => {
    const url = `${base}${path}`;
    return {
      url,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          "pt-BR": url,
          "x-default": url,
        },
      },
    };
  });
}