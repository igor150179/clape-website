import type { Metadata } from "next";
import {
  getSiteUrl,
  OG_IMAGE_PATH,
  siteRobots,
  siteVerification,
} from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  canonicalPath: string;
  ogImagePath?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
};

/** OG, Twitter, robots e canonical unificados (pt-BR, site monolíngue). */
export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  ogImagePath = OG_IMAGE_PATH,
  ogImageAlt = "Forno CLAPE — Pizza Napolitana Artesanal",
  ogImageWidth = 1200,
  ogImageHeight = 630,
}: PageMetaInput): Metadata {
  const base = getSiteUrl();
  const url = `${base}${canonicalPath}`;

  return {
    title,
    description,
    metadataBase: new URL(base),
    robots: siteRobots(),
    alternates: {
      canonical: canonicalPath,
      languages: {
        "pt-BR": url,
        "x-default": url,
      },
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      title,
      description,
      siteName: "CLAPE",
      images: [
        {
          url: ogImagePath,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImagePath],
    },
    verification: siteVerification(),
  };
}