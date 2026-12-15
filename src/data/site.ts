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
  priority?: boolean;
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
    priority: true,
    l: "18.3466%",
    t: "31.9108%",
  },
  {
    slug: "savunma",
    img: "/assets/sectors/defense-960.webp",
    width: 960,
    height: 640,
    objectPosition: "60% 46%",
    priority: true,
    l: "36.6932%",
    t: "31.9108%",
  },
  {
    slug: "denizcilik",
    img: "/assets/sectors/marine-960.webp",
    width: 960,
    height: 640,
    objectPosition: "50% 56%",
    priority: true,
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

export interface HomeProductMedia {
  mediaClass: string;
  img: string;
  mat: string;
}

export const HOME_PRODUCT_MEDIA: HomeProductMedia[] = [
  {
    mediaClass: "media-oring",
    img: "/assets/products/white-background/oring.webp",
    mat: "FKM · VMQ · EPDM · NBR",
  },
  {
    mediaClass: "media-vibration",
    img: "/assets/products/white-background/vibration.webp",
    mat: "NR · CR · SBR",
  },
  {
    mediaClass: "media-diaphragm",
    img: "/assets/products/white-background/diaphragm.webp",
    mat: "VMQ · EPDM · NBR",
  },
  {
    mediaClass: "media-coupling",
    img: "/assets/products/white-background/coupling.webp",
    mat: "NBR · PU · NR",
  },
  {
    mediaClass: "media-oil-seal",
    img: "/assets/products/white-background/oil-seal.webp",
    mat: "PU · FKM · NBR",
  },
  {
    mediaClass: "media-wheel-roller",
    img: "/assets/products/white-background/wheel-roller.webp",
    mat: "PU · NBR · EPDM",
  },
  {
    mediaClass: "media-rubber-metal-2",
    img: "/assets/products/white-background/rubber-metal-2.webp",
    mat: "Çelik / Al · Elastomer",
  },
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
      { src: "/assets/logos/references/baykar.png", alt: "Baykar" },
      { src: "/assets/logos/references/tei.png", alt: "TEI" },
      { src: "/assets/logos/references/mke.svg", alt: "MKE" },
      { src: "/assets/logos/references/altinay.svg", alt: "Altınay Savunma" },
      { src: "/assets/logos/references/taac.svg", alt: "TAAC" },
      { src: "/assets/logos/references/sarkuysan.png", alt: "Sarkuysan" },
    ],
  },
  {
    dir: "dir-r",
    logos: [
      { src: "/assets/logos/references/sedef.png", alt: "Sedef Shipyard" },
      { src: "/assets/logos/references/tersan.svg", alt: "Tersan" },
      { src: "/assets/logos/references/sefine.svg", alt: "Sefine Shipyard" },
      { src: "/assets/logos/references/anadolu.png", alt: "Anadolu Shipyard" },
      { src: "/assets/logos/references/netlog.png", alt: "Netlog Lojistik" },
    ],
  },
  {
    dir: "dir-s",
    logos: [
      { src: "/assets/logos/references/hascelik.svg", alt: "Hasçelik" },
      { src: "/assets/logos/references/karmetal.png", alt: "Karmetal" },
      { src: "/assets/logos/references/sima.png", alt: "Sima Alüminyum" },
      { src: "/assets/logos/references/inci.png", alt: "İnci Endüstri" },
      { src: "/assets/logos/references/saritas.svg", alt: "Sarıtaş" },
      { src: "/assets/logos/references/ulker.webp", alt: "Ülker" },
    ],
  },
];
