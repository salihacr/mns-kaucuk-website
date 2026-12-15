import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@/i18n/config";
import {
  ARTICLE_IDS,
  ARTICLE_SLUGS,
  SECTION_SLUGS,
  absoluteUrl,
  getArticleAlternates,
  getArticlePath,
  getSectionPath,
  resolveArticleId,
  resolveSectionKey,
} from "@/i18n/routes";
import { ARTICLES } from "@/data/articles";
import { TRANSLATIONS } from "@/data/translations";
import { UI } from "@/data/ui";
import { OG_IMAGE, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { ArticleProgressBar, ArticleView } from "@/components/ArticleView";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    ARTICLE_IDS.map((articleId) => ({
      locale,
      section: SECTION_SLUGS.articles[locale],
      slug: ARTICLE_SLUGS[articleId][locale],
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, section, slug } = await params;
  if (!isLocale(locale)) return {};
  if (resolveSectionKey(locale, section) !== "articles") return {};
  const articleId = resolveArticleId(locale, slug);
  if (!articleId) return {};

  const article = ARTICLES[articleId][locale];
  return pageMetadata({
    locale,
    title: article.pageTitle,
    description: article.description,
    alternates: getArticleAlternates(articleId, locale),
    type: "article",
    publishedTime: article.datePublished,
  });
}

export default async function LocalizedArticlePage({
  params,
}: {
  params: Promise<{ locale: string; section: string; slug: string }>;
}) {
  const { locale, section, slug } = await params;
  if (!isLocale(locale)) notFound();
  if (resolveSectionKey(locale, section) !== "articles") notFound();
  const articleId = resolveArticleId(locale, slug);
  if (!articleId) notFound();

  const article = ARTICLES[articleId][locale];
  const { meta, common } = TRANSLATIONS[locale];
  const url = absoluteUrl(getArticlePath(locale, articleId));
  const org = { "@type": "Organization", name: meta.siteName, url: absoluteUrl(`/${locale}/`) };

  return (
    <SiteShell
      locale={locale}
      activeNav="articles"
      bodyClass="page-post"
      topSlot={<ArticleProgressBar />}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: article.title,
          description: article.description,
          inLanguage: locale,
          datePublished: article.datePublished,
          dateModified: article.datePublished,
          mainEntityOfPage: url,
          url,
          image: absoluteUrl(OG_IMAGE),
          keywords: article.tags.map((t) => t.replace(/^#/, "")).join(", "),
          author: org,
          publisher: { ...org, logo: { "@type": "ImageObject", url: absoluteUrl("/icon-512.png") } },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: common.nav.home, path: `/${locale}/` },
          { name: UI[locale].nav.articles, path: getSectionPath(locale, "articles") },
          { name: article.title, path: getArticlePath(locale, articleId) },
        ])}
      />
      <ArticleView locale={locale} articleId={articleId} />
    </SiteShell>
  );
}
