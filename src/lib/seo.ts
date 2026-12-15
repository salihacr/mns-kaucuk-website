import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/i18n/config";
import { absoluteUrl } from "@/i18n/routes";
import { COMPANY, SITE_CONTACT } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";

const OG_LOCALE: Record<Locale, string> = { tr: "tr_TR", en: "en_US", de: "de_DE" };
export const OG_IMAGE = "/assets/og/og-image.jpg";

/** Sayfa başlığı, açıklaması, canonical/hreflang ve paylaşım kartını tek yerden üretir. */
export function pageMetadata({
  locale,
  title,
  description,
  alternates,
  type = "website",
  publishedTime,
  noindex = false,
}: {
  locale: Locale;
  title: string;
  description: string;
  alternates: { canonical: string; languages: Record<string, string> };
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
}): Metadata {
  const image = {
    url: absoluteUrl(OG_IMAGE),
    width: 1200,
    height: 630,
    alt: TRANSLATIONS[locale].meta.siteName,
  };
  return {
    title,
    description,
    alternates,
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      siteName: TRANSLATIONS[locale].meta.siteName,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      url: alternates.canonical,
      title,
      description,
      images: [image],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

/** Arama motorları için şirket bilgisi (schema.org) */
export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: COMPANY.shortName,
    legalName: COMPANY.legalName,
    url: absoluteUrl(`/${locale}/`),
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl(OG_IMAGE),
    email: SITE_CONTACT.email,
    telephone: SITE_CONTACT.landlineHref.replace(/^tel:/, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.street,
      addressLocality: "Tuzla",
      addressRegion: "İstanbul",
      ...(COMPANY.postalCode ? { postalCode: COMPANY.postalCode } : {}),
      addressCountry: "TR",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: SITE_CONTACT.mobileHref.replace(/^tel:/, ""),
        email: SITE_CONTACT.email,
        availableLanguage: ["Turkish", "English", "German"],
      },
    ],
    sameAs: [SITE_CONTACT.instagramHref, SITE_CONTACT.linkedinHref],
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
