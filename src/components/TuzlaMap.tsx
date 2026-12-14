"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";

const MAP_LAT = 40.8396482;
const MAP_LNG = 29.2959073;
const MIN_ZOOM = 13;
const MAX_ZOOM = 18;
const TILE_SIZE = 256;

const COPY: Record<
  Locale,
  {
    pinSub: string;
    zoomIn: string;
    zoomOut: string;
    recenter: string;
    directions: string;
  }
> = {
  tr: {
    pinSub: "Tuzla Gemi Yan San. Sit. F-Blok No:32",
    zoomIn: "Yakınlaştır",
    zoomOut: "Uzaklaştır",
    recenter: "Konuma dön",
    directions: "Yol Tarifi",
  },
  en: {
    pinSub: "Tuzla Shipyard Ind. Zone, F-Block No:32",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    recenter: "Recenter map",
    directions: "Directions",
  },
  de: {
    pinSub: "Tuzla Werft-Industriegebiet, F-Block Nr. 32",
    zoomIn: "Vergrößern",
    zoomOut: "Verkleinern",
    recenter: "Zentrieren",
    directions: "Route",
  },
};

function latLngToTile(lat: number, lng: number, z: number) {
  const n = Math.pow(2, z);
  const x = ((lng + 180) / 360) * n;
  const latRad = (lat * Math.PI) / 180;
  const y =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;
  return { x, y };
}

export function TuzlaMap({
  locale,
  directionsUrl,
}: {
  locale: Locale;
  directionsUrl: string;
}) {
  const [zoom, setZoom] = useState(16);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    panX: number;
    panY: number;
  } | null>(null);

  const copy = COPY[locale];
  const centerTile = latLngToTile(MAP_LAT, MAP_LNG, zoom);
  const baseTx = Math.floor(centerTile.x);
  const baseTy = Math.floor(centerTile.y);
  const offsetX = (centerTile.x - baseTx) * TILE_SIZE;
  const offsetY = (centerTile.y - baseTy) * TILE_SIZE;

  const tiles: Array<{ tx: number; ty: number; left: number; top: number; sub: string }> = [];
  const subs = ["a", "b", "c", "d"];
  for (let dx = -2; dx <= 2; dx++) {
    for (let dy = -2; dy <= 2; dy++) {
      const tx = baseTx + dx;
      const ty = baseTy + dy;
      const left = dx * TILE_SIZE - offsetX + pan.x;
      const top = dy * TILE_SIZE - offsetY + pan.y;
      const sub = subs[Math.abs(tx + ty) % subs.length];
      tiles.push({ tx, ty, left, top, sub });
    }
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    setPan({
      x: start.panX + (e.clientX - start.clientX),
      y: start.panY + (e.clientY - start.clientY),
    });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    dragStartRef.current = null;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  const handleZoom = (delta: number) => {
    setZoom((z) => {
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z + delta));
      if (next !== z) {
        const factor = Math.pow(2, next - z);
        setPan((p) => ({ x: p.x * factor, y: p.y * factor }));
      }
      return next;
    });
  };

  const handleRecenter = () => {
    setPan({ x: 0, y: 0 });
    setZoom(16);
  };

  const isMoved = Math.abs(pan.x) > 8 || Math.abs(pan.y) > 8 || zoom !== 16;

  return (
    <div
      className={`ct-omap${dragging ? " is-dragging" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="region"
      aria-label="MNS Kauçuk Tuzla Harita"
    >
      <div className="ct-omap__canvas" aria-hidden="true">
        {tiles.map((t) => (
          <img
            key={`${zoom}-${t.tx}-${t.ty}`}
            className="ct-omap__tile"
            src={`https://${t.sub}.basemaps.cartocdn.com/light_all/${zoom}/${t.tx}/${t.ty}@2x.png`}
            alt=""
            draggable={false}
            style={{
              transform: `translate3d(${Math.round(t.left)}px, ${Math.round(t.top)}px, 0)`,
            }}
          />
        ))}
      </div>

      {/* Custom MNS Gold & Charcoal Architectural Pin */}
      <div
        className="ct-omap__pin"
        style={{
          transform: `translate3d(${Math.round(pan.x)}px, ${Math.round(pan.y)}px, 0)`,
        }}
      >
        <span className="ct-omap__pulse" aria-hidden="true" />
        <span className="ct-omap__dot" aria-hidden="true" />
        <div className="ct-omap__label">
          <strong>MNS KAUÇUK</strong>
          <span>{copy.pinSub}</span>
        </div>
      </div>

      {/* Top-right minimalist controls */}
      <div className="ct-omap__controls">
        <button
          type="button"
          className="ct-omap__btn"
          aria-label={copy.zoomIn}
          onClick={() => handleZoom(1)}
          disabled={zoom >= MAX_ZOOM}
        >
          +
        </button>
        <button
          type="button"
          className="ct-omap__btn"
          aria-label={copy.zoomOut}
          onClick={() => handleZoom(-1)}
          disabled={zoom <= MIN_ZOOM}
        >
          −
        </button>
        {isMoved && (
          <button
            type="button"
            className="ct-omap__btn ct-omap__btn--reset"
            aria-label={copy.recenter}
            onClick={handleRecenter}
            title={copy.recenter}
          >
            ⌖
          </button>
        )}
      </div>

      {/* Bottom coordinate & directions strip */}
      <div className="ct-omap__foot">
        <span className="ct-omap__coords mono">
          40.8396° N · 29.2959° E
        </span>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ct-omap__dir mono"
        >
          {copy.directions} →
        </a>
      </div>

      <span className="ct-omap__attr">© OpenStreetMap · CARTO</span>
    </div>
  );
}
