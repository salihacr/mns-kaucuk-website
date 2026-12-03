import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import {
  ARTICLE_IDS,
  getArticlePath,
  getHomeAlternates,
} from "@/i18n/routes";
import { ARTICLES } from "@/data/articles";
import { TRANSLATIONS } from "@/data/translations";
import { SiteShell } from "@/components/SiteShell";
import { HeroHoneycomb } from "@/components/HeroHoneycomb";
import { ProductPortfolio } from "@/components/ProductPortfolio";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SectorsSection } from "@/components/SectorsSection";
import { ReferencesMarquee } from "@/components/ReferencesMarquee";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = TRANSLATIONS[locale];
  return {
    title: meta.homeTitle,
    description: meta.homeDescription,
    alternates: {
      languages: getHomeAlternates(),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { home } = TRANSLATIONS[locale];

  return (
    <SiteShell locale={locale} activeNav="home" isHome>
      <HeroHoneycomb locale={locale} />
      <ProductPortfolio locale={locale} />
      <ProcessSteps locale={locale} />
      <SectorsSection locale={locale} />
      <ReferencesMarquee locale={locale} />

      <section id="makaleler" className="sec" aria-labelledby="blog-h2">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="blog-h2" className="sec-h2">
              {home.blogH2Lead}
              <strong>{home.blogH2Strong}</strong>
            </h2>
            <p className="sec-p">{home.blogSub}</p>
          </div>
          <div className="blog-grid">
            {ARTICLE_IDS.map((articleId) => {
              const art = ARTICLES[articleId][locale];
              return (
                <article key={articleId} className="blog-card">
                  <div>
                    <h3>{art.title}</h3>
                    <p>{art.lead}</p>
                  </div>
                  <Link href={getArticlePath(locale, articleId)} data-read="">
                    {home.blogRead}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
