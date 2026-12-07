import type { MetadataRoute } from "next";
import { allowSearchIndexing, getSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();

  if (!allowSearchIndexing()) {
    return {
      rules: [
        { userAgent: "*", disallow: "/" },
        { userAgent: "OAI-SearchBot", allow: "/" },
        { userAgent: "GPTBot", disallow: "/" },
        { userAgent: "Google-Extended", disallow: "/" },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/calculadora", "/calculadora-biga", "/api/"],
      },
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "Google-Extended", disallow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}