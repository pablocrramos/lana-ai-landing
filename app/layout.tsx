import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LanaAI — Contabilidad inteligente, respaldada por contadores",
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
      className={`${display.variable} ${sans.variable}`}
    >
      <body className="min-h-screen bg-surface-0 text-ink-1 bg-grain">
        {children}
      </body>
    </html>
  );
}
