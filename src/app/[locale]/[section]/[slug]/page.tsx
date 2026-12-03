import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@/i18n/config";
import {
  ARTICLE_IDS,
  ARTICLE_SLUGS,
  SECTION_SLUGS,
  getArticleAlternates,
  resolveArticleId,
  resolveSectionKey,
} from "@/i18n/routes";
import { ARTICLES } from "@/data/articles";
import { SiteShell } from "@/components/SiteShell";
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
  return {
    title: article.pageTitle,
    description: article.description,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.datePublished,
    },
    alternates: {
      languages: getArticleAlternates(articleId),
    },
  };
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

  return (
    <SiteShell
      locale={locale}
      bodyClass="page-post"
      topSlot={<ArticleProgressBar />}
    >
      <ArticleView locale={locale} articleId={articleId} />
    </SiteShell>
  );
}
