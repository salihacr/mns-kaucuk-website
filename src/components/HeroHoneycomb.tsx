"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import {
  GHOST_HEXES,
  HERO_BACKGROUNDS,
  HONEYCOMB_CELLS,
  type SectorSlug,
} from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { withBasePath } from "@/lib/assetPath";
import { SectorIcon } from "./sector-icons/SectorIcon";

const HEX_POINTS = "86.6,0.9 172.4,50.5 172.4,149.5 86.6,199.1 0.8,149.5 0.8,50.5";

export function HeroHoneycomb({
  locale,
  actions,
}: {
  locale: Locale;
  actions: ReactNode;
}) {
  const { home } = TRANSLATIONS[locale];
  const [activeBg, setActiveBg] = useState<string>("default");
  const [selectedSlug, setSelectedSlug] = useState<SectorSlug | null>(null);
  const [isFast, setIsFast] = useState(false);
  // Sektör arka planları ilk açılışta indirilmez; masaüstünde döngü başlamadan kısa süre önce yüklenir
  const [loadSectorBgs, setLoadSectorBgs] = useState(false);

  const backgroundRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hoveringRef = useRef(false);
  const inViewRef = useRef(true);
  const pausedUntilRef = useRef(0);
  const idxRef = useRef(-1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectCell = (slug: SectorSlug, focus: boolean) => {
    setSelectedSlug(slug);
    setActiveBg(slug);
    if (focus) {
      const i = HONEYCOMB_CELLS.findIndex((c) => c.slug === slug);
      cellRefs.current[i]?.focus();
    }
  };

  const scheduleCycle = (delay: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (
        !hoveringRef.current &&
        inViewRef.current &&
        !document.hidden &&
        Date.now() >= pausedUntilRef.current
      ) {
        const nextIdx = idxRef.current + 1;
        if (nextIdx >= HONEYCOMB_CELLS.length) {
          idxRef.current = -1;
          setSelectedSlug(null);
          setActiveBg("default");
          scheduleCycle(4500);
        } else {
          idxRef.current = nextIdx;
          selectCell(HONEYCOMB_CELLS[nextIdx].slug, false);
          scheduleCycle(2500);
        }
      } else {
        scheduleCycle(1000);
      }
    }, delay);
  };

  const handleUserPick = (slug: SectorSlug, focus: boolean) => {
    selectCell(slug, focus);
    idxRef.current = HONEYCOMB_CELLS.findIndex((c) => c.slug === slug);
    pausedUntilRef.current = Date.now() + 15000;
    setIsFast(true);
    if (fastTimerRef.current) clearTimeout(fastTimerRef.current);
    fastTimerRef.current = setTimeout(() => setIsFast(false), 700);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) scheduleCycle(15000);
  };

  useEffect(() => {
    const heroEl = backgroundRef.current;
    let obs: IntersectionObserver | null = null;
    if (heroEl && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entries) => {
          inViewRef.current = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.25 }
      );
      obs.observe(heroEl);
    }
    // Arka plan döngüsü yalnızca petek görünen masaüstünde çalışır (≤1080 px'te tek görsel sabit kalır)
    const desktop = window.matchMedia("(min-width: 1081px)").matches;
    let bgTimer: ReturnType<typeof setTimeout> | undefined;
    if (desktop) bgTimer = setTimeout(() => setLoadSectorBgs(true), 2500);
    if (desktop && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) scheduleCycle(4500);
    return () => {
      obs?.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
      if (fastTimerRef.current) clearTimeout(fastTimerRef.current);
      if (bgTimer) clearTimeout(bgTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div ref={backgroundRef} className={`hero__bg${isFast ? " is-fast" : ""}`} aria-hidden="true">
        {HERO_BACKGROUNDS.map((bg) => (
          <div
            key={bg.id}
            className={`bg${activeBg === bg.id ? " is-on" : ""}`}
            data-bg={bg.id}
          >
            {(bg.priority || loadSectorBgs || activeBg === bg.id) && (
            <img
              src={withBasePath(bg.src)}
              srcSet={`${withBasePath(bg.src960)} 960w, ${withBasePath(bg.src)} 1920w`}
              sizes="100vw"
              width={1920}
              height={1080}
              alt=""
              loading={bg.priority ? undefined : "lazy"}
              fetchPriority={bg.priority ? "high" : undefined}
              decoding="async"
              style={{ objectPosition: bg.objectPosition }}
            />
            )}
          </div>
        ))}
      </div>
      <div
        className={`hero__shade${activeBg !== "default" ? " is-active" : ""}`}
        aria-hidden="true"
      />

      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="mnsGoldGrad"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="8"
            x2="32"
            y2="24"
          >
            <stop offset="0%" stopColor="#C9A24E" />
            <stop offset="15%" stopColor="#E6C979" />
            <stop offset="100%" stopColor="#B48B37" />
          </linearGradient>
        </defs>
      </svg>

      <div
        className="comb"
        role="group"
        aria-label={home.combAriaLabel}
        style={
          {
            "--cw-u": 173.205,
            "--W": 993.128,
            "--H": 988.971,
            "--mx": 424.983,
            "--my": 595.925,
          } as CSSProperties
        }
        data-comb=""
        onMouseEnter={() => {
          hoveringRef.current = true;
        }}
        onMouseLeave={() => {
          hoveringRef.current = false;
        }}
      >
        {HONEYCOMB_CELLS.map((cell, i) => {
          const isSelected = selectedSlug === cell.slug;

          return (
            <button
              key={cell.slug}
              ref={(el) => {
                cellRefs.current[i] = el;
              }}
              className="cell"
              type="button"
              aria-pressed={isSelected}
              data-s={cell.slug}
              style={
                {
                  "--l": cell.l,
                  "--t": cell.t,
                  "--w": "17.4404%",
                  "--h": "20.2230%",
                } as CSSProperties
              }
              onClick={() => handleUserPick(cell.slug, false)}
              onKeyDown={(ev) => {
                let targetIdx: number | null = null;
                if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
                  targetIdx = (i + 1) % HONEYCOMB_CELLS.length;
                } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
                  targetIdx =
                    (i - 1 + HONEYCOMB_CELLS.length) % HONEYCOMB_CELLS.length;
                } else if (ev.key === "Home") {
                  targetIdx = 0;
                } else if (ev.key === "End") {
                  targetIdx = HONEYCOMB_CELLS.length - 1;
                }
                if (targetIdx !== null) {
                  ev.preventDefault();
                  handleUserPick(HONEYCOMB_CELLS[targetIdx].slug, true);
                }
              }}
            >
              <img
                className="cell__img"
                src={withBasePath(cell.img)}
                sizes="(min-width: 1100px) 220px, 160px"
                width={cell.width}
                height={cell.height}
                alt=""
                loading="lazy"
                decoding="async"
                style={{ objectPosition: cell.objectPosition }}
              />
              <span className="cell__shade" aria-hidden="true" />
              <span className="cell__stack">
                <span className="cell__ic" aria-hidden="true">
                  <SectorIcon slug={cell.slug} />
                </span>
                <span className="cell__name">{home.combCells[i]}</span>
              </span>
              <svg
                className="hx-ring"
                viewBox="0 0 173.2 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon points={HEX_POINTS} />
              </svg>
            </button>
          );
        })}

        <div
          className="cell cell--certs"
          role="img"
          aria-label={home.certsAriaLabel}
          style={
            {
              "--l": "36.6932%",
              "--t": "63.8216%",
              "--w": "17.4404%",
              "--h": "20.2230%",
            } as CSSProperties
          }
        >
          <svg
            className="cert-rosette-svg"
            viewBox="0 0 173.2 200"
            aria-hidden="true"
          >
            <polygon
              className="cr-hex cr-hex--empty"
              points="144.3,66.7 172.6,83.3 172.6,116.7 144.3,133.3 115.5,116.7 115.5,83.3"
            />
            <polygon
              className="cr-hex cr-hex--empty"
              points="115.5,116.7 144.3,133.3 144.3,166.7 115.5,183.3 86.6,166.7 86.6,133.3"
            />
            <g className="cr-item">
              <polygon
                className="cr-hex"
                points="115.5,16.7 144.3,33.3 144.3,66.7 115.5,83.3 86.6,66.7 86.6,33.3"
              />
              <circle className="cr-seal-outer" cx="115.5" cy="50" r="21.5" />
              <circle className="cr-seal-inner" cx="115.5" cy="50" r="18" />
              <path
                className="cr-seal-mark"
                d="M112.6 36.6C114.2 35.1 116.9 35.1 118.4 36.6"
              />
              <text className="cr-iso" x="115.5" y="45.2">
                ISO
              </text>
              <text className="cr-num" x="115.5" y="55.5">
                14001
              </text>
              <text className="cr-yr" x="115.5" y="62.2">
                2015
              </text>
            </g>
            <g className="cr-item">
              <polygon
                className="cr-hex"
                points="28.9,66.7 57.7,83.3 57.7,116.7 28.9,133.3 0.6,116.7 0.6,83.3"
              />
              <circle className="cr-seal-outer" cx="29.1" cy="100" r="21.5" />
              <circle className="cr-seal-inner" cx="29.1" cy="100" r="18" />
              <path
                className="cr-seal-mark"
                d="M26.2 86.6C27.8 85.1 30.5 85.1 32.0 86.6"
              />
              <text className="cr-iso" x="29.1" y="95.2">
                ISO
              </text>
              <text className="cr-num" x="29.1" y="105.5">
                45001
              </text>
              <text className="cr-yr" x="29.1" y="112.2">
                2018
              </text>
            </g>
            <g className="cr-item">
              <polygon
                className="cr-hex"
                points="86.6,66.7 115.5,83.3 115.5,116.7 86.6,133.3 57.7,116.7 57.7,83.3"
              />
              <circle className="cr-seal-outer" cx="86.6" cy="100" r="21.5" />
              <circle className="cr-seal-inner" cx="86.6" cy="100" r="18" />
              <path
                className="cr-seal-mark"
                d="M83.7 86.6C85.3 85.1 88.0 85.1 89.5 86.6"
              />
              <text className="cr-iso" x="86.6" y="95.2">
                ISO
              </text>
              <text className="cr-num" x="86.6" y="105.5">
                27001
              </text>
              <text className="cr-yr" x="86.6" y="112.2">
                2022
              </text>
            </g>
            <g className="cr-item">
              <polygon
                className="cr-hex"
                points="57.7,116.7 86.6,133.3 86.6,166.7 57.7,183.3 28.9,166.7 28.9,133.3"
              />
              <circle className="cr-seal-outer" cx="57.7" cy="150" r="21.5" />
              <circle className="cr-seal-inner" cx="57.7" cy="150" r="18" />
              <path
                className="cr-seal-mark"
                d="M54.8 136.6C56.4 135.1 59.1 135.1 60.6 136.6"
              />
              <text className="cr-iso" x="57.7" y="145.2">
                ISO
              </text>
              <text className="cr-num" x="57.7" y="155.5">
                10002
              </text>
              <text className="cr-yr" x="57.7" y="162.2">
                2018
              </text>
            </g>
            <g className="cr-item cr-item--core">
              <polygon
                className="cr-hex cr-hex--core"
                points="57.7,16.7 86.6,33.3 86.6,66.7 57.7,83.3 28.9,66.7 28.9,33.3"
              />
              <circle
                className="cr-seal-outer cr-seal-outer--core"
                cx="57.7"
                cy="50"
                r="21.8"
              />
              <circle
                className="cr-seal-inner cr-seal-inner--core"
                cx="57.7"
                cy="50"
                r="18.2"
              />
              <path
                className="cr-seal-mark cr-seal-mark--core"
                d="M55.5 36.4L57.1 38.0L60.1 35.0"
              />
              <text className="cr-iso cr-iso--core" x="57.7" y="45.4">
                ISO
              </text>
              <text className="cr-num cr-num--core" x="57.7" y="56.2">
                9001
              </text>
              <text className="cr-yr cr-yr--core" x="57.7" y="62.8">
                2015
              </text>
            </g>
          </svg>
        </div>

        {GHOST_HEXES.map((g, idx) => (
          <span
            key={idx}
            className={`gh${g.filled ? " gh--f" : ""}`}
            aria-hidden="true"
            style={
              {
                "--l": g.l,
                "--t": g.t,
                "--w": "17.4404%",
                "--h": "20.2230%",
              } as CSSProperties
            }
          >
            <svg
              className="hx-ring"
              viewBox="0 0 173.2 200"
              preserveAspectRatio="none"
            >
              <polygon points={HEX_POINTS} />
            </svg>
          </span>
        ))}
      </div>

      <div className="wrap hero__wrap">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 id="hero-h1">
              {home.heroH1Top} <strong>{home.heroH1Sub}</strong>
            </h1>
            {actions}
          </div>
        </div>
      </div>
    </>
  );
}
