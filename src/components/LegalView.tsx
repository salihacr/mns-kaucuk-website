import { LOCALE_META, type Locale } from "@/i18n/config";
import { LEGAL_UPDATED, getImprintPage, getPrivacyPage } from "@/data/legal";
import { UI } from "@/data/ui";
import { PageHead } from "./PageHead";

export function LegalView({
  locale,
  page,
}: {
  locale: Locale;
  page: "privacy" | "imprint";
}) {
  const imprint = page === "imprint" ? getImprintPage(locale) : null;
  const data = imprint ?? getPrivacyPage(locale);
  const rows = imprint?.rows ?? null;
  const updated = new Intl.DateTimeFormat(LOCALE_META[locale].intlLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${LEGAL_UPDATED}T00:00:00`));

  return (
    <section className="ab-sec ab-sec--white ab-sec--top">
      <div className="wrap legal">
        <PageHead locale={locale} crumbs={[{ label: data.title }]} titleLead={data.title} lead={data.lead} />

        {rows && (
          <dl className="legal__rows">
            {rows.map((r) => (
              <div key={r.k} className="legal__row">
                <dt className="mono">{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
        )}

        {data.blocks.map((b) => (
          <section key={b.h} className="legal__block">
            <h2>{b.h}</h2>
            {b.p?.map((p, i) => <p key={i}>{p}</p>)}
            {b.ul && (
              <ul>
                {b.ul.map((li, i) => (
                  <li key={i}>{li}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <p className="legal__updated mono">
          {UI[locale].legalUpdated}: <time dateTime={LEGAL_UPDATED}>{updated}</time>
        </p>
      </div>
    </section>
  );
}
