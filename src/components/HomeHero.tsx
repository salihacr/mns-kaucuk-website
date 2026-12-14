"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getSectionPath } from "@/i18n/routes";
import { HERO_OPENING_IMAGE } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { withBasePath } from "@/lib/assetPath";
import { HeroHoneycomb } from "./HeroHoneycomb";
import styles from "./HomeHero.module.css";

function HeroActions({ locale }: { locale: Locale }) {
  const { home } = TRANSLATIONS[locale];
  return (
    <div className={styles.actions}>
      <Link className="btn-gold" href={getSectionPath(locale, "contact")}>
        {home.heroQuote}
      </Link>
      <Link className={`hero-action-text ${styles.products}`} href={getSectionPath(locale, "products")}>
        {home.sealingProducts}
      </Link>
    </div>
  );
}

function SealingHero({
  locale,
  useHero1Title = false,
}: {
  locale: Locale;
  useHero1Title?: boolean;
}) {
  const { home } = TRANSLATIONS[locale];
  return (
    <>
      <img
        className={styles.photo}
        src={withBasePath(HERO_OPENING_IMAGE.src)}
        srcSet={`${withBasePath(HERO_OPENING_IMAGE.src960)} 960w, ${withBasePath(HERO_OPENING_IMAGE.src)} 1920w`}
        sizes="100vw"
        width={1920}
        height={1080}
        fetchPriority="high"
        alt=""
      />
      <div className={`wrap ${styles.copy}`}>
        {!useHero1Title && <p className={styles.eyebrow}>{home.sealingEyebrow}</p>}
        <h1 id="hero-h1">
          {useHero1Title ? (
            <>
              {home.heroH1Top} <strong>{home.heroH1Sub}</strong>
            </>
          ) : (
            <>
              {home.sealingTitle[0]} <strong>{home.sealingTitle[1]}</strong>
            </>
          )}
        </h1>
        <p className={styles.lead}>{useHero1Title ? home.heroLead : home.sealingLead}</p>
        <HeroActions locale={locale} />
      </div>
    </>
  );
}

export function HomeHero({ locale }: { locale: Locale }) {
  const [version, setVersion] = useState<1 | 2>(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const showSealing = isMobile || version === 2;

  return (
    <section
      id="ust"
      className={showSealing ? `hero ${styles.sealing}` : `hero ${styles.honeycomb}`}
      data-hero=""
      aria-labelledby="hero-h1"
    >
      {showSealing ? (
        <SealingHero locale={locale} useHero1Title={isMobile} />
      ) : (
        <HeroHoneycomb
          locale={locale}
          lead={<p className={styles.lead}>{TRANSLATIONS[locale].home.heroLead}</p>}
          actions={<HeroActions locale={locale} />}
        />
      )}
      {!isMobile && (
        <div className={styles.switcher} role="group" aria-label={TRANSLATIONS[locale].home.heroVersionLabel}>
          {([1, 2] as const).map((option) => (
            <button key={option} type="button" aria-pressed={version === option} onClick={() => setVersion(option)}>
              Hero {option}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
