"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { SITE_CONTACT } from "@/data/site";
import { UI } from "@/data/ui";

export function WhatsAppFloat({ locale }: { locale: Locale }) {
  const copy = UI[locale].whatsapp;
  const digits = SITE_CONTACT.mobileHref.replace(/\D/g, "");
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(copy.prefill)}`;
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) {
      setPastHero(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting);
      },
      { threshold: 0.85 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float${pastHero ? " is-visible" : ""}`}
      aria-label={copy.aria}
      title="WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M16.01 4C9.38 4 4 9.38 4 16.01c0 2.12.55 4.19 1.6 6.02L4 28l6.14-1.61a11.96 11.96 0 0 0 5.87 1.54h.01c6.62 0 12-5.38 12-12.01C28.02 9.38 22.63 4 16.01 4Zm0 21.89h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.64.96.97-3.55-.24-.37a9.84 9.84 0 0 1-1.52-5.33c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.96 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
