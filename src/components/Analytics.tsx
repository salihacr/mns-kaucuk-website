"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isLocale, type Locale } from "@/i18n/config";
import { getSectionPath } from "@/i18n/routes";
import { ANALYTICS_ENABLED } from "@/data/site";
import { UI } from "@/data/ui";
import {
  OPEN_CONSENT_EVENT,
  disableAnalytics,
  loadAnalytics,
  readConsent,
  trackEvent,
  writeConsent,
  type ConsentValue,
} from "@/lib/analytics";

/** Tel, e-posta ve WhatsApp bağlantılarına tıklamaları GA4 olayı olarak kaydeder. */
function contactMethod(href: string): string | null {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp";
  return null;
}

/**
 * Google Analytics + çerez bildirimi. Kök layout'ta bir kez yer alır.
 * NEXT_PUBLIC_GA_ID tanımlı değilse hiçbir şey üretmez.
 */
export function Analytics() {
  const pathname = usePathname() || "/";
  const seg = pathname.split("/")[1] ?? "";
  const locale: Locale = isLocale(seg) ? seg : "tr";
  const [consent, setConsent] = useState<ConsentValue | null>(null);
  const [open, setOpen] = useState(false);
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!ANALYTICS_ENABLED) return;
    const saved = readConsent();
    setConsent(saved);
    if (saved === "granted") loadAnalytics();
    else if (saved === null) setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const method = contactMethod(a.getAttribute("href") ?? "");
      if (method) trackEvent("contact_click", { method });
    };
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!ANALYTICS_ENABLED) return;
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (consent === "granted") {
        trackEvent("page_view", { page_path: pathname });
      }
    }
  }, [pathname, consent]);

  if (!ANALYTICS_ENABLED || !open) return null;

  const copy = UI[locale].cookies;
  const choose = (value: ConsentValue) => {
    writeConsent(value);
    setConsent(value);
    setOpen(false);
    if (value === "granted") loadAnalytics();
    else disableAnalytics();
  };

  return (
    <section className="cookie-bar" role="region" aria-labelledby="cookie-bar-title">
      <h2 id="cookie-bar-title" className="cookie-bar__title">
        {copy.title}
      </h2>
      <p className="cookie-bar__text">
        {copy.textBefore}
        <button
          type="button"
          className="cookie-bar__reject-inline"
          onClick={() => choose("denied")}
        >
          {copy.reject}
        </button>
        {copy.textMid}
        <Link href={getSectionPath(locale, "privacy")}>{copy.policy}</Link>
        {copy.textAfter}
      </p>
      {consent && (
        <p className="cookie-bar__state">
          {consent === "granted" ? copy.stateGranted : copy.stateDenied}
        </p>
      )}
      <div className="cookie-bar__actions">
        <button
          type="button"
          className="cookie-bar__btn cookie-bar__btn--accept"
          onClick={() => choose("granted")}
        >
          {copy.accept}
        </button>
      </div>
    </section>
  );
}
