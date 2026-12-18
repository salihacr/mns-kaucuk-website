import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getHomePath } from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";
import { UI } from "@/data/ui";
import { withBasePath } from "@/lib/assetPath";
import { MnsWordmarkSvg } from "./Icons";

export function AboutView({ locale }: { locale: Locale }) {
  const { about, common } = TRANSLATIONS[locale];
  const wm = UI[locale].watermarks;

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
                width={960}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sec--dark ab-manifesto">
        <div className="wrap">
          <div className="ab-manifesto__grid">
            <div className="ab-manifesto__copy">
              <span className="ab-manifesto__eyebrow mono">{wm.engineering}</span>
              <h2 className="ab-manifesto__text">{about.lead}</h2>
            </div>

            <div className="ab-manifesto__art" aria-hidden="true">
              <svg viewBox="0 0 360 190" fill="none">
                <g className="ab-bp-grid">
                  <path d="M0 38H360M0 76H360M0 114H360M0 152H360M45 0V190M90 0V190M135 0V190M180 0V190M225 0V190M270 0V190M315 0V190" />
                </g>
                {/* Sol: dairesel elastomer sızdırmazlık elemanı (ön görünüş) */}
                <g className="ab-bp-part">
                  <circle cx="98" cy="95" r="56" />
                  <circle cx="98" cy="95" r="34" />
                  <circle cx="98" cy="95" r="45" className="ab-bp-axis" />
                </g>
                <g className="ab-bp-axis">
                  <path d="M30 95H166M98 27V163" />
                </g>
                {/* Sağ: kesit görünüşü (A-A) ve tarama çizgileri */}
                <g className="ab-bp-part">
                  <path d="M214 44H306V62H280V128H306V146H214V128H240V62H214Z" />
                  <path
                    d="M240 62H280V128H240Z"
                    className="ab-bp-gold"
                  />
                  <path
                    d="M248 62L240 70M262 62L240 84M276 62L240 98M280 72L240 112M280 86L240 126M280 100L252 128M280 114L266 128"
                    className="ab-bp-hatch"
                  />
                </g>
                {/* Ölçülendirme çizgileri */}
                <g className="ab-bp-dim">
                  <path d="M214 156V166M306 156V166M214 161H306" />
                  <path d="M214 161L220 158.5M214 161L220 163.5M306 161L300 158.5M306 161L300 163.5" />
                  <path d="M318 44H328M318 146H328M323 44V146" />
                  <path d="M323 44L320.5 50M323 44L325.5 50M323 146L320.5 140M323 146L325.5 140" />
                </g>
                <text x="14" y="22" className="ab-bp-tag">
                  A–A · ISO 3302-1 M2
                </text>
                <text x="260" y="177" className="ab-bp-txt">
                  3D CMM · ±0.05 mm
                </text>
                <text
                  x="338"
                  y="98"
                  className="ab-bp-txt"
                  transform="rotate(90 338 98)"
                >
                  Ø112
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sec--paper">
        <div className="wrap">
          <div className="ab-cap-head">
            <h2 className="ab-h2">
              {about.storyH2Lead}
              <span>{about.storyH2Strong}</span>
            </h2>
            <p className="ab-copy ab-cap-head__p">{about.storyText}</p>
          </div>

          <div className="ab-cap-grid">
            {about.pillars.map((pillar) => (
              <article key={pillar.title} className="ab-cap">
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sec--white">
        <div className="wrap">
          <div className="ab-certs-head">
            <div className="ab-stain">
              <span className="ab-stain__ghost" aria-hidden="true">
                {wm.certs}
              </span>
              <h2 className="ab-h2">{about.isoTitle}</h2>
              <p className="ab-copy ab-certs-head__p">{about.isoSub}</p>
            </div>
          </div>

          <ul className="ab-cert-grid">
            {about.isoCards.map((iso) => {
              const [num, year] = iso.code.replace(/^ISO\s+/i, "").split(":");
              return (
                <li key={iso.code} className="ab-cert-card">
                  <div className="ab-cert-top">
                    <span className="ab-cert-emblem" aria-hidden="true">
                      <IsoDomainIcon num={num} />
                    </span>
                    <span className="ab-cert-year mono">{year}</span>
                  </div>
                  <span className="ab-cert-std mono">ISO</span>
                  <strong className="ab-cert-num">{num}</strong>
                  <h3 className="ab-cert-name">{iso.name}</h3>
                  <span className="ab-cert-issuer mono">UAC International</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

function IsoDomainIcon({ num }: { num: string }) {
  switch (num) {
    case "9001":
      return (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12.2l2.3 2.3 4.8-4.8" />
        </svg>
      );
    case "14001":
      return (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 5c-7 0-12 3.5-12 11 0 1.2.2 2.2.5 3" />
          <path d="M7.5 19c6.5 0 11.5-4.5 11.5-14" />
          <path d="M7.5 19L14 12.5" />
        </svg>
      );
    case "45001":
      return (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z" />
          <path d="M9.5 12.2l1.8 1.8 3.4-3.6" />
        </svg>
      );
    case "27001":
      return (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="9.5" r="5.5" />
          <path d="M9.5 14.3L8.5 21l3.5-1.8 3.5 1.8-1-6.7" />
        </svg>
      );
  }
}
