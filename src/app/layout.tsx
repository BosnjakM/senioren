import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import { SITE } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Senioren Unterhaltsreinigung | Reinigungsfirma Zürich",
    template: "%s | Senioren-Unterhaltsreinigung GmbH",
  },
  description:
    "Reinigungsfirma in Zürich: Seniorenservice, Unterhaltsreinigung, Haushaltshilfe, Umzugsreinigung, Räumung und Gebäudereinigung. Zuverlässig und persönlich.",
  openGraph: {
    locale: "de_CH",
    type: "website",
    siteName: SITE.shortName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de-CH">
      <body className={`${inter.variable} ${manrope.variable} antialiased`}>
        <LocalBusinessJsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
