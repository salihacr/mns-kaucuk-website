"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/i18n/config";
import { getHomePath, getSectionPath } from "@/i18n/routes";
import { BASE_PATH } from "@/lib/assetPath";
import { TRANSLATIONS } from "@/data/translations";
import { SiteShell } from "./SiteShell";

const COPY: Record<
  Locale,
  { kicker: string; title: string; text: string; home: string }
> = {
  tr: {
    kicker: "HATA 404",
    title: "Aradığınız sayfa bulunamadı.",
    text: "Bağlantı eski ya da hatalı olabilir. Ana sayfadan devam edebilir, ürünlerimize göz atabilir veya bize doğrudan yazabilirsiniz.",
    home: "Ana Sayfaya Dön",
  },
  en: {
    kicker: "ERROR 404",
    title: "The page you are looking for could not be found.",
    text: "The link may be outdated or mistyped. Continue from the home page, browse our products, or contact us directly.",
    home: "Back to Home",
  },
  de: {
    kicker: "FEHLER 404",
    title: "Die gesuchte Seite wurde nicht gefunden.",
    text: "Der Link ist möglicherweise veraltet oder fehlerhaft. Fahren Sie auf der Startseite fort, sehen Sie sich unsere Produkte an oder kontaktieren Sie uns direkt.",
    home: "Zur Startseite",
  },
};

/** Ziyaretçinin dilini adresten (ör. /en/...) ya da son seçtiği dilden bulur. */
function detectLocale(): Locale {
  let path = window.location.pathname;
  if (BASE_PATH && path.startsWith(BASE_PATH)) path = path.slice(BASE_PATH.length);
  const first = path.split("/").filter(Boolean)[0];
  if (first && isLocale(first)) return first;
  try {
    const saved = localStorage.getItem("mns_v1_lang");
    if (saved && isLocale(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_LOCALE;
}

export function NotFoundView() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const detected = detectLocale();
    setLocale(detected);
  }, []);

  const copy = COPY[locale];
  const { common } = TRANSLATIONS[locale];

  return (
    <SiteShell locale={locale} bodyClass="page-inner" persistLocale={false}>
      <section className="ab-sec ab-sec--white ab-sec--top nf-sec">
        <div className="wrap nf-wrap">
          <span className="nf-code" aria-hidden="true">
            404
          </span>
          <p className="mono nf-kicker">{copy.kicker}</p>
          <h1 className="nf-title">{copy.title}</h1>
          <p className="ab-copy nf-text">{copy.text}</p>
          <div className="nf-actions">
            <Link className="btn-gold" href={getHomePath(locale)}>
              {copy.home}
            </Link>
            <Link className="nf-link" href={getSectionPath(locale, "products")}>
              {common.nav.products} →
            </Link>
            <Link className="nf-link" href={getSectionPath(locale, "contact")}>
              {common.nav.contact} →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
