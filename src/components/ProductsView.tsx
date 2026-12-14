"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getHomePath, getSectionPath } from "@/i18n/routes";
import { TRANSLATIONS, type ProductCategory } from "@/data/translations";
import { withBasePath } from "@/lib/assetPath";
import { MnsWordmarkSvg } from "./Icons";

const SIGNATURE_COPY: Record<Locale, string> = {
  tr: "Size Özel Çözümler",
  en: "Tailored Solutions",
  de: "Maßgeschneidert",
};

const PRD_META: Record<Locale, { countSuffix: string }> = {
  tr: { countSuffix: "ürün grubu" },
  en: { countSuffix: "product lines" },
  de: { countSuffix: "Produktgruppen" },
};

export function ProductsView({ locale }: { locale: Locale }) {
  const { productsPage, home, common } = TRANSLATIONS[locale];
  const [filter, setFilter] = useState<ProductCategory>("all");
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const contactHref = getSectionPath(locale, "contact");
  const emblemSrc = withBasePath(
    "/assets/logos/mns/mns-emblem-gold-gradient.svg"
  );
  const signatureLabel = SIGNATURE_COPY[locale];
  const meta = PRD_META[locale];

  const visibleItems = productsPage.items
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => filter === "all" || item.cat === filter);

  const countFor = (key: ProductCategory) =>
    key === "all"
      ? productsPage.items.length
      : productsPage.items.filter((it) => it.cat === key).length;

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
            : (cur - 1 + productsPage.items.length) % productsPage.items.length
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setModalIdx((cur) =>
          cur === null ? null : (cur + 1) % productsPage.items.length
        );
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modalIdx, productsPage.items.length]);

  const activeItem = modalIdx !== null ? productsPage.items[modalIdx] : null;
  const customProject = home.products[7];

  return (
    <div className="prd-page">
      <section className="ab-sec ab-sec--white ab-sec--top prd-sec">
        <div className="wrap">
          <nav className="prd-crumbs mono" aria-label="Breadcrumb">
            <Link href={getHomePath(locale)}>{common.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="prd-crumbs__cur">{productsPage.breadcrumb}</span>
          </nav>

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
              {meta.countSuffix}
            </div>
          </div>

          <div className="prd-grid">
            {productsPage.items.map((item, idx) => {
              const hidden = filter !== "all" && item.cat !== filter;
              return (
                <article
                  key={item.title}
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
                      src={withBasePath(item.img)}
                      alt={item.title}
                      loading="lazy"
                    />
                    <span className="cap-badge cap-badge--c" aria-hidden="true">
                      <img
                        src={emblemSrc}
                        alt=""
                        className="cap-badge__emblem cap-badge__emblem--lg"
                      />
                      <span className="cap-badge__rule" />
                      <span className="cap-badge__stack">
                        <span className="cap-badge__wordmark">
                          <MnsWordmarkSvg />
                        </span>
                        <span className="cap-badge__sub">{signatureLabel}</span>
                      </span>
                    </span>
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
                  <ol className="prd-custom__steps">
                    {home.accentSteps.map((step, i) => (
                      <li key={step}>
                        <span className="mono">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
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
                />
                <div className="pm-nav">
                  <button
                    type="button"
                    className="pm-arrow"
                    aria-label={home.modalPrevAria}
                    onClick={() =>
                      setModalIdx(
                        (modalIdx - 1 + productsPage.items.length) %
                          productsPage.items.length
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
                      setModalIdx((modalIdx + 1) % productsPage.items.length)
                    }
                  >
                    →
                  </button>
                </div>
              </div>

              <div
                className="pm-thumbs"
                role="tablist"
                aria-label={home.modalGalleryAria}
                aria-orientation="vertical"
              >
                {productsPage.items.map((it, i) => (
                  <button
                    key={it.title}
                    type="button"
                    className="pm-thumb"
                    role="tab"
                    aria-selected={i === modalIdx}
                    aria-label={it.title}
                    onClick={() => setModalIdx(i)}
                  >
                    <img src={withBasePath(it.img)} alt="" loading="lazy" />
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
