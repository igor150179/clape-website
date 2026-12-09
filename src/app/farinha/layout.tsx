import { Inter, Jost } from "next/font/google";
import { buildPageMetadata } from "@/lib/page-meta";
import "./farinha.css";

// A /farinha é CLAPE Edu. Usa as duas fontes do sistema, como todo o resto.
// Antes desta data a página carregava quatro fontes próprias — Playfair, Lora,
// Source Sans e Caveat — nenhuma delas da marca.
// Manual da marca v2, 09/12/2026, páginas 10 a 12.
const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-farinha-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-farinha-sans",
  display: "swap",
});

export const metadata = buildPageMetadata({
  title:
    "Pizza Começa na Farinha — eBook + Calculadora de Massa | Igor Oliveira · Clape",
  description:
    "Escolha a farinha certa no supermercado brasileiro e calcule sua massa em gramas. eBook + Calculadora online exclusiva. Napolitana, NY, romana e pão. Por Igor Oliveira — Clape.",
  canonicalPath: "/farinha",
  ogImagePath: "/farinha/capa-livro.png",
  ogImageAlt: "Capa do eBook Pizza Começa na Farinha",
  ogImageWidth: 800,
  ogImageHeight: 1000,
});

export default function FarinhaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`farinha-page ${jost.variable} ${inter.variable}`}
    >
      {children}
    </div>
  );
}
