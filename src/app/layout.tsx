import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { withBasePath } from "@/lib/assetPath";
import { SITE_URL } from "@/data/site";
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
  fallback: ["Barlow Condensed", "Arial Narrow", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#17191C",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MNS Kauçuk ve Makina | Özel Elastomer & Kauçuk Parça Üretimi",
  description:
    "Numuneden seri üretime; kendi CNC kalıphanemiz ve 3D CMM ölçümüyle havacılık, savunma ve ağır sanayi için özel kauçuk ve poliüretan parçalar.",
  applicationName: "MNS Kauçuk",
  formatDetection: { telephone: false, address: false, email: false },
  manifest: withBasePath("/manifest.webmanifest"),
  icons: {
    icon: [
      { url: withBasePath("/favicon.ico"), sizes: "32x32" },
      { url: withBasePath("/assets/logos/mns/mns-emblem-gold.svg"), type: "image/svg+xml" },
    ],
    apple: { url: withBasePath("/apple-touch-icon.png"), sizes: "180x180" },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={agencyFb.variable}>
      <body>{children}</body>
    </html>
  );
}
