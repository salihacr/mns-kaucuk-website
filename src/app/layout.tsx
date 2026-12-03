import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { withBasePath } from "@/lib/assetPath";
import "@/styles/style.css";
import "@/styles/pages.css";
import "@/styles/blog.css";
import "@/styles/contact.css";

export const viewport: Viewport = {
  themeColor: "#17191C",
};

export const metadata: Metadata = {
  title: "MNS Kauçuk ve Makina | Özel Elastomer & Kauçuk Parça Üretimi",
  description:
    "Numuneden seri üretime; kendi CNC kalıphanemiz ve Mitutoyo CMM ölçümüyle havacılık, savunma ve ağır sanayi için özel kauçuk ve poliüretan parçalar.",
  icons: {
    icon: {
      url: withBasePath("/assets/logos/mns/mns-emblem-gold.svg"),
      type: "image/svg+xml",
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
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
