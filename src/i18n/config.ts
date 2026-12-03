export const LOCALES = ["tr", "en", "de"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "tr";

export const LOCALE_META: Record<
  Locale,
  { name: string; code: string; intlLocale: string }
> = {
  tr: { name: "Türkçe", code: "TR", intlLocale: "tr-TR" },
  en: { name: "English", code: "EN", intlLocale: "en-US" },
  de: { name: "Deutsch", code: "DE", intlLocale: "de-DE" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
