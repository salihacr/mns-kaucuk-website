"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { REFERENCE_ROWS } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { UI } from "@/data/ui";
import { withBasePath } from "@/lib/assetPath";

export function ReferencesMarquee({ locale }: { locale: Locale }) {
  const { home } = TRANSLATIONS[locale];
  const ui = UI[locale].marquee;
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="referanslar"
      className="marquee-section"
      aria-labelledby="ref-h2"
    >
      <div className="wrap marquee-head">
        <div className="sec-head" style={{ marginBottom: 0 }}>
          <h2 id="ref-h2" className="sec-h2">
            <strong>{home.refH2Strong}</strong>
            {home.refH2Rest}
          </h2>
          <p className="sec-p">{home.refSub}</p>
        </div>
        <button
          type="button"
          className="mq-toggle mono"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
          {paused ? ui.play : ui.pause}
        </button>
      </div>

      <div
        className={`co-ref-stack${paused ? " is-paused" : ""}`}
        role="list"
        aria-label={home.refAriaLabel}
      >
        {REFERENCE_ROWS.map((row) => (
          <div key={row.dir} className={`co-ref-row ${row.dir}`}>
            <div className="co-ref-track">
              {[0, 1, 2, 3].map((repeatIdx) => (
                <div
                  key={repeatIdx}
                  className="co-ref-group"
                  aria-hidden={repeatIdx > 0 ? true : undefined}
                >
                  {row.logos.map((logo) => (
                    <div
                      key={logo.src}
                      className="co-logo-tile"
                      role={repeatIdx === 0 ? "listitem" : undefined}
                    >
                      <img
                        src={withBasePath(logo.src)}
                        alt={logo.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
