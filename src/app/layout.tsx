import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SITE } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/page-meta";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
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
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}