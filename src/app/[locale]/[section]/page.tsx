import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@/i18n/config";
import {
  SECTION_SLUGS,
  getSectionAlternates,
  resolveSectionKey,
  type SectionKey,
} from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";
import { SiteShell } from "@/components/SiteShell";
import { AboutView } from "@/components/AboutView";
import { ProductsView } from "@/components/ProductsView";
import { ContactView } from "@/components/ContactView";

const PAGE_SECTIONS: Exclude<SectionKey, "articles">[] = [
  "about",
  "products",
  "contact",
];

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PAGE_SECTIONS.map((key) => ({
      locale,
      section: SECTION_SLUGS[key][locale],
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}): Promise<Metadata> {
  const { locale, section } = await params;
  if (!isLocale(locale)) return {};
  const sectionKey = resolveSectionKey(locale, section);
  if (!sectionKey || sectionKey === "articles") return {};

  const { meta } = TRANSLATIONS[locale];
  const titles = {
    about: { title: meta.aboutTitle, description: meta.aboutDescription },
    products: {
      title: meta.productsTitle,
      description: meta.productsDescription,
    },
    contact: {
      title: meta.contactTitle,
      description: meta.contactDescription,
    },
  };

  return {
    ...titles[sectionKey],
    alternates: {
      languages: getSectionAlternates(sectionKey),
    },
  };
}

export default async function LocalizedSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  if (!isLocale(locale)) notFound();

  const sectionKey = resolveSectionKey(locale, section);
  if (!sectionKey || sectionKey === "articles") notFound();

  if (sectionKey === "about") {
    return (
      <SiteShell locale={locale} activeNav="about" bodyClass="page-inner">
        <AboutView locale={locale} />
      </SiteShell>
    );
  }

  if (sectionKey === "products") {
    return (
      <SiteShell locale={locale} activeNav="products" bodyClass="page-inner">
        <ProductsView locale={locale} />
      </SiteShell>
    );
  }

  return (
    <SiteShell
      locale={locale}
      activeNav="contact"
      bodyClass="page-contact"
      showCta={false}
      isContact
    >
      <ContactView locale={locale} />
    </SiteShell>
  );
}
