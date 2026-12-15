import type { Locale } from "@/i18n/config";
import type { ArticleId } from "@/i18n/routes";
import { ARTICLES } from "@/data/articles";
import { BASE_PATH } from "./assetPath";

/** Makale gövdesini sayfaya hazırlar: iç linklere alt yol eklenir, tablolar yatay kaydırılabilir kutuya alınır. */
export function articleBodyHtml(locale: Locale, id: ArticleId): string {
  let html = ARTICLES[id][locale].bodyHtml;
  if (BASE_PATH) html = html.replace(/href="\//g, `href="${BASE_PATH}/`);
  return html
    .replace(/<table>/g, '<div class="prose-table-wrap" tabindex="0" role="region"><table>')
    .replace(/<\/table>/g, "</table></div>");
}

/** Okuma süresi: dakikada ~200 kelime, en az 1 dakika */
export function readMinutes(locale: Locale, id: ArticleId): number {
  const text = ARTICLES[id][locale].bodyHtml.replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
