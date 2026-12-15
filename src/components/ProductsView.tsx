"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getSectionPath } from "@/i18n/routes";
import { TRANSLATIONS } from "@/data/translations";
import {
  CUSTOM_PROJECT,
  PRODUCTS,
  PRODUCT_TEXT,
  type ProductFilter,
} from "@/data/products";
import { UI } from "@/data/ui";
import { withBasePath } from "@/lib/assetPath";
import { PageHead } from "./PageHead";
import { ProductBadge } from "./ProductBadge";

export function ProductsView({ locale }: { locale: Locale }) {
  const { productsPage, home, common } = TRANSLATIONS[locale];
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const contactHref = getSectionPath(locale, "contact");
  const ui = UI[locale];
  const items = PRODUCTS.map((p) => ({ ...p, ...PRODUCT_TEXT[locale][p.id] }));

  const visibleItems = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => filter === "all" || item.cat === filter);

  const countFor = (key: ProductFilter) =>
    key === "all"
      ? items.length
      : items.filter((it) => it.cat === key).length;

  const openModal = (idx: number, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setModalIdx(idx);
  };

  const closeModal = () => {
    setModalIdx(null);
    lastTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (modalIdx === null) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setModalIdx((cur) =>
          cur === null
            ? null
            : (cur - 1 + items.length) % items.length
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setModalIdx((cur) =>
          cur === null ? null : (cur + 1) % items.length
        );
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modalIdx, items.length]);

  const activeItem = modalIdx !== null ? items[modalIdx] : null;
  const customProject = CUSTOM_PROJECT[locale];

  return (
    <div className="prd-page">
      <section className="ab-sec ab-sec--white ab-sec--top prd-sec">
        <div className="wrap">
          <PageHead
            locale={locale}
            crumbs={[{ label: productsPage.breadcrumb }]}
            titleLead={productsPage.h1Lead}
            titleStrong={productsPage.h1Strong}
            lead={productsPage.lead}
          />

          <div className="prd-bar">
            <div
              className="prd-tabs"
              role="group"
              aria-label={productsPage.filterAriaLabel}
            >
              {productsPage.filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`prd-tab${filter === f.key ? " is-active" : ""}`}
                  onClick={() => setFilter(f.key)}
                >
                  <span>{f.label}</span>
                  <span className="prd-tab__cnt mono">
                    {String(countFor(f.key)).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
            <div className="prd-bar__count mono" aria-live="polite">
              <strong>{String(visibleItems.length).padStart(2, "0")}</strong>{" "}
              {ui.productCount}
            </div>
          </div>

          <h2 className="sr-only">{ui.productsHeading}</h2>
          <div className="prd-grid">
            {items.map((item, idx) => {
              const hidden = filter !== "all" && item.cat !== filter;
              return (
                <article
                  key={item.id}
                  className="prd-card"
                  data-cat={item.cat}
                  hidden={hidden}
                >
                  <button
                    type="button"
                    className="prd-card__media"
                    onClick={(e) => openModal(idx, e.currentTarget)}
                    aria-label={item.title}
                  >
                    <img
                      src={withBasePath(item.img.replace(".webp", "-768.webp"))}
                      srcSet={`${withBasePath(item.img.replace(".webp", "-768.webp"))} 768w, ${withBasePath(item.img)} 1536w`}
                      sizes="(max-width: 820px) 100vw, (max-width: 1180px) 33vw, 25vw"
                      alt={item.title}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                    />
                    <ProductBadge locale={locale} />
                  </button>

                  <div className="prd-card__body">
                    <span className="mono prd-card__mat">{item.mat}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="prd-card__foot">
                      <Link className="prd-card__cta" href={contactHref}>
                        <span>{productsPage.ctaLabel.replace(/\s*→\s*$/, "")}</span>
                        <svg
                          viewBox="0 0 16 16"
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3.5 8h9M8.5 4l4 4-4 4" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}

            {filter === "all" && customProject && (
              <article className="prd-card prd-card--custom">
                <div className="prd-custom__inner">
                  <div className="prd-custom__top">
                    <span className="mono prd-custom__eyebrow">
                      {home.modalScopeLabel}
                    </span>
                    <span className="mono prd-custom__code" aria-hidden="true">
                      CAD · CMM · OEM
                    </span>
                  </div>
                  <h3>{customProject.title}</h3>
                  <p>{customProject.desc}</p>
                  <div className="prd-custom__actions">
                    <Link className="btn btn-gold" href={contactHref}>
                      {home.prodCardCta}
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sec--paper">
        <div className="wrap">
          <div className="prd-el-head">
            <h2 className="ab-h2">{productsPage.elastomersTitle}</h2>
          </div>

          <ul className="prd-el-ledger">
            {productsPage.elastomers.map((el) => (
              <li key={el.name} className="prd-el-row">
                <strong className="mono">{el.name}</strong>
                <span className="prd-el-temp mono">{el.temp}</span>
                <p>{el.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {activeItem && modalIdx !== null && (
        <div
          className="pm-bg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prdPmTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="pm-box">
            <div className="pm-main">
              <div className="pm-stage">
                <img
                  src={withBasePath(activeItem.img)}
                  alt={activeItem.title}
                  loading="lazy"
                />
                <div className="pm-nav">
                  <button
                    type="button"
                    className="pm-arrow"
                    aria-label={home.modalPrevAria}
                    onClick={() =>
                      setModalIdx(
                        (modalIdx - 1 + items.length) %
                          items.length
                      )
                    }
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="pm-arrow"
                    aria-label={home.modalNextAria}
                    onClick={() =>
                      setModalIdx((modalIdx + 1) % items.length)
                    }
                  >
                    →
                  </button>
                </div>
              </div>

              <div
                className="pm-thumbs"
                role="group"
                aria-label={home.modalGalleryAria}
                >
                {items.map((it, i) => (
                  <button
                    key={it.id}
                    type="button"
                    className="pm-thumb"
                    aria-pressed={i === modalIdx}
                    aria-label={it.title}
                    onClick={() => setModalIdx(i)}
                  >
                    <img src={withBasePath(it.img.replace(".webp", "-768.webp"))} alt="" loading="lazy" />
                  </button>
                ))}
              </div>

              <div className="pm-info">
                <div className="pm-top">
                  <button
                    type="button"
                    className="pm-close"
                    ref={closeBtnRef}
                    aria-label={common.close}
                    onClick={closeModal}
                  >
                    ×
                  </button>
                </div>
                <h2 id="prdPmTitle">{activeItem.title}</h2>
                <p className="pm-desc">{activeItem.desc}</p>
                <dl className="pm-specs">
                  <div>
                    <dt className="mono">{home.modalMatLabel}</dt>
                    <dd className="mono">{activeItem.mat}</dd>
                  </div>
                  <div>
                    <dt className="mono">{home.modalScopeLabel}</dt>
                    <dd>{home.modalScopeValue}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
