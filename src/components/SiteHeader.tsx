"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";
import {
  getHomePath,
  getSectionPath,
  switchLocalePath,
  type SectionKey,
} from "@/i18n/routes";
import { SITE_CONTACT } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { UI } from "@/data/ui";
import { BrandLogo } from "./BrandLogo";
import {
  ChevronDownIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

interface SiteHeaderProps {
  locale: Locale;
  activeNav?: "home" | SectionKey;
  isHome?: boolean;
  isContact?: boolean;
}

export function SiteHeader({
  locale,
  activeNav,
  isHome = false,
  isContact = false,
}: SiteHeaderProps) {
  const dict = TRANSLATIONS[locale];
  const pathname = usePathname() || getHomePath(locale);
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const langDdRef = useRef<HTMLDivElement>(null);
  const langBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let raf = 0;

    const paintHeader = () => {
      raf = 0;
      const p = Math.max(0, Math.min(1, window.scrollY / 140));
      header.style.setProperty("--nav-p", p.toFixed(4));
      header.classList.toggle("is-scrolled", p > 0.45);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paintHeader);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    paintHeader();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    const onDocClick = (e: MouseEvent) => {
      if (langDdRef.current && !langDdRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (langOpen) {
          setLangOpen(false);
          langBtnRef.current?.focus();
        }
        if (menuOpen) {
          setMenuOpen(false);
          menuBtnRef.current?.focus();
        }
      }
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen, menuOpen]);

  const handleSelectLocale = (target: Locale) => {
    try {
      localStorage.setItem("mns_v1_lang", target);
    } catch {
      // ignore storage restrictions
    }
    setLangOpen(false);
    setMenuOpen(false);
    if (target === locale) return;
    const dest = switchLocalePath(pathname, target);
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.push(`${dest}${hash}`);
  };

  const homeHref = getHomePath(locale);
  const aboutHref = getSectionPath(locale, "about");
  const productsHref = getSectionPath(locale, "products");
  const contactHref = getSectionPath(locale, "contact");
  const articlesHref = getSectionPath(locale, "articles");
  const ctaHref = isContact ? "#teklif-formu" : contactHref;

  return (
    <header className="site-header" ref={headerRef}>
      <div className="top-ribbon">
        <div className="wrap top-ribbon__inner mono">
          <span className="top-ribbon__loc">{dict.common.location}</span>
          <div className="top-ribbon__links">
            <a href={SITE_CONTACT.mobileHref}>
              <PhoneIcon />
              {SITE_CONTACT.mobileDisplay}
            </a>
            <a href={SITE_CONTACT.emailHref}>
              <MailIcon />
              {SITE_CONTACT.email}
            </a>
            <div className="social-links social-links--ribbon">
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
        </div>
      </div>
      <div className="wrap">
        <div className={`nav-bar${menuOpen ? " open" : ""}`} id="navBar">
          <BrandLogo href={isHome ? "#ust" : homeHref} />
          <button
            type="button"
            className="menu-toggle"
            id="menuBtn"
            ref={menuBtnRef}
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            aria-label={dict.common.menuToggleAriaLabel}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="burger-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
          <nav aria-label={dict.common.navAriaLabel}>
            <ul className="nav-links" id="navLinks">
              <li>
                <Link
                  href={homeHref}
                  aria-current={activeNav === "home" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {dict.common.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={aboutHref}
                  aria-current={activeNav === "about" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {dict.common.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={productsHref}
                  aria-current={activeNav === "products" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {dict.common.nav.products}
                </Link>
              </li>
              <li>
                <Link
                  href={articlesHref}
                  aria-current={activeNav === "articles" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {UI[locale].nav.articles}
                </Link>
              </li>
              <li>
                <Link
                  href={contactHref}
                  aria-current={activeNav === "contact" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {dict.common.nav.contact}
                </Link>
              </li>
            </ul>
            <div className="social-links social-links--menu">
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
          </nav>
          <div className="nav-right">
            <div
              className={`lang-dd${langOpen ? " is-open" : ""}`}
              id="langDd"
              ref={langDdRef}
            >
              <button
                type="button"
                className="lang-trigger"
                id="langBtn"
                ref={langBtnRef}
                aria-haspopup="menu"
                aria-expanded={langOpen}
                aria-label={dict.common.langButtonAriaLabel}
                onClick={(e) => {
                  e.stopPropagation();
                  setLangOpen((o) => !o);
                }}
              >
                <GlobeIcon />
                <span className="mono lang-code" id="langCode">
                  {LOCALE_META[locale].code}
                </span>
                <ChevronDownIcon />
              </button>
              <div
                className="lang-menu"
                id="langMenu"
                role="menu"
                aria-label={dict.common.langMenuAriaLabel}
              >
                {LOCALES.map((code) => {
                  const active = code === locale;
                  return (
                    <button
                      key={code}
                      type="button"
                      className={`lang-opt${active ? " is-active" : ""}`}
                      role="menuitemradio"
                      aria-checked={active}
                      onClick={() => handleSelectLocale(code)}
                    >
                      <span className="lang-opt__name">
                        {LOCALE_META[code].name}
                      </span>
                      <span className="mono lang-opt__code">
                        {LOCALE_META[code].code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            {isContact ? (
              <a
                href={ctaHref}
                className="btn-gold"
                id="navCta"
                onClick={() => setMenuOpen(false)}
              >
                {dict.common.navCta}
              </a>
            ) : (
              <Link
                href={ctaHref}
                className="btn-gold"
                id="navCta"
                onClick={() => setMenuOpen(false)}
              >
                {dict.common.navCta}
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
