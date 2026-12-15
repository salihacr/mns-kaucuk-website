"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { TRANSLATIONS } from "@/data/translations";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

function ProcessStepIcon({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.55,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (index) {
    case 0:
      // 01: Teknik Resim / Numune İnceleme — teknik çizim + büyüteç/ölçüm
      return (
        <svg {...common}>
          <path d="M5 3.5h9.5L19 8v12.5H5V3.5Z" />
          <path d="M14.5 3.5V8H19" />
          <circle cx="11.5" cy="13.5" r="2.75" />
          <path d="M13.6 15.6 15.8 17.8" />
          <path d="M8 8.5h4" />
        </svg>
      );
    case 1:
      // 02: Tersine Mühendislik — 3D CAD tel kafes + tarama ekseni
      return (
        <svg {...common}>
          <path d="M12 3.5 19.5 7.75v8.5L12 20.5l-7.5-4.25v-8.5L12 3.5Z" />
          <path d="M12 12 19.5 7.75M12 12 4.5 7.75M12 12v8.5" />
          <path d="M2.5 12h2M19.5 12h2" />
        </svg>
      );
    case 2:
      // 03: Kalıp Tasarımı — ayrım hattı + kalıp boşluğu kesiti
      return (
        <svg {...common}>
          <path d="M3.5 9.5h17v-4a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5.5v4Z" />
          <path d="M3.5 14.5h17v4a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-4Z" />
          <path d="M2.5 12h3M18.5 12h3M9 9.5v5M15 9.5v5" />
        </svg>
      );
    case 3:
      // 04: CNC Kalıp İmalatı — CNC freze iş mili & iş parçası
      return (
        <svg {...common}>
          <path d="M9 3h6v3.5H9V3Z" />
          <path d="M10.5 6.5h3v4.5l-1.5 2-1.5-2V6.5Z" />
          <path d="M4 16h16v4.5H4V16Z" />
          <path d="M8.5 16v-1.5h7V16" />
          <path d="M6.5 18.25h11" />
        </svg>
      );
    case 4:
      // 05: Malzeme & Pres Üretimi — hidrolik vulkanizasyon presi
      return (
        <svg {...common}>
          <path d="M4 4h16M12 4v4.5" />
          <path d="M9.75 6.75 12 9l2.25-2.25" />
          <rect x="5" y="10.5" width="14" height="3" />
          <path d="M7 13.5h10v3H7v-3Z" />
          <path d="M4 16.5h16M5 20h14" />
        </svg>
      );
    default:
      // 06: 3D CMM Kontrol & Raporlu Teslim — CMM prob + doğrulama onayı
      return (
        <svg {...common}>
          <path d="M4 5h16M10 5v6.5" />
          <circle cx="10" cy="13" r="1.5" />
          <path d="M4 18.5h8.5" />
          <path d="M6.5 18.5v-3.5h7v1.5" />
          <path d="m14.5 16.5 2 2 4-4.5" />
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
