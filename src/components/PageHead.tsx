import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { getHomePath } from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";

/** İç sayfaların ortak başlık alanı: içerik yolu (breadcrumb), H1 ve giriş paragrafı. */
export function PageHead({
  locale,
  crumbs,
  titleLead,
  titleStrong,
  lead,
  children,
}: {
  locale: Locale;
  crumbs: Array<{ label: string; href?: string }>;
  titleLead: string;
  titleStrong?: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  const { common } = TRANSLATIONS[locale];
  return (
    <header className="page-head">
      <nav className="prd-crumbs mono" aria-label="Breadcrumb">
        <Link href={getHomePath(locale)}>{common.nav.home}</Link>
        {crumbs.map((c) => (
          <span key={c.label} className="prd-crumbs__item">
            <span aria-hidden="true">/</span>
            {c.href ? (
              <Link href={c.href}>{c.label}</Link>
            ) : (
              <span className="prd-crumbs__cur" aria-current="page">
                {c.label}
              </span>
            )}
          </span>
        ))}
      </nav>
      <h1 className="page-head__title">
        {titleLead}
        {titleStrong && <strong>{titleStrong}</strong>}
      </h1>
      {lead && <p className="page-head__lead">{lead}</p>}
      {children}
    </header>
  );
}
