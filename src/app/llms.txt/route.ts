import { getSiteUrl } from "@/lib/site";

const marketingPages: { path: string; label: string }[] = [
  { path: "", label: "Home — forno CLAPE e lista de espera" },
  { path: "/historia", label: "História do fundador e origem do forno" },
  { path: "/biscotto", label: "Pedra Biscotto Saputo italiana legítima" },
  {
    path: "/farinha",
    label: "eBook Pizza Começa na Farinha + landing de calculadora",
  },
];

export function GET() {
  const base = getSiteUrl();
  const lines = [
    "# CLAPE — Forno de Pizza Napolitana Artesanal",
    "",
    "> Site institucional e pré-venda do forno CLAPE, fabricado à mão no Brasil",
    "> com pedra Biscotto Saputo italiana. Idioma principal: português (pt-BR).",
    "",
    "Contato comercial via WhatsApp; calculadoras de massa são áreas autenticadas",
    "(não listadas aqui).",
    "",
    "## Canonical site",
    base,
    "",
    "## Páginas públicas",
  ];

  for (const { path, label } of marketingPages) {
    lines.push(`- ${label}: ${base}${path}`);
  }

  lines.push(
    "",
    "## Structured data",
    "JSON-LD: Organization, WebSite, Product na home.",
    "",
    "## Sitemap",
    `${base}/sitemap.xml`,
    "",
    "## Redes sociais",
    "Instagram, Facebook e YouTube listados no rodapé do site.",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}