/**
 * Google Analytics 4 yardımcıları.
 *
 * - gtag.js yalnızca ziyaretçi çerez bildiriminde "Kabul et" dediğinde yüklenir.
 * - Onay yoksa trackEvent hiçbir şey yapmaz; Google'a istek gitmez.
 * - Tercih tarayıcının yerel deposunda (mns_v1_consent) saklanır.
 */
import { SITE_ANALYTICS } from "@/data/site";

export type ConsentValue = "granted" | "denied";

const CONSENT_KEY = "mns_v1_consent";
/** Çerez bildirimi metni ya da kapsamı değişirse artırın; ziyaretçiye yeniden sorulur. */
const CONSENT_VERSION = 1;
export const OPEN_CONSENT_EVENT = "mns:open-consent";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export function readConsent(): ConsentValue | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as { v?: number; value?: string };
    if (data.v !== CONSENT_VERSION) return null;
    return data.value === "granted" || data.value === "denied" ? data.value : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: ConsentValue) {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ v: CONSENT_VERSION, value, at: new Date().toISOString() })
    );
  } catch {
    // depolama kapalıysa tercih yalnızca bu sayfa için geçerli olur
  }
}

let loaded = false;
const isGtmId = (id: string) => id.startsWith("GTM-");

/** GTM veya gtag.js'i yükler. Yalnızca onay verildikten sonra çağrılır. */
export function loadAnalytics() {
  const id = SITE_ANALYTICS.gaId;
  if (!id || loaded || typeof window === "undefined") return;
  loaded = true;
  window[`ga-disable-${id}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag, arguments nesnesinin kendisini bekler
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  const script = document.createElement("script");
  script.async = true;

  if (isGtmId(id)) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  } else {
    window.gtag("js", new Date());
    window.gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  }

  document.head.appendChild(script);
}

/** Onay geri alındığında ölçümü durdurur ve Google Analytics çerezlerini siler. */
export function disableAnalytics() {
  const id = SITE_ANALYTICS.gaId;
  if (!id || typeof window === "undefined") return;
  window[`ga-disable-${id}`] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });

  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = new Set<string>(["", host, `.${host}`]);
  for (let i = 1; i < parts.length - 1; i++) {
    const d = parts.slice(i).join(".");
    domains.add(d);
    domains.add(`.${d}`);
  }
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_") && name !== "_gid") return;
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}

/** Ölçüm açıksa bir GA4/GTM olayı gönderir; değilse sessizce hiçbir şey yapmaz. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  const id = SITE_ANALYTICS.gaId;
  if (!id || !loaded || typeof window === "undefined") return;
  if (window[`ga-disable-${id}`]) return;
  if (isGtmId(id)) {
    window.dataLayer?.push({ event: name, ...params });
    return;
  }
  window.gtag?.("event", name, params);
}

/** Alt bilgideki "Çerez tercihleri" bağlantısı bildirimi yeniden açar. */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
