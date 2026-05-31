import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pachosoft — Tecnología y conocimiento contable para tu empresa",
  description:
    "Desarrollamos software a la medida, brindamos asesoría contable y capacitamos a equipos en Colombia. Tecnología que entiende tu negocio.",
  keywords: [
    "software contable Colombia",
    "desarrollo apps a la medida",
    "asesoría contable Cúcuta",
    "automatización Excel VBA",
    "DIAN NIIF software",
    "Pachosoft",
  ],
  authors: [{ name: "Pachosoft" }],
  openGraph: {
    title: "Pachosoft — Tecnología y conocimiento contable",
    description:
      "Software, asesoría y capacitación contable para empresas colombianas.",
    url: "https://pachosoft.com",
    siteName: "Pachosoft",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
