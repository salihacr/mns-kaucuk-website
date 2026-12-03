"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { SECTOR_MEDIA } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { withBasePath } from "@/lib/assetPath";

export function SectorsSection({ locale }: { locale: Locale }) {
  const { home, common } = TRANSLATIONS[locale];
  const [modalMounted, setModalMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const [modalIdx, setModalIdx] = useState(0);
  const [activeDot, setActiveDot] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastCardRef = useRef<HTMLElement | null>(null);
  const swapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openModal = (idx: number, card: HTMLElement | null) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    lastCardRef.current = card;
    setModalIdx(idx);
    setSwapping(false);
    setModalMounted(true);
    requestAnimationFrame(() => {
      setModalOpen(true);
      closeBtnRef.current?.focus({ preventScroll: true });
    });
  };

  const closeModal = () => {
    setModalOpen(false);
    lastCardRef.current?.focus({ preventScroll: true });
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    closeTimerRef.current = setTimeout(
      () => setModalMounted(false),
      reduced ? 0 : 380
    );
  };

  const switchSector = (nextIdx: number) => {
    const target = (nextIdx + SECTOR_MEDIA.length) % SECTOR_MEDIA.length;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setModalIdx(target);
      return;
    }
    setSwapping(true);
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    swapTimerRef.current = setTimeout(() => {
      setModalIdx(target);
      requestAnimationFrame(() => setSwapping(false));
    }, 220);
  };

  useEffect(() => {
    if (!modalOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") switchSector(modalIdx - 1);
      else if (e.key === "ArrowRight") switchSector(modalIdx + 1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalOpen, modalIdx]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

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

  const currentSector = home.sectors[modalIdx];
  const currentMedia = SECTOR_MEDIA[modalIdx];

  return (
    <>
      <section
        id="sektorler"
        className="sectors-dark"
        aria-labelledby="sec-h2"
      >
        <div className="wrap">
          <div className="sec-head">
            <h2 id="sec-h2" className="sec-h2">
              {home.secH2Lead}
              <strong>{home.secH2Strong}</strong>
            </h2>
            <p className="sec-p">{home.secSub}</p>
          </div>
          <div className="sec-grid" ref={trackRef}>
            {SECTOR_MEDIA.map((media, i) => {
              const sector = home.sectors[i];
              return (
                <article
                  key={media.mediaClass}
                  className="sec-card"
                  tabIndex={0}
                  role="button"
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
                    aria-label={sector.ariaLabel}
                  />
                  <div className="sec-card-body">
                    <h3>{sector.title}</h3>
                    <p>{sector.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="car-dots car-dots--dark" aria-hidden="true">
            {SECTOR_MEDIA.map((media, idx) => (
              <button
                key={media.mediaClass}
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
        className={`sm-bg${modalOpen ? " is-open" : ""}${
          swapping ? " is-swapping" : ""
        }`}
        hidden={!modalMounted}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div
          className="sm-box"
          role="dialog"
          aria-modal="true"
          aria-labelledby="smTitle"
        >
          <div className="sm-media">
            <img
              id="smImg"
              src={withBasePath(currentMedia.img1920)}
              alt={currentSector.ariaLabel}
            />
            <span className="sm-count" id="smCount">
              {`${String(modalIdx + 1).padStart(2, "0")} / ${String(
                SECTOR_MEDIA.length
              ).padStart(2, "0")}`}
            </span>
            <button
              type="button"
              className="sm-close"
              id="smClose"
              ref={closeBtnRef}
              aria-label={common.close}
              onClick={closeModal}
            >
              ×
            </button>
            <div className="sm-title">
              <h2 id="smTitle">{currentSector.title}</h2>
            </div>
          </div>
          <div className="sm-body">
            <p id="smDesc">{currentSector.desc}</p>
            <div className="sm-actions">
              <button
                type="button"
                className="sm-arrow"
                id="smPrev"
                aria-label={home.sectorPrevAria}
                onClick={() => switchSector(modalIdx - 1)}
              >
                ←
              </button>
              <button
                type="button"
                className="sm-arrow"
                id="smNext"
                aria-label={home.sectorNextAria}
                onClick={() => switchSector(modalIdx + 1)}
              >
                →
              </button>
              <a
                href="#iletisim"
                className="btn-gold"
                id="smCta"
                onClick={closeModal}
              >
                {common.navCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
