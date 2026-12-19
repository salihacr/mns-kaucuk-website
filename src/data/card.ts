/**
 * DİJİTAL KARTVİZİT — VERİ
 * /kartvizit/ sayfasındaki tüm içerik buradan gelir.
 *
 * Telefon ve e-posta, sitenin geri kalanıyla aynı kalsın diye
 * `site.ts` içindeki SITE_CONTACT'tan okunur. Numara veya e-posta
 * değişecekse orayı güncelleyin; hem site hem kartvizit güncellenir.
 */
import { SITE_CONTACT } from "./site";

const e164 = (href: string) => href.replace(/^tel:/, "");

export const cardData = {
  /* ── Şirket ── */
  company: {
    name: "MNS Kauçuk",
    legalName: "MNS Kauçuk", // Rehbere kaydedilirken "Kuruluş" alanına yazılır
    // Kısa tanıtım: yalnızca uzun telefon ekranlarında görünür. Boş bırakılırsa hiç gösterilmez.
    summary:
      "Havacılık, savunma, denizcilik ve ağır sanayi için projeye özel kauçuk ve poliüretan parçalar.",
  },

  /* ── Sorumlu kişi ── */
  person: {
    firstName: "Munise",
    lastName: "Aktağ",
    title: "Kurucu / Genel Müdür",
  },

  /* ── İletişim ── */
  contact: {
    mobile: { display: SITE_CONTACT.mobileDisplay, e164: e164(SITE_CONTACT.mobileHref) },
    landline: { display: SITE_CONTACT.landlineDisplay, e164: e164(SITE_CONTACT.landlineHref) },
    whatsapp: {
      enabled: true, // WhatsApp düğmesini gizlemek için false yapın
      e164: e164(SITE_CONTACT.mobileHref),
      message: "Merhaba, MNS Kauçuk kartvizitinizden ulaşıyorum.",
    },
    email: SITE_CONTACT.email,
    website: "https://mnskaucuk.com",
  },

  /* ── Adres ve harita ── */
  location: {
    // Ekranda görünen satırlar (haritanın altındaki şeride iki satır olarak sığacak kırılım)
    lines: ["Tuzla Gemi Yan. San. Sit. F Blok No:32", "Evliya Çelebi Mh. Cömert Sk. Tuzla / İstanbul"],
    // Rehber kaydı (vCard) için
    street: "Evliya Çelebi Mh. Cömert Sk. Tuzla Gemi Yan. San. Sit. F Blok No:32",
    district: "Tuzla",
    city: "İstanbul",
    country: "Türkiye",
    /**
     * Harita ve yol tarifi bu noktayı kullanır.
     * F Blok No:32 Google'da bina olarak kayıtlı olmadığından, aynı sitenin Google kaydı
     * "Tuzla Gemiciler Sanayi Sitesi" (Genç Osman Cd. No:45) kullanılıyor; Cömert Sk. bu sitenin içinde.
     * Binayı Google'a eklerseniz: binaya sağ tıklayın → en üstteki koordinatı buraya yazın.
     */
    coords: { lat: 40.8396482, lng: 29.2959073 } as { lat: number; lng: number } | null,
    // Google yer kimliği: yol tarifinde hedefin adıyla açılmasını sağlar. Bilinmiyorsa "" bırakın.
    placeId: "ChIJ2Yc0Kk_cyhQRPqfE0nb2hLY",
    // coords null ise harita bu metinle arama yapar
    mapsQuery: "Tuzla Gemiciler Sanayi Sitesi, Genç Osman Cd. No:45, Tuzla, İstanbul",
    zoom: 17,
  },

  /* ── Görseller (public/ altındaki yollar) ── */
  assets: {
    emblem: "/assets/logos/mns/mns-emblem-gold.svg",
    wordmark: "/assets/logos/mns/mns-kaucuk-dark.svg",
    watermark: "/assets/logos/mns/mns-emblem-black.svg",
  },
};

export type CardData = typeof cardData;
