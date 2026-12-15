"use client";

import { openConsentSettings } from "@/lib/analytics";

/** Alt bilgideki "Çerez tercihleri" bağlantısı. Yalnızca Google Analytics etkinse gösterilir. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="mns-footer__cookie" onClick={openConsentSettings}>
      {label}
    </button>
  );
}
