import type { Metadata, Viewport } from "next";
import BusinessCard from "@/components/card/BusinessCard";
import { cardData } from "@/data/card";
import { fullName } from "@/lib/card";
import "@/styles/kartvizit.css";

const title = `${fullName(cardData)} · ${cardData.company.name}`;
const description = `${cardData.person.title} — ${cardData.company.name}. Telefon, e-posta, web ve konum bilgileri.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "profile",
    title,
    description,
    locale: "tr_TR",
  },
  formatDetection: { telephone: false },
  // QR koddan açılan kişisel kartvizit: arama sonuçlarında görünmesin
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#F4F4F1",
  viewportFit: "cover",
};

export default function KartvizitPage() {
  return <BusinessCard />;
}
