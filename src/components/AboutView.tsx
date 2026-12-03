import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getHomePath } from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";

export function AboutView({ locale }: { locale: Locale }) {
  const { about, common } = TRANSLATIONS[locale];

  return (
    <>
      <header className="pg-hero">
        <div className="pg-hero__grid" aria-hidden="true" />
        <div className="wrap pg-hero__inner">
          <nav className="pg-crumbs mono" aria-label="Breadcrumb">
            <Link href={getHomePath(locale)}>{common.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="pg-crumbs__cur">{about.breadcrumb}</span>
          </nav>
          <h1>
            {about.h1Lead}
            <strong>{about.h1Strong}</strong>
          </h1>
          <p className="pg-lead">{about.lead}</p>
        </div>
      </header>

      <section className="ab-stats" aria-label="Highlights">
        <div className="wrap ab-stats__grid">
          {about.stats.map((s) => (
            <div key={s.value} className="ab-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pg-sec">
        <div className="wrap ab-split">
          <div className="ab-story">
            <h2>
              {about.storyH2Lead}
              <strong>{about.storyH2Strong}</strong>
            </h2>
            {about.storyParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="ab-pillars">
            {about.pillars.map((pillar) => (
              <article key={pillar.kicker} className="ab-pillar">
                <span className="mono">{pillar.kicker}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--dark">
        <div className="wrap">
          <div className="iso-head">
            <h2>{about.isoTitle}</h2>
            <p>{about.isoSub}</p>
          </div>
          <div className="iso-grid">
            {about.isoCards.map((iso) => (
              <div key={iso.code} className="iso-card">
                <strong>{iso.code}</strong>
                <span>{iso.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-sec">
        <div className="wrap fac-grid">
          <article className="fac-card">
            <span className="mono fac-card__k">{about.facilityKicker}</span>
            <h3>{about.facilityTitle}</h3>
            <p>{about.facilityDesc}</p>
            <address>{common.address}</address>
          </article>
        </div>
      </section>
    </>
  );
}
