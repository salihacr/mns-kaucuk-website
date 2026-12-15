import Link from "next/link";
import { LOCALE_META, type Locale } from "@/i18n/config";
import { ARTICLE_IDS, getArticlePath } from "@/i18n/routes";
import { ARTICLES } from "@/data/articles";
import { TRANSLATIONS } from "@/data/translations";
import { UI } from "@/data/ui";
import { readMinutes } from "@/lib/articles";
import { PageHead } from "./PageHead";

export function ArticlesListView({ locale }: { locale: Locale }) {
  const { home, articleUi } = TRANSLATIONS[locale];
  const page = UI[locale].articlesPage;
  const fmt = new Intl.DateTimeFormat(LOCALE_META[locale].intlLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const ids = [...ARTICLE_IDS].sort((a, b) =>
    ARTICLES[b][locale].datePublished.localeCompare(ARTICLES[a][locale].datePublished)
  );

  return (
    <section className="ab-sec ab-sec--white ab-sec--top">
      <div className="wrap">
        <PageHead
          locale={locale}
          crumbs={[{ label: UI[locale].nav.articles }]}
          titleLead={page.h1Lead}
          titleStrong={page.h1Strong}
          lead={page.lead}
        />
        <div className="blog-grid blog-grid--list">
          {ids.map((id) => {
            const art = ARTICLES[id][locale];
            return (
              <article key={id} className="blog-card">
                <div>
                  <p className="blog-card__meta mono">
                    {art.category} ·{" "}
                    <time dateTime={art.datePublished}>
                      {fmt.format(new Date(`${art.datePublished}T00:00:00`))}
                    </time>{" "}
                    · {readMinutes(locale, id)} {articleUi.minutes}
                  </p>
                  <h2 className="blog-card__title">{art.title}</h2>
                  <p>{art.lead}</p>
                </div>
                <Link href={getArticlePath(locale, id)} data-read="">
                  {home.blogRead}
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
