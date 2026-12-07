import type { Metadata } from "next";

/** URL canônica pública (sem barra final). */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://127.0.0.1:3000");
  return raw.replace(/\/$/, "");
}

/**
 * Indexação em buscadores: só com opt-in explícito. Prévia Vercel
 * permanece noindex mesmo com a flag ligada (homologação segura).
 */
export function allowSearchIndexing(): boolean {
  if (process.env.VERCEL_ENV === "preview") return false;
  return process.env.NEXT_PUBLIC_ALLOW_INDEX === "true";
}

export function siteRobots(): NonNullable<Metadata["robots"]> {
  const index = allowSearchIndexing();
  return {
    index,
    follow: index,
    googleBot: { index, follow: index },
  };
}

export const OG_IMAGE_PATH = "/images/forno-frontal.png";

export function organizationSchemaId(baseUrl = getSiteUrl()): string {
  return `${baseUrl}/#organization`;
}

export function websiteSchemaId(baseUrl = getSiteUrl()): string {
  return `${baseUrl}/#website`;
}

export function productSchemaId(baseUrl = getSiteUrl()): string {
  return `${baseUrl}/#product`;
}

/** Metadados de verificação de propriedade (só via env). */
export function siteVerification(): Metadata["verification"] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  const yandex = process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION;
  if (!google && !bing && !yandex) return undefined;
  const verification: Metadata["verification"] = {};
  if (google) verification.google = google;
  if (yandex) verification.yandex = yandex;
  if (bing) {
    verification.other = { ...(verification.other ?? {}), "msvalidate.01": bing };
  }
  return verification;
}