import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE,
  WHATSAPP_URL,
  YOUTUBE_URL,
} from "@/lib/constants";
import {
  getSiteUrl,
  organizationSchemaId,
  productSchemaId,
  websiteSchemaId,
} from "./site";

export function buildOrganizationJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationSchemaId(url),
    name: SITE.name,
    url,
    logo: `${url}/images/forno-frontal.png`,
    description: SITE.description,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: WHATSAPP_URL,
      availableLanguage: ["Portuguese"],
    },
    sameAs: [INSTAGRAM_URL, FACEBOOK_URL, YOUTUBE_URL],
  };
}

export function buildWebsiteJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteSchemaId(url),
    url,
    name: SITE.title,
    description: SITE.description,
    inLanguage: "pt-BR",
    publisher: { "@id": organizationSchemaId(url) },
  };
}

export function buildProductJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": productSchemaId(url),
    name: "Forno CLAPE — Pizza Napolitana Artesanal",
    description: SITE.description,
    brand: {
      "@type": "Brand",
      name: SITE.name,
    },
    manufacturer: { "@id": organizationSchemaId(url) },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/PreOrder",
      url,
    },
    image: `${url}/images/forno-frontal.png`,
    category: "Forno de pizza napolitana",
  };
}