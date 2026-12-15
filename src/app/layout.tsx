import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { withBasePath } from "@/lib/assetPath";
import { SITE_URL } from "@/data/site";
import { Analytics } from "@/components/Analytics";
import "@/styles/style.css";
import "@/styles/pages.css";
import "@/styles/blog.css";
import "@/styles/contact.css";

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
    <html lang="tr">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
