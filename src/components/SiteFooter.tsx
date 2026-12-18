import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getHomePath, getSectionPath } from "@/i18n/routes";
import { ANALYTICS_ENABLED, IMPRINT_ENABLED, SITE_CONTACT } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { UI } from "@/data/ui";
import { BrandLogo } from "./BrandLogo";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { InstagramIcon, LinkedInIcon } from "./Icons";

export function SiteFooter({
  locale,
  isHome = false,
}: {
  locale: Locale;
  isHome?: boolean;
}) {
  const dict = TRANSLATIONS[locale];
  const homeHref = getHomePath(locale);
  const ui = UI[locale];

  return (
    <footer className="mns-footer">
      <div className="mns-footer__inner">
        <div className="mns-footer__grid">
          <div>
            <BrandLogo
              href={isHome ? "#ust" : homeHref}
              className="mns-footer__brand-link brand"
            />
            <p className="mns-footer__intro">{dict.footer.intro}</p>
            <div className="social-links social-links--footer">
              <a
                href={SITE_CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={SITE_CONTACT.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
          <nav aria-label={dict.common.footerNavAriaLabel}>
            <h3>{dict.footer.quickLinks}</h3>
            <div className="mns-footer__links">
              <Link href={homeHref}>{dict.common.nav.home}</Link>
              <Link href={getSectionPath(locale, "about")}>
                {dict.common.nav.about}
              </Link>
              <Link href={getSectionPath(locale, "products")}>
                {dict.common.nav.products}
              </Link>
              <Link href={getSectionPath(locale, "articles")}>
                {ui.nav.articles}
              </Link>
              <Link href={getSectionPath(locale, "contact")}>
                {dict.common.nav.contact}
              </Link>
            </div>
          </nav>
          <div>
            <h3>{dict.footer.contact}</h3>
            <div className="mns-footer__contact">
              <address>{dict.common.address}</address>
              <a href={SITE_CONTACT.mobileHref}>{SITE_CONTACT.mobileDisplay}</a>
              <a href={SITE_CONTACT.landlineHref}>{SITE_CONTACT.landlineDisplay}</a>
              <a href={SITE_CONTACT.emailHref}>{SITE_CONTACT.email}</a>
            </div>
          </div>
        </div>
        <div className="mns-footer__bottom">
          <span>{dict.footer.copyright}</span>
          <nav className="mns-footer__legal" aria-label={ui.footerLegal}>
            <Link href={getSectionPath(locale, "privacy")}>{ui.nav.privacy}</Link>
            {IMPRINT_ENABLED && (
              <Link href={getSectionPath(locale, "imprint")}>{ui.nav.imprint}</Link>
            )}
            {ANALYTICS_ENABLED && <CookieSettingsButton label={ui.cookies.settings} />}
          </nav>
        </div>
      </div>
    </footer>
  );
}
