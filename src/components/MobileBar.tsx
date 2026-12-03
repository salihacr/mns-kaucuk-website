"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getSectionPath } from "@/i18n/routes";
import { SITE_CONTACT } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { ArrowRightIcon, MailIcon, PhoneIcon } from "./Icons";

export function MobileBar({
  locale,
  isContact = false,
}: {
  locale: Locale;
  isContact?: boolean;
}) {
  const { common } = TRANSLATIONS[locale];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(
      ".hero, .post-hero, .ct-hero, .pg-hero"
    );
    const contact = document.getElementById("iletisim");
    if (!hero || typeof IntersectionObserver === "undefined") return;

    let heroVisible = true;
    let contactVisible = false;

    const update = () => {
      const on =
        !heroVisible &&
        !contactVisible &&
        !document.body.classList.contains("nav-open");
      setVisible(on);
      document.body.classList.toggle("mbar-on", on);
    };

    const heroObs = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 }
    );
    heroObs.observe(hero);

    let contactObs: IntersectionObserver | null = null;
    if (contact) {
      contactObs = new IntersectionObserver(
        ([entry]) => {
          contactVisible = entry.isIntersecting;
          update();
        },
        { threshold: 0.2 }
      );
      contactObs.observe(contact);
    }

    const bodyObs = new MutationObserver(update);
    bodyObs.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      heroObs.disconnect();
      contactObs?.disconnect();
      bodyObs.disconnect();
      document.body.classList.remove("mbar-on");
    };
  }, []);

  const quoteHref = isContact
    ? "#teklif-formu"
    : getSectionPath(locale, "contact");

  return (
    <nav
      className={`m-bar${visible ? " is-visible" : ""}`}
      aria-label={common.quickContactAriaLabel}
    >
      <a href={SITE_CONTACT.mobileHref} className="m-bar__item">
        <PhoneIcon />
        <span>{common.barCall}</span>
      </a>
      <a href={SITE_CONTACT.emailHref} className="m-bar__item">
        <MailIcon />
        <span>{common.barMail}</span>
      </a>
      {isContact ? (
        <a href={quoteHref} className="m-bar__cta">
          <span>{common.barQuote}</span>
          <ArrowRightIcon />
        </a>
      ) : (
        <Link href={quoteHref} className="m-bar__cta">
          <span>{common.barQuote}</span>
          <ArrowRightIcon />
        </Link>
      )}
    </nav>
  );
}
