import type { Metadata } from "next";
import { Inter, Jost } from "next/font/google";
import { SITE } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/page-meta";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import "./globals.css";

// Jost — escolhida por medição contra o logotipo, não por gosto.
// Contraste de traço 1,06 (o logo tem 1,08); altura-x/ascendente 0,608
// (o logo tem 0,596). Nenhuma das outras dez candidatas chegou perto.
// Manual da marca v2, 09/12/2026, página 11.
const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: SITE.title,
    description: SITE.description,
    canonicalPath: "/",
  }),
  keywords: [
    "forno de pizza napolitana",
    "forno de pizza compacto",
    "pedra biscotto",
    "forno de pizza apartamento",
    "forno CLAPE",
    "pizza napolitana artesanal",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${jost.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}