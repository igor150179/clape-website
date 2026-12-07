import { buildProductJsonLd } from "@/lib/json-ld";

/** JSON-LD Product — home. */
export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildProductJsonLd()) }}
    />
  );
}