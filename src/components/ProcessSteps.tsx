"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { TRANSLATIONS } from "@/data/translations";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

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
                <h3>{step.title}</h3>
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
