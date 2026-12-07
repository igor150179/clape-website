import {
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
} from "@/lib/json-ld";

function jsonLdScript(data: object) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Organization + WebSite em todas as páginas do site de marketing. */
export function GlobalJsonLd() {
  return (
    <>
      {jsonLdScript(buildOrganizationJsonLd())}
      {jsonLdScript(buildWebsiteJsonLd())}
    </>
  );
}