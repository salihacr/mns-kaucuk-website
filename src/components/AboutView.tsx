import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getHomePath } from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";
import { withBasePath } from "@/lib/assetPath";
import { MnsWordmarkSvg } from "./Icons";

const WATERMARKS: Record<
  Locale,
  { brand: string; engineering: string; certs: string }
> = {
  tr: {
    brand: "MNS KAUÇUK",
    engineering: "MÜHENDİSLİK",
    certs: "SERTİFİKALAR",
  },
  en: {
    brand: "MNS RUBBER",
    engineering: "ENGINEERING",
    certs: "CERTIFICATIONS",
  },
  de: {
    brand: "MNS KAUTSCHUK",
    engineering: "TECHNIK",
    certs: "ZERTIFIKATE",
  },
};

export function AboutView({ locale }: { locale: Locale }) {
  const { about, common } = TRANSLATIONS[locale];
  const wm = WATERMARKS[locale];

  return (
    <div className="ab-page">
      <section className="ab-sec ab-sec--white ab-sec--top">
        <div className="wrap">
          <nav className="prd-crumbs mono" aria-label="Breadcrumb">
            <Link href={getHomePath(locale)}>{common.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="prd-crumbs__cur">{about.breadcrumb}</span>
          </nav>

          <div className="ab-intro">
            <div className="ab-intro__copy">
              <div className="ab-stain ab-stain--brand">
                <span
                  className="ab-stain__ghost ab-stain__ghost--svg"
                  aria-hidden="true"
                >
                  <MnsWordmarkSvg />
                </span>
                <h1 className="ab-intro__title">{about.founder.title}</h1>
              </div>

              {about.founder.paragraphs.map((p, idx) => (
                <p key={idx} className="ab-copy">
                  {p}
                </p>
              ))}

              <div className="ab-sign">
                <span className="ab-sign__rule" aria-hidden="true" />
                <div>
                  <strong>{about.founder.name}</strong>
                  <span>{about.founder.role}</span>
                </div>
              </div>
            </div>

            <div className="ab-intro__media">
              <img
                src={withBasePath("/assets/about/munise-aktag.webp")}
                alt={about.founder.photoAlt}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sec--paper ab-statement">
        <div className="wrap">
          <div className="ab-stain">
            <span className="ab-stain__ghost" aria-hidden="true">
              {wm.engineering}
            </span>
            <h2 className="ab-statement__text">{about.lead}</h2>
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sec--white">
        <div className="wrap">
          <div className="ab-cap-head">
            <h2 className="ab-h2">
              {about.storyH2Lead}
              <span>{about.storyH2Strong}</span>
            </h2>
            <p className="ab-copy ab-cap-head__p">{about.storyParagraphs[1]}</p>
          </div>

          <div className="ab-cap-grid">
            {about.pillars.map((pillar, i) => (
              <article key={pillar.kicker} className="ab-cap">
                <span className="ab-cap__num mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sec--paper">
        <div className="wrap">
          <div className="ab-stain ab-certs-head">
            <span className="ab-stain__ghost" aria-hidden="true">
              {wm.certs}
            </span>
            <h2 className="ab-h2">{about.isoTitle}</h2>
            <p className="ab-copy ab-certs-head__p">{about.isoSub}</p>
          </div>

          <ul className="ab-cert-ledger">
            {about.isoCards.map((iso) => (
              <li key={iso.code} className="ab-cert-row">
                <strong className="mono">{iso.code}</strong>
                <span>{iso.name}</span>
                <em className="mono">UAC International</em>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
