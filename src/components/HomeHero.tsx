import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getSectionPath } from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";
import { HeroHoneycomb } from "./HeroHoneycomb";
import styles from "./HomeHero.module.css";

/**
 * Ana sayfa açılışı: masaüstünde sektör peteği ve değişen arka plan,
 * tablet ve mobilde (≤1080 px) yalnızca açılış fotoğrafı — ayrım CSS ile yapılır.
 */
export function HomeHero({ locale }: { locale: Locale }) {
  const { home } = TRANSLATIONS[locale];
  return (
    <section
      id="ust"
      className={`hero ${styles.honeycomb}`}
      data-hero=""
      aria-labelledby="hero-h1"
    >
      <HeroHoneycomb
        locale={locale}
        lead={<p className={styles.lead}>{home.heroLead}</p>}
        actions={
          <div className={styles.actions}>
            <Link className="btn-gold" href={getSectionPath(locale, "contact")}>
              {home.heroQuote}
            </Link>
            <Link
              className={`hero-action-text ${styles.products}`}
              href={getSectionPath(locale, "products")}
            >
              {home.sealingProducts}
            </Link>
          </div>
        }
      />
    </section>
  );
}
