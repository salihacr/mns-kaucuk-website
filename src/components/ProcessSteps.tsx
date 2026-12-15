"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { TRANSLATIONS } from "@/data/translations";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

function ProcessStepIcon({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (index) {
    case 0:
      // 01: Teknik Resim / Numune İnceleme — antetli teknik çizim + hassas inceleme merceği
      return (
        <svg {...common}>
          <path d="M6 4h13l6 6v18H6V4Z" />
          <path d="M19 4v6h6" />
          <path d="M10 10h6M10 14h3.5" opacity="0.65" />
          <circle
            cx="16"
            cy="19"
            r="4.25"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="m19.1 22.1 3.1 3.1" strokeWidth="1.8" />
          <path d="M14.5 19h3M16 17.5v3" strokeWidth="1.2" />
        </svg>
      );
    case 1:
      // 02: Tersine Mühendislik — 3D CAD izometrik katı model + tarama köşe kadrajı
      return (
        <svg {...common}>
          <path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M23 4h3.5A1.5 1.5 0 0 1 28 5.5V9M28 23v3.5a1.5 1.5 0 0 1-1.5 1.5H23M9 28H5.5A1.5 1.5 0 0 1 4 26.5V23" opacity="0.55" />
          <path
            d="M16 7.5 23.5 11.75 16 16 8.5 11.75 16 7.5Z"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M16 7.5 23.5 11.75v8.5L16 24.5l-7.5-4.25v-8.5L16 7.5Z" />
          <path d="M16 16v8.5M16 16l7.5-4.25M16 16l-7.5-4.25" />
        </svg>
      );
    case 2:
      // 03: Kalıp Tasarımı — hassas çelik kalıp bloğu, kılavuz pimler ve içi şekilli kalıp gözü (CAD kesit)
      return (
        <svg {...common}>
          <path d="M5 13.5V6.5h22v7h-4.5c0-2.6-2.9-4.5-6.5-4.5s-6.5 1.9-6.5 4.5H5Z" fill="currentColor" fillOpacity="0.12" />
          <path d="M5 18.5v7h22v-7h-4.5c0 2.6-2.9 4.5-6.5 4.5s-6.5-1.9-6.5-4.5H5Z" fill="currentColor" fillOpacity="0.12" />
          <path d="M5 13.5V6.5h22v7h-4.5c0-2.6-2.9-4.5-6.5-4.5s-6.5 1.9-6.5 4.5H5Z" />
          <path d="M5 18.5v7h22v-7h-4.5c0 2.6-2.9 4.5-6.5 4.5s-6.5-1.9-6.5-4.5H5Z" />
          <ellipse cx="16" cy="16" rx="4.2" ry="2.6" fill="currentColor" fillOpacity="0.28" />
          <path d="M3 16h3.5M25.5 16H29" strokeDasharray="1.8 1.8" />
          <path d="M8.5 13.5v5M23.5 13.5v5" strokeWidth="1.7" />
        </svg>
      );
    case 3:
      // 04: CNC Kalıp İmalatı — CNC iş mili, helisel parmak freze & işlenen çelik blok
      return (
        <svg {...common}>
          <rect x="11" y="3.5" width="10" height="4.5" rx="0.75" fill="currentColor" fillOpacity="0.14" />
          <path d="M13 8h6v3h-6V8Z" />
          <path d="M14 11h4v6.5L16 20l-2-2.5V11Z" />
          <path d="M14 13.5 18 12.2M14 16 18 14.7" strokeWidth="1.15" />
          <path d="M5 21.5h6.5v2.2h9v-2.2H27V28H5v-6.5Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M5 21.5h6.5v2.2h9v-2.2H27V28H5v-6.5Z" />
        </svg>
      );
    case 4:
      // 05: Malzeme & Pres Üretimi — kolonlu hidrolik vulkanizasyon presi
      return (
        <svg {...common}>
          <path d="M5 5h22M7.5 5v22M24.5 5v22M5 27h22" />
          <path d="M16 5v5.5" strokeWidth="2" />
          <path d="M13.25 8.5 16 11.25 18.75 8.5" />
          <rect x="9.5" y="13" width="13" height="3" fill="currentColor" fillOpacity="0.14" />
          <rect x="11" y="16" width="10" height="4" fill="currentColor" fillOpacity="0.28" />
          <rect x="9.5" y="20" width="13" height="3" fill="currentColor" fillOpacity="0.14" />
        </svg>
      );
    default:
      // 06: 3D CMM Kontrol & Raporlu Teslim — köprü tipi CMM prob + onay mührü
      return (
        <svg {...common}>
          <path d="M4 7.5h20M7 7.5v16M21 7.5v5.5" opacity="0.65" />
          <path d="M13.5 7.5v7.5" strokeWidth="1.75" />
          <circle cx="13.5" cy="16.75" r="1.75" fill="currentColor" />
          <path d="M4 24.5h11.5" strokeWidth="1.8" />
          <path d="M9.5 24.5v-4.25h7v1.25" />
          <circle cx="22.5" cy="21.5" r="5.5" fill="currentColor" fillOpacity="0.16" />
          <path d="m19.8 21.6 1.8 1.9 3.6-4" strokeWidth="1.7" />
        </svg>
      );
  }
}

export function ProcessSteps({ locale }: { locale: Locale }) {
  const { home } = TRANSLATIONS[locale];
  const [curStep, setCurStep] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const pick = (idx: number, focus: boolean) => {
    const next = (idx + home.steps.length) % home.steps.length;
    setCurStep(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  return (
    <section id="surec" className="sec sec-soft" aria-labelledby="proc-h2">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="proc-h2" className="sec-h2">
            {home.procH2Lead}
            <strong>{home.procH2Strong}</strong>
          </h2>
          <p className="sec-p">{home.procSub}</p>
        </div>
        <div className="proc-wrap">
          <div
            className="proc-tabs"
            role="tablist"
            aria-label={home.procAriaLabel}
          >
            {home.steps.map((step, i) => {
              const selected = i === curStep;
              return (
                <button
                  key={step.code}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`process-tab-${i + 1}`}
                  type="button"
                  className="p-tab"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="pCard"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => pick(i, false)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                      e.preventDefault();
                      pick(i + 1, true);
                    }
                    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      pick(i - 1, true);
                    }
                  }}
                >
                  <span className="p-ic" aria-hidden="true">
                    <ProcessStepIcon index={i} />
                  </span>
                  <span className="mono p-no">{step.code}</span>
                  <span className="p-name">{step.title}</span>
                  <span className="mono p-gate-mini">{step.gateMini}</span>
                </button>
              );
            })}
          </div>
          <div
            className="proc-card"
            role="tabpanel"
            id="pCard"
            tabIndex={0}
            aria-labelledby={`process-tab-${curStep + 1}`}
          >
            {home.steps.map((step, i) => (
              <div
                key={step.code}
                className="proc-step"
                inert={i !== curStep ? true : undefined}
              >
                <div className="proc-step__head">
                  <span className="proc-step__ic" aria-hidden="true">
                    <ProcessStepIcon index={i} />
                  </span>
                  <h3>{step.title}</h3>
                </div>
                <p>{step.description}</p>
                <div className="proc-gates">
                  <div className="g-box">
                    <span>{home.stepOutLabel}</span>
                    <strong>{step.output}</strong>
                  </div>
                  <div className="g-box ok">
                    <span>{home.stepGateLabel}</span>
                    <strong>{step.gate}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="proc-nav">
            <button
              type="button"
              className="proc-nav__btn"
              aria-label={home.procPrevAria}
              disabled={curStep === 0}
              onClick={() => pick(curStep - 1, false)}
            >
              <ArrowLeftIcon />
            </button>
            <span className="proc-nav__count mono" aria-live="polite">
              {`${String(curStep + 1).padStart(2, "0")} / ${String(
                home.steps.length
              ).padStart(2, "0")}`}
            </span>
            <button
              type="button"
              className="proc-nav__btn proc-nav__btn--next"
              aria-label={home.procNextAria}
              disabled={curStep === home.steps.length - 1}
              onClick={() => pick(curStep + 1, false)}
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
