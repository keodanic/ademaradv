import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3, Space_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PreviewPaused } from "@/components/PreviewPaused";
import { ScrollManager } from "@/components/ScrollManager";
import { advogado } from "@/data/advogado";
import { previewConfig } from "@/data/client";
import "./globals.css";

// O peso 400 atende o itálico font-normal dos destaques.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const metadataSite: Metadata = {
  title: {
    default: `${advogado.marcaCompleta} | ${advogado.oab}`,
    template: `%s | ${advogado.marcaCompleta}`,
  },
  description:
    "Regularização de imóveis, usucapião, inventário, retificação de área, análise de matrícula e contratos imobiliários em Teresina - PI. OAB/PI 7.730.",
};

const metadataPausada: Metadata = {
  title: "Prévia temporariamente desativada",
  description: `${previewConfig.agencyName} • Ambiente de Demonstração`,
  robots: { index: false, follow: false },
};

export const metadata: Metadata = previewConfig.isPaused
  ? metadataPausada
  : metadataSite;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${sourceSans.variable} ${spaceMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        {previewConfig.isPaused ? (
          <PreviewPaused />
        ) : (
          <>
            <ScrollManager />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </>
        )}
      </body>
    </html>
  );
}
