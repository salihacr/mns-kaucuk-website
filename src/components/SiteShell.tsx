"use client";

import { useEffect, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { SectionKey } from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";
import { SiteHeader } from "./SiteHeader";
import { CtaBand } from "./CtaBand";
import { SiteFooter } from "./SiteFooter";
import { WhatsAppFloat } from "./WhatsAppFloat";

interface SiteShellProps {
  locale: Locale;
  activeNav?: "home" | SectionKey;
  bodyClass?: string;
  showCta?: boolean;
  isHome?: boolean;
  isContact?: boolean;
  topSlot?: ReactNode;
  /** false: dil tercihini kaydetme (404 gibi dili tahmin edilen sayfalar) */
  persistLocale?: boolean;
  children: ReactNode;
}

export function SiteShell({
  locale,
  activeNav,
  bodyClass,
  showCta = true,
  isHome = false,
  isContact = false,
  topSlot,
  persistLocale = true,
  children,
}: SiteShellProps) {
  const { common } = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    if (!persistLocale) return;
    try {
      localStorage.setItem("mns_v1_lang", locale);
    } catch {
      // ignore storage errors
    }
  }, [locale, persistLocale]);

  useEffect(() => {
    const classes = ["page-inner", "page-contact", "page-post"];
    classes.forEach((c) => document.body.classList.remove(c));
    if (bodyClass) document.body.classList.add(bodyClass);
    return () => {
      if (bodyClass) document.body.classList.remove(bodyClass);
    };
  }, [bodyClass]);

  useEffect(() => {
    const root = document.documentElement;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") root.classList.add("kb-nav");
    };
    const onPointerDown = () => root.classList.remove("kb-nav");
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector<HTMLElement>(".mns-footer");
    const header = document.querySelector<HTMLElement>(".site-header");
    const cta = document.querySelector<HTMLElement>(
      ".cta-band, .cta-bar, .cta-navy, .prefooter"
    );
    if (!footer || !cta) return;

    const update = () => {
      document.documentElement.style.setProperty(
        "--mns-footer-height",
        `${footer.offsetHeight}px`
      );
      const ribbon = header?.querySelector<HTMLElement>(".top-ribbon");
      const ribbonH =
        ribbon && !header?.classList.contains("is-scrolled")
          ? ribbon.offsetHeight
          : 0;
      document.documentElement.style.setProperty(
        "--mns-header-height",
        `${header ? header.offsetHeight - ribbonH : 82}px`
      );
    };

    window.addEventListener("resize", update);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(update);
      observer.observe(footer);
      if (header) observer.observe(header);
    }
    update();
    return () => {
      window.removeEventListener("resize", update);
      observer?.disconnect();
    };
  }, [showCta]);

  useEffect(() => {
    const LS = 0.02;
    const fit = () => {
      document.querySelectorAll<HTMLElement>(".brand-text").forEach((box) => {
        const title = box.querySelector<HTMLElement>(".brand-title");
        const sub = box.querySelector<HTMLElement>(".brand-sub");
        if (!title || !sub) return;
        sub.style.fontSize = "";
        sub.style.marginRight = "";
        const titleW = title.getBoundingClientRect().width;
        const fs = parseFloat(getComputedStyle(sub).fontSize);
        const subW = sub.getBoundingClientRect().width - LS * fs;
        if (!titleW || !subW || !fs) return;
        const nfs = (fs * titleW) / subW;
        sub.style.fontSize = `${nfs}px`;
        sub.style.marginRight = `${-LS * nfs}px`;
      });
    };

    fit();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fit);
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(fit, 100);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#icerik">
        {common.skipToContent}
      </a>
      {topSlot}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="mnsWordGold"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="281"
            y2="142"
          >
            <stop offset="0" stopColor="#C9A24E" />
            <stop offset="0.15" stopColor="#E6C979" />
            <stop offset="1" stopColor="#B48B37" />
          </linearGradient>
        </defs>
      </svg>
      <SiteHeader
        locale={locale}
        activeNav={activeNav}
        isHome={isHome}
        isContact={isContact}
      />

      <main id="icerik">
        {children}
        {showCta ? (
          <div className="closing-screen">
            <CtaBand locale={locale} />
            <SiteFooter locale={locale} isHome={isHome} />
          </div>
        ) : (
          <SiteFooter locale={locale} isHome={isHome} />
        )}
      </main>

      <WhatsAppFloat locale={locale} />
    </>
  );
}
