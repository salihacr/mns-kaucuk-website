import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getSectionPath } from "@/i18n/routes";
import { SITE_CONTACT } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { MailIcon, PhoneIcon } from "./Icons";

export function CtaBand({ locale }: { locale: Locale }) {
  const { cta } = TRANSLATIONS[locale];
  const contactHref = getSectionPath(locale, "contact");

  return (
    <section id="iletisim" className="cta-band" aria-labelledby="cta-h2">
      <div className="wrap">
        <div className="cta-flex">
          <div className="cta-main">
            <span className="mono cta-eyebrow">{cta.eyebrow}</span>
            <h2 id="cta-h2">{cta.title}</h2>
            <p>{cta.description}</p>
            <Link href={contactHref} className="btn-gold-lg">
              {cta.button}
            </Link>
          </div>
          <div className="cta-contact">
            <a className="cta-line" href={SITE_CONTACT.mobileHref}>
              <span className="cta-line__ic">
                <PhoneIcon />
              </span>
              <span className="cta-line__k">{cta.mobileLabel}</span>
              <span className="cta-line__v">{SITE_CONTACT.mobileDisplay}</span>
            </a>
            <a className="cta-line" href={SITE_CONTACT.landlineHref}>
              <span className="cta-line__ic">
                <PhoneIcon />
              </span>
              <span className="cta-line__k">{cta.landlineLabel}</span>
              <span className="cta-line__v">{SITE_CONTACT.landlineDisplay}</span>
            </a>
            <a className="cta-line" href={SITE_CONTACT.emailHref}>
              <span className="cta-line__ic">
                <MailIcon />
              </span>
              <span className="cta-line__k">{cta.emailLabel}</span>
              <span className="cta-line__v">{SITE_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
