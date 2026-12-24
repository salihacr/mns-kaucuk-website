/**
 * Sitenin yayınlanacağı tam adres (alan adı). Canonical, hreflang, sitemap ve
 * paylaşım (Open Graph) bağlantıları bu adresle üretilir. Derlemede
 * NEXT_PUBLIC_SITE_URL ile değiştirilebilir. Sonunda "/" olmamalı.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mnskaucuk.com"
).replace(/\/+$/, "");

/**
 * Şirketin resmî bilgileri — Künye / Impressum ve KVKK metinlerinde kullanılır.
 * BOŞ alanları yayından önce doldurun: Almanya'ya yönelik sayfalarda (Impressum)
 * vergi ve sicil bilgileri yasal olarak beklenir. Boş bırakılan satır sayfada
 * gösterilmez ve derleme sırasında uyarı verir.
 */
export const COMPANY = {
  legalName:
    "MNS Kauçuk ve Makina Teçhizat İthalat İhracat Sanayi Ticaret Limited Şirketi",
  shortName: "MNS Kauçuk ve Makina",
  brand: "MNS Kauçuk",
  street: "Evliya Çelebi Mh. Cömert Sk. Tuzla Gemi Yan. San. Sit. F-Blok No: 32",
  /** Posta kodu (biliniyorsa) */
  postalCode: "",
  city: "Tuzla / İstanbul",
  country: { tr: "Türkiye", en: "Türkiye", de: "Türkei" },
  manager: "Munise Aktağ",
  /** Örn. "İstanbul Ticaret Sicili Müdürlüğü, Sicil No: 123456-5" */
  tradeRegistry: "",
  /** 16 haneli MERSİS numarası */
  mersisNo: "",
  /** Örn. "Tuzla Vergi Dairesi" */
  taxOffice: "",
  taxNo: "",
  /** Varsa AB KDV numarası; yoksa boş kalsın */
  vatId: "",
  /** Sitenin barındırıldığı hizmet (gizlilik metninde adı geçer) */
  hostingProvider: "Cloudflare Pages / Workers (Cloudflare, Inc., ABD)",
} as const;

export const MISSING_COMPANY_FIELDS = (
  ["tradeRegistry", "mersisNo", "taxOffice", "taxNo"] as const
).filter((k) => !COMPANY[k]);

/** Künye / Imprint / Impressum sayfasının yayında olup olmadığını belirler. */
export const IMPRINT_ENABLED = false;

export const SITE_CONTACT = {
  mobileDisplay: "+90 541 148 28 41",
  mobileHref: "tel:+905411482841",
  landlineDisplay: "+90 262 263 02 78",
  landlineHref: "tel:+902622630278",
  email: "info@mnskaucuk.com",
  emailHref: "mailto:info@mnskaucuk.com",
  instagramHref: "https://www.instagram.com/mnskaucuk",
  linkedinHref: "https://www.linkedin.com/company/mns-kaucuk/",
  /**
   * İletişim formu gönderimi — Web3Forms (https://web3forms.com, ücretsiz plan).
   * web3forms.com'da info@mnskaucuk.com ile "Create Access Key" deyin; gelen anahtarı
   * buraya yazın ya da derlemede NEXT_PUBLIC_WEB3FORMS_KEY ortam değişkeni olarak verin.
   * Bu anahtar gizli değildir, tarayıcıda görünmesi normaldir.
   * Boş kalırsa form, ziyaretçinin e-posta uygulamasında hazır bir mesaj açar.
   */
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
} as const;

/**
 * Google Analytics 4 (G-XXXXXXXXXX) veya Google Tag Manager (GTM-XXXXXXXX).
 * Derlemede NEXT_PUBLIC_GA_ID ortam değişkeniyle değiştirilebilir.
 * Boşsa ya da biçimi hatalıysa analiz kodu, çerez bildirimi ve gizlilik metnindeki
 * Google Analytics paragrafları hiç üretilmez; site çerezsiz çalışır.
 */
const rawGaId = (process.env.NEXT_PUBLIC_GA_ID ?? "G-XRTCV2XFVR").trim();
export const SITE_ANALYTICS = {
  gaId: /^(G|GTM)-[A-Z0-9]{4,}$/.test(rawGaId) ? rawGaId : "",
} as const;
export const ANALYTICS_ENABLED = Boolean(SITE_ANALYTICS.gaId);

export interface HeroBackground {
  id: string;
  src: string;
  src960: string;
  objectPosition: string;
  priority?: boolean;
}

export const HERO_OPENING_IMAGE = {
  id: "default",
  src: "/assets/hero/mns-kaucuk-hero-1920.webp",
  src960: "/assets/hero/mns-kaucuk-hero-960.webp",
  objectPosition: "67% 50%",
  priority: true,
} satisfies HeroBackground;

export const HERO_BACKGROUNDS: HeroBackground[] = [
  HERO_OPENING_IMAGE,
  {
    id: "havacilik",
    src: "/assets/sectors/aerospace-1920.webp",
    src960: "/assets/sectors/aerospace-960.webp",
    objectPosition: "50% 50%",
  },
  {
    id: "savunma",
    src: "/assets/sectors/defense-1920.webp",
    src960: "/assets/sectors/defense-960.webp",
    objectPosition: "58% 46%",
  },
  {
    id: "denizcilik",
    src: "/assets/sectors/marine-1920.webp",
    src960: "/assets/sectors/marine-960.webp",
    objectPosition: "50% 55%",
  },
  {
    id: "lojistik",
    src: "/assets/sectors/logistics-1920.webp",
    src960: "/assets/sectors/logistics-960.webp",
    objectPosition: "44% 50%",
  },
  {
    id: "demir-celik",
    src: "/assets/sectors/steel-1920.webp",
    src960: "/assets/sectors/steel-960.webp",
    objectPosition: "42% 54%",
  },
  {
    id: "agir-sanayi",
    src: "/assets/sectors/heavy-industry-1920.webp",
    src960: "/assets/sectors/heavy-industry-960.webp",
    objectPosition: "48% 52%",
  },
];

export type SectorSlug =
  | "havacilik"
  | "savunma"
  | "denizcilik"
  | "lojistik"
  | "demir-celik"
  | "agir-sanayi";

export interface HoneycombCellConfig {
  slug: SectorSlug;
  img: string;
  width: number;
  height: number;
  objectPosition: string;
  l: string;
  t: string;
}

export const HONEYCOMB_CELLS: HoneycombCellConfig[] = [
  {
    slug: "havacilik",
    img: "/assets/sectors/aerospace-960.webp",
    width: 960,
    height: 640,
    objectPosition: "44% 52%",
    l: "18.3466%",
    t: "31.9108%",
  },
  {
    slug: "savunma",
    img: "/assets/sectors/defense-960.webp",
    width: 960,
    height: 640,
    objectPosition: "60% 46%",
    l: "36.6932%",
    t: "31.9108%",
  },
  {
    slug: "denizcilik",
    img: "/assets/sectors/marine-960.webp",
    width: 960,
    height: 640,
    objectPosition: "50% 56%",
    l: "9.1733%",
    t: "47.8662%",
  },
  {
    slug: "lojistik",
    img: "/assets/sectors/logistics-960.webp",
    width: 960,
    height: 640,
    objectPosition: "40% 50%",
    l: "45.8665%",
    t: "47.8662%",
  },
  {
    slug: "demir-celik",
    img: "/assets/sectors/steel-960.webp",
    width: 960,
    height: 640,
    objectPosition: "38% 56%",
    l: "27.5199%",
    t: "47.8662%",
  },
  {
    slug: "agir-sanayi",
    img: "/assets/sectors/heavy-industry-960.webp",
    width: 960,
    height: 540,
    objectPosition: "44% 52%",
    l: "18.3466%",
    t: "63.8216%",
  },
];

export const GHOST_HEXES: Array<{ l: string; t: string; filled?: boolean }> = [
  { l: "9.1733%", t: "15.9554%" },
  { l: "27.5199%", t: "15.9554%" },
  { l: "45.8665%", t: "15.9554%" },
  { l: "55.0398%", t: "0.0000%" },
  { l: "55.0398%", t: "31.9108%" },
  { l: "64.2131%", t: "15.9554%", filled: true },
  { l: "64.2131%", t: "47.8662%", filled: true },
  { l: "73.3863%", t: "31.9108%" },
  { l: "0.0000%", t: "63.8216%" },
  { l: "55.0398%", t: "63.8216%", filled: true },
  { l: "73.3863%", t: "63.8216%" },
  { l: "82.5596%", t: "47.8662%" },
  { l: "45.8665%", t: "79.7770%", filled: true },
  { l: "64.2131%", t: "79.7770%" },
  { l: "82.5596%", t: "79.7770%" },
  { l: "9.1733%", t: "79.7770%" },
  { l: "27.5199%", t: "79.7770%" },
];

export const SECTOR_MEDIA = [
  { mediaClass: "media-aerospace", img1920: "/assets/sectors/aerospace-1920.webp" },
  { mediaClass: "media-defense", img1920: "/assets/sectors/defense-1920.webp" },
  { mediaClass: "media-marine", img1920: "/assets/sectors/marine-1920.webp" },
  { mediaClass: "media-logistics", img1920: "/assets/sectors/logistics-1920.webp" },
  { mediaClass: "media-steel", img1920: "/assets/sectors/steel-1920.webp" },
  { mediaClass: "media-machinery", img1920: "/assets/sectors/heavy-industry-1920.webp" },
] as const;

export const REFERENCE_ROWS: Array<{
  dir: "dir-l" | "dir-r" | "dir-s";
  logos: Array<{ src: string; alt: string }>;
}> = [
  {
    dir: "dir-l",
    logos: [
      { src: "/assets/logos/references/tusas.svg", alt: "TUSAŞ" },
      { src: "/assets/logos/references/baykar.webp", alt: "Baykar" },
      { src: "/assets/logos/references/tei.webp", alt: "TEI" },
      { src: "/assets/logos/references/mke.svg", alt: "MKE" },
      { src: "/assets/logos/references/altinay.svg", alt: "Altınay Savunma" },
      { src: "/assets/logos/references/taac.svg", alt: "TAAC" },
      { src: "/assets/logos/references/sarkuysan.webp", alt: "Sarkuysan" },
    ],
  },
  {
    dir: "dir-r",
    logos: [
      { src: "/assets/logos/references/sedef.webp", alt: "Sedef Shipyard" },
      { src: "/assets/logos/references/tersan.svg", alt: "Tersan" },
      { src: "/assets/logos/references/sefine.svg", alt: "Sefine Shipyard" },
      { src: "/assets/logos/references/anadolu.webp", alt: "Anadolu Shipyard" },
      { src: "/assets/logos/references/netlog.webp", alt: "Netlog Lojistik" },
    ],
  },
  {
    dir: "dir-s",
    logos: [
      { src: "/assets/logos/references/hascelik.svg", alt: "Hasçelik" },
      { src: "/assets/logos/references/karmetal.webp", alt: "Karmetal" },
      { src: "/assets/logos/references/sima.webp", alt: "Sima Alüminyum" },
      { src: "/assets/logos/references/inci.webp", alt: "İnci Endüstri" },
      { src: "/assets/logos/references/saritas.svg", alt: "Sarıtaş" },
      { src: "/assets/logos/references/ulker.webp", alt: "Ülker" },
    ],
  },
];
