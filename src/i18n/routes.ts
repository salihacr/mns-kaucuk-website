import { DEFAULT_LOCALE, LOCALES, type Locale, isLocale } from "./config";
import { SITE_URL } from "@/data/site";
import { BASE_PATH } from "@/lib/assetPath";

export type SectionKey =
  | "about"
  | "products"
  | "contact"
  | "articles"
  | "privacy"
  | "imprint";

export const SECTION_SLUGS: Record<SectionKey, Record<Locale, string>> = {
  about: {
    tr: "hakkimizda",
    en: "about",
    de: "ueber-uns",
  },
  products: {
    tr: "urunler",
    en: "products",
    de: "produkte",
  },
  contact: {
    tr: "iletisim",
    en: "contact",
    de: "kontakt",
  },
  articles: {
    tr: "makaleler",
    en: "articles",
    de: "beitraege",
  },
  privacy: {
    tr: "gizlilik",
    en: "privacy",
    de: "datenschutz",
  },
  imprint: {
    tr: "kunye",
    en: "imprint",
    de: "impressum",
  },
};

export type ArticleId =
  | "elastomer-selection"
  | "reverse-engineering-cmm"
  | "mold-design-tolerance-control";

export const ARTICLE_SLUGS: Record<ArticleId, Record<Locale, string>> = {
  "elastomer-selection": {
    tr: "elastomer-secimi",
    en: "elastomer-selection",
    de: "elastomerwahl",
  },
  "reverse-engineering-cmm": {
    tr: "tersine-muhendislik-cmm",
    en: "reverse-engineering-cmm",
    de: "reverse-engineering-cmm",
  },
  "mold-design-tolerance-control": {
    tr: "kalip-tasarimi-tolerans-yonetimi",
    en: "mold-design-tolerance-control",
    de: "formenbau-toleranzmanagement",
  },
};

export const ARTICLE_IDS: ArticleId[] = [
  "elastomer-selection",
  "reverse-engineering-cmm",
  "mold-design-tolerance-control",
];

export function getHomePath(locale: Locale): string {
  return `/${locale}/`;
}

export function getSectionPath(locale: Locale, section: SectionKey): string {
  return `/${locale}/${SECTION_SLUGS[section][locale]}/`;
}

export function getArticlePath(locale: Locale, articleId: ArticleId): string {
  return `/${locale}/${SECTION_SLUGS.articles[locale]}/${ARTICLE_SLUGS[articleId][locale]}/`;
}

export function resolveSectionKey(
  locale: Locale,
  segment: string
): SectionKey | null {
  for (const key of Object.keys(SECTION_SLUGS) as SectionKey[]) {
    if (SECTION_SLUGS[key][locale] === segment) {
      return key;
    }
  }
  return null;
}

export function resolveArticleId(
  locale: Locale,
  slug: string
): ArticleId | null {
  for (const id of ARTICLE_IDS) {
    if (ARTICLE_SLUGS[id][locale] === slug) {
      return id;
    }
  }
  return null;
}

/** Sitenin tam adresi + alt yol (ör. https://mnskaucuk.com/tr/) */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${BASE_PATH}${path}`;
}

function alternatesFor(pathFor: (l: Locale) => string, current: Locale) {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = absoluteUrl(pathFor(l));
  languages["x-default"] = absoluteUrl(pathFor(DEFAULT_LOCALE));
  return { canonical: absoluteUrl(pathFor(current)), languages };
}

export function getHomeAlternates(locale: Locale) {
  return alternatesFor(getHomePath, locale);
}

export function getSectionAlternates(section: SectionKey, locale: Locale) {
  return alternatesFor((l) => getSectionPath(l, section), locale);
}

export function getArticleAlternates(articleId: ArticleId, locale: Locale) {
  return alternatesFor((l) => getArticlePath(l, articleId), locale);
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0 || !isLocale(parts[0])) {
    return getHomePath(targetLocale);
  }

  const currentLocale = parts[0];
  if (parts.length === 1) {
    return getHomePath(targetLocale);
  }

  const sectionKey = resolveSectionKey(currentLocale, parts[1]);
  if (!sectionKey) {
    return getHomePath(targetLocale);
  }

  if (sectionKey === "articles" && parts[2]) {
    const articleId = resolveArticleId(currentLocale, parts[2]);
    if (articleId) {
      return getArticlePath(targetLocale, articleId);
    }
    return getHomePath(targetLocale);
  }

  return getSectionPath(targetLocale, sectionKey);
}
