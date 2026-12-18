import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n/config";
import {
  ARTICLE_IDS,
  SECTION_SLUGS,
  getArticleAlternates,
  getHomeAlternates,
  getSectionAlternates,
  type SectionKey,
} from "@/i18n/routes";
import { ARTICLES } from "@/data/articles";
import { LEGAL_UPDATED } from "@/data/legal";
import { IMPRINT_ENABLED } from "@/data/site";

export const dynamic = "force-static";

/** Her sayfa, üç dildeki karşılıklarıyla (hreflang) birlikte listelenir. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const add = (
    alt: { canonical: string; languages: Record<string, string> },
    priority: number,
    lastModified?: string
  ) =>
    entries.push({
      url: alt.canonical,
      lastModified,
      priority,
      alternates: { languages: alt.languages },
    });

  for (const l of LOCALES) {
    add(getHomeAlternates(l), 1);
    for (const key of Object.keys(SECTION_SLUGS) as SectionKey[]) {
      if (key === "imprint" && !IMPRINT_ENABLED) continue;
      const legal = key === "privacy" || key === "imprint";
      add(getSectionAlternates(key, l), legal ? 0.3 : 0.8, legal ? LEGAL_UPDATED : undefined);
    }
    for (const id of ARTICLE_IDS) {
      add(getArticleAlternates(id, l), 0.6, ARTICLES[id][l].datePublished);
    }
  }
  return entries;
}
