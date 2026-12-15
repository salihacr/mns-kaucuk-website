import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { withBasePath } from "@/lib/assetPath";
import "@/styles/style.css";
import "@/styles/pages.css";
import "@/styles/blog.css";
import "@/styles/contact.css";

// Agency FB: logo yazısı ve bölüm filigranları. Dosya src/fonts altında tutulur;
// Next.js derlemede adını özetleyip _next/static/media altına koyar ve CSS'e
// --font-agency değişkeni olarak bağlar.
const agencyFb = localFont({
  src: "../fonts/agency-fb-bold.ttf",
  weight: "700",
  style: "normal",
  display: "swap",
  variable: "--font-agency",
  fallback: ["Teko", "Saira Condensed", "Barlow Condensed", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#17191C",
};

export const metadata: Metadata = {
  title: "MNS Kauçuk ve Makina | Özel Elastomer & Kauçuk Parça Üretimi",
  description:
    "Numuneden seri üretime; kendi CNC kalıphanemiz ve 3D CMM ölçümüyle havacılık, savunma ve ağır sanayi için özel kauçuk ve poliüretan parçalar.",
  icons: {
    icon: {
      url: withBasePath("/assets/logos/mns/mns-emblem-gold.svg"),
      type: "image/svg+xml",
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={agencyFb.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Saira+Condensed:wght@600;700;800&family=Teko:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
