import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, Shippori_Mincho, Yuji_Syuku } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "./components/LenisProvider";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const shippori = Shippori_Mincho({
  variable: "--font-shippori",
  weight: ["400", "500"],
  preload: false,
});

// 代表の手書き風サイン用の毛筆体
const yujiSyuku = Yuji_Syuku({
  variable: "--font-yuji-syuku",
  weight: "400",
  preload: false,
});

export const metadata: Metadata = {
  title: "KIA株式会社",
  description: "KIA Corporation — Kick In Answer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${interTight.variable} ${instrumentSerif.variable} ${shippori.variable} ${yujiSyuku.variable}`}
    >
      <body className="bg-ink text-paper">
        <LenisProvider>
          {children}
        </LenisProvider>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
