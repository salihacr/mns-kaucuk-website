"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { getHomePath, getSectionPath } from "@/i18n/routes";
import { TRANSLATIONS, type ProductCategory } from "@/data/translations";
import { withBasePath } from "@/lib/assetPath";

export function ProductsView({ locale }: { locale: Locale }) {
  const { productsPage, common } = TRANSLATIONS[locale];
  const [filter, setFilter] = useState<ProductCategory>("all");
  const contactHref = getSectionPath(locale, "contact");

  return (
    <>
      <header className="pg-hero">
        <div className="pg-hero__grid" aria-hidden="true" />
        <div className="wrap pg-hero__inner">
          <nav className="pg-crumbs mono" aria-label="Breadcrumb">
            <Link href={getHomePath(locale)}>{common.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="pg-crumbs__cur">{productsPage.breadcrumb}</span>
          </nav>
          <h1>
            {productsPage.h1Lead}
            <strong>{productsPage.h1Strong}</strong>
          </h1>
          <p className="pg-lead">{productsPage.lead}</p>
        </div>
      </header>

      <section className="pg-sec">
        <div className="wrap">
          <div
            className="prd-filters"
            role="group"
            aria-label={productsPage.filterAriaLabel}
          >
            {productsPage.filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`prd-filter${filter === f.key ? " is-active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="prd-grid">
            {productsPage.items.map((item) => {
              const hidden = filter !== "all" && item.cat !== filter;
              return (
                <article
                  key={item.title}
                  className="prd-card"
                  data-cat={item.cat}
                  hidden={hidden}
                >
                  <div className="prd-card__media">
                    <img
                      src={withBasePath(item.img)}
                      alt={item.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="prd-card__body">
                    <span className="mono prd-card__mat">{item.mat}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <Link className="prd-card__cta" href={contactHref}>
                      {productsPage.ctaLabel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--tint">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="sec-h2">{productsPage.elastomersTitle}</h2>
          </div>
          <div className="mat-grid">
            {productsPage.elastomers.map((el) => (
              <div key={el.name} className="mat-card">
                <div className="mat-card__top">
                  <strong>{el.name}</strong>
                  <span>{el.temp}</span>
                </div>
                <p>{el.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
