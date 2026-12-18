import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, type Locale } from "@/i18n/config";
import {
  SECTION_SLUGS,
  getSectionAlternates,
  getSectionPath,
  resolveSectionKey,
  type SectionKey,
} from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";
import { UI } from "@/data/ui";
import { IMPRINT_ENABLED, MISSING_COMPANY_FIELDS } from "@/data/site";
import { getImprintPage, getPrivacyPage } from "@/data/legal";
import { breadcrumbJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { AboutView } from "@/components/AboutView";
import { ProductsView } from "@/components/ProductsView";
import { ContactView } from "@/components/ContactView";
import { ArticlesListView } from "@/components/ArticlesListView";
import { LegalView } from "@/components/LegalView";

const SECTIONS = (Object.keys(SECTION_SLUGS) as SectionKey[]).filter(
  (key) => IMPRINT_ENABLED || key !== "imprint"
);

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    SECTIONS.map((key) => ({ locale, section: SECTION_SLUGS[key][locale] }))
  );
}

function sectionText(locale: Locale, key: SectionKey) {
  const { meta, common } = TRANSLATIONS[locale];
  const ui = UI[locale];
  switch (key) {
    case "about":
      return { title: meta.aboutTitle, description: meta.aboutDescription, crumb: common.nav.about };
    case "products":
      return { title: meta.productsTitle, description: meta.productsDescription, crumb: common.nav.products };
    case "contact":
      return { title: meta.contactTitle, description: meta.contactDescription, crumb: common.nav.contact };
    case "articles":
      return { title: ui.articlesPage.title, description: ui.articlesPage.description, crumb: ui.nav.articles };
    case "privacy": {
      const p = getPrivacyPage(locale);
      return { title: `${p.title} | MNS Kauçuk`, description: p.description, crumb: p.title };
    }
    case "imprint": {
      const p = getImprintPage(locale);
      return { title: `${p.title} | MNS Kauçuk`, description: p.description, crumb: p.title };
    }
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}): Promise<Metadata> {
  const { locale, section } = await params;
  if (!isLocale(locale)) return {};
  const key = resolveSectionKey(locale, section);
  if (!key || (key === "imprint" && !IMPRINT_ENABLED)) return {};
  const t = sectionText(locale, key);
  return pageMetadata({
    locale,
    title: t.title,
    description: t.description,
    alternates: getSectionAlternates(key, locale),
  });
}

export default async function LocalizedSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  if (!isLocale(locale)) notFound();
  const key = resolveSectionKey(locale, section);
  if (!key || (key === "imprint" && !IMPRINT_ENABLED)) notFound();

  if (key === "imprint" && MISSING_COMPANY_FIELDS.length) {
    console.warn(
      `[künye] Eksik şirket bilgisi (src/data/site.ts → COMPANY): ${MISSING_COMPANY_FIELDS.join(", ")}`
    );
  }

  const { common } = TRANSLATIONS[locale];
  const crumbs = breadcrumbJsonLd([
    { name: common.nav.home, path: `/${locale}/` },
    { name: sectionText(locale, key).crumb, path: getSectionPath(locale, key) },
  ]);

  const view = {
    about: <AboutView locale={locale} />,
    products: <ProductsView locale={locale} />,
    contact: <ContactView locale={locale} />,
    articles: <ArticlesListView locale={locale} />,
    privacy: <LegalView locale={locale} page="privacy" />,
    imprint: <LegalView locale={locale} page="imprint" />,
  }[key];

  const isContact = key === "contact";
  return (
    <SiteShell
      locale={locale}
      activeNav={key}
      bodyClass={isContact ? "page-contact" : "page-inner"}
      showCta={!isContact}
      isContact={isContact}
    >
      <JsonLd data={crumbs} />
      {isContact && <JsonLd data={organizationJsonLd(locale)} />}
      {view}
    </SiteShell>
  );
}
