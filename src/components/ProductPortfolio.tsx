"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { HOME_PRODUCT_MEDIA } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { withBasePath } from "@/lib/assetPath";
import { MnsWordmarkSvg } from "./Icons";

const BADGE_COPY: Record<
  Locale,
  { customProd: string; tailored: string; monoCustom: string }
> = {
  tr: {
    customProd: "Size Özel Üretim",
    tailored: "Size Özel Çözümler",
    monoCustom: "ÖZEL ÜRETİM",
  },
  en: {
    customProd: "Custom-Made",
    tailored: "Tailored Solutions",
    monoCustom: "CUSTOM-MADE",
  },
  de: {
    customProd: "Maßanfertigung",
    tailored: "Maßgeschneidert",
    monoCustom: "SONDERFERTIGUNG",
  },
};

function renderProductBadge(idx: number, locale: Locale) {
  const copy = BADGE_COPY[locale];
  const emblemSrc = withBasePath("/assets/logos/mns/mns-emblem-gold-gradient.svg");

  if (idx === 0) {
    return (
      <span className="cap-badge cap-badge--a" aria-hidden="true">
        <img src={emblemSrc} alt="" className="cap-badge__emblem" />
        <span className="cap-badge__rule" />
        <span className="cap-badge__label">{copy.customProd}</span>
      </span>
    );
  }
  if (idx === 1) {
    return (
      <span className="cap-badge cap-badge--b" aria-hidden="true">
        <img src={emblemSrc} alt="" className="cap-badge__emblem" />
        <span className="cap-badge__rule" />
        <span className="cap-badge__label mono">{copy.customProd}</span>
      </span>
    );
  }
  if (idx === 2) {
    return (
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
          <span className="cap-badge__sub">{copy.tailored}</span>
        </span>
      </span>
    );
  }
  if (idx === 3) {
    return (
      <span className="cap-badge cap-badge--d" aria-hidden="true">
        <svg
          className="cap-badge__icon"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="8" cy="8" r="4.5" />
          <path d="M8 1.5V4M8 12v2.5M1.5 8H4M12 8h2.5" />
          <circle cx="8" cy="8" r="1.15" fill="currentColor" stroke="none" />
        </svg>
        <span className="cap-badge__label">{copy.customProd}</span>
      </span>
    );
  }
  return null;
}

export function ProductPortfolio({ locale }: { locale: Locale }) {
  const { home, common } = TRANSLATIONS[locale];
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIdx, setModalIdx] = useState(0);
  const [activeDot, setActiveDot] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const totalCards = HOME_PRODUCT_MEDIA.length + 1;

  const openModal = (idx: number, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setModalIdx(idx);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    lastTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!modalOpen) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setModalIdx(
          (i) => (i - 1 + HOME_PRODUCT_MEDIA.length) % HOME_PRODUCT_MEDIA.length
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setModalIdx((i) => (i + 1) % HOME_PRODUCT_MEDIA.length);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = Array.from(track.children) as HTMLElement[];
      if (!items.length) return;
      const start = track.getBoundingClientRect().left + 20;
      let best = 0;
      let bestDist = Infinity;
      items.forEach((it, i) => {
        const dist = Math.abs(it.getBoundingClientRect().left - start);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
        best = items.length - 1;
      }
      setActiveDot(best);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const item = track.children[idx] as HTMLElement | undefined;
    if (!item) return;
    track.scrollTo({
      left:
        track.scrollLeft +
        item.getBoundingClientRect().left -
        track.getBoundingClientRect().left -
        20,
      behavior: "smooth",
    });
  };

  const currentMedia = HOME_PRODUCT_MEDIA[modalIdx];
  const currentProduct = home.products[modalIdx];

  return (
    <>
      <section id="urunler" className="sec" aria-labelledby="cap-h2">
        <div className="wrap">
          <div className="portfolio-intro">
            <div className="sec-head">
              <h2 id="cap-h2" className="sec-h2">
                {home.prodH2Lead}
                <strong>{home.prodH2Strong}</strong>
              </h2>
              <p className="sec-p">{home.prodSub}</p>
            </div>
            <div className="mat-strip">
              <h3>{home.matTitle}</h3>
              <ul className="mono">
                {home.matList.map((mat) => (
                  <li key={mat}>{mat}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="cap-grid" ref={trackRef}>
            {HOME_PRODUCT_MEDIA.map((media, i) => {
              const prod = home.products[i];
              return (
                <article
                  key={media.mediaClass}
                  className="cap-card cap-card--item"
                  tabIndex={0}
                  role="button"
                  data-prod={i}
                  aria-haspopup="dialog"
                  onClick={(e) => openModal(i, e.currentTarget)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openModal(i, e.currentTarget);
                    }
                  }}
                >
                  <div
                    className={`corp-ph ${media.mediaClass}`}
                    role="img"
                    aria-label={prod.title}
                  >
                    {renderProductBadge(i, locale)}
                  </div>
                  <div className="cap-body">
                    <h3>{prod.title}</h3>
                    <div className="cap-foot">
                      <span className="mono cap-meta">{media.mat}</span>
                      <span className="cap-go" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}

            <article className="cap-card cap-card--accent">
              <div className="ac-draw">
                <svg viewBox="0 0 240 150" fill="none" aria-hidden="true">
                  <g className="ac-grid">
                    <path d="M0 30H240M0 60H240M0 90H240M0 120H240M40 0V150M80 0V150M120 0V150M160 0V150M200 0V150" />
                  </g>
                  <g className="ac-part">
                    <path d="M62 44H178V58H150V92H178V106H62V92H90V58H62Z" />
                    <path d="M90 58H150V92H90Z" className="ac-hatch-box" />
                    <path d="M96 58L90 64M108 58L90 76M120 58L90 88M132 58L98 92M144 58L110 92M150 64L122 92M150 76L134 92M150 88L146 92" />
                  </g>
                  <g className="ac-dim">
                    <path d="M62 120V130M178 120V130M62 126H178" />
                    <path d="M62 126L67 124M62 126L67 128M178 126L173 124M178 126L173 128" />
                    <path d="M192 44H202M192 106H202M197 44V106" />
                    <path d="M197 44L195 49M197 44L199 49M197 106L195 101M197 106L199 101" />
                    <path d="M120 22V36M114 29H126" className="ac-axis" />
                  </g>
                  <text x="120" y="141" className="ac-txt">
                    Ø116 ±0.05
                  </text>
                  <text
                    x="210"
                    y="78"
                    className="ac-txt"
                    transform="rotate(90 210 78)"
                  >
                    62
                  </text>
                  <text x="12" y="20" className="ac-tag">
                    A–A
                  </text>
                </svg>
                <ol className="ac-steps mono">
                  {home.accentSteps.map((step, i) => (
                    <li key={step}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="cap-body">
                <h3>{home.products[7].title}</h3>
                <a href="#iletisim" className="cap-foot ac-link">
                  {home.prodCardCta} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </div>

          <div className="car-dots" aria-hidden="true">
            {Array.from({ length: totalCards }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                tabIndex={-1}
                className={activeDot === idx ? "is-active" : undefined}
                onClick={() => scrollToCard(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <div
        className="pm-bg"
        id="prodModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pmTitle"
        hidden={!modalOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="pm-box">
          <div className="pm-main">
            <div className="pm-stage">
              <img
                id="pmImg"
                src={withBasePath(currentMedia.img)}
                alt={currentProduct.title}
              />
              <div className="pm-nav">
                <button
                  type="button"
                  className="pm-arrow"
                  id="pmPrev"
                  aria-label={home.modalPrevAria}
                  onClick={() =>
                    setModalIdx(
                      (i) =>
                        (i - 1 + HOME_PRODUCT_MEDIA.length) %
                        HOME_PRODUCT_MEDIA.length
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  className="pm-arrow"
                  id="pmNext"
                  aria-label={home.modalNextAria}
                  onClick={() =>
                    setModalIdx((i) => (i + 1) % HOME_PRODUCT_MEDIA.length)
                  }
                >
                  →
                </button>
              </div>
            </div>
            <div
              className="pm-thumbs"
              id="pmThumbs"
              role="tablist"
              aria-label={home.modalGalleryAria}
              aria-orientation="vertical"
            >
              {HOME_PRODUCT_MEDIA.map((m, i) => (
                <button
                  key={m.img}
                  type="button"
                  className="pm-thumb"
                  role="tab"
                  aria-selected={i === modalIdx}
                  aria-label={home.products[i].title}
                  onClick={() => setModalIdx(i)}
                >
                  <img src={withBasePath(m.img)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="pm-info">
              <div className="pm-top">
                <button
                  type="button"
                  className="pm-close"
                  id="pmClose"
                  ref={closeBtnRef}
                  aria-label={common.close}
                  onClick={closeModal}
                >
                  ×
                </button>
              </div>
              <h2 id="pmTitle">{currentProduct.title}</h2>
              <p className="pm-desc" id="pmDesc">
                {currentProduct.desc}
              </p>
              <dl className="pm-specs">
                <div>
                  <dt className="mono" id="pmMatLbl">
                    {home.modalMatLabel}
                  </dt>
                  <dd className="mono" id="pmMat">
                    {currentMedia.mat}
                  </dd>
                </div>
                <div>
                  <dt className="mono" id="pmProcLbl">
                    {home.modalScopeLabel}
                  </dt>
                  <dd id="pmProc">{home.modalScopeValue}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
