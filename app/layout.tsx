import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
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
      "Contabilidad inteligente. Respaldada por expertos, potenciada por IA.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={`${display.variable} ${body.variable} antialiased`}
    >
      <body className="bg-bg text-text font-body min-h-screen">{children}</body>
    </html>
  );
}
