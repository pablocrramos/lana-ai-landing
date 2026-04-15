import type { Metadata } from "next";
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LanaAI — Contabilidad inteligente, respaldada por expertos",
  description:
    "LanaAI combina la confiabilidad de contadores expertos con la velocidad de la IA para resolver la contabilidad en México.",
  metadataBase: new URL("https://lanaai.mx"),
  openGraph: {
    title: "LanaAI",
    description:
      "Contabilidad inteligente. Respaldada por contadores, potenciada por IA.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-MX"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-ink-1 text-chalk-1 bg-grain">
        {children}
      </body>
    </html>
  );
}
