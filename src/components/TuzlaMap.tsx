"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { cardData } from "@/data/card";
import { UI } from "@/data/ui";
import { useMapLibre } from "@/lib/useMapLibre";
import { withBasePath } from "@/lib/assetPath";
import { MapAttribution } from "./MapAttribution";

const ZOOM = 16;
const POS = cardData.location.coords ?? { lat: 40.8396482, lng: 29.2959073 };

/** MNS konum işaretçisi: altın amblemli koyu rozet, sivri uç tam konumu gösterir; yanında firma etiketi */
function createPin(pinSub: string): HTMLElement {
  const el = document.createElement("div");
  el.className = "ct-omap__pin";
  el.innerHTML =
    '<span class="ct-omap__pulse" aria-hidden="true"></span>' +
    '<span class="ct-omap__badge" aria-hidden="true"><img alt="" width="15" height="24" /></span>' +
    '<div class="ct-omap__label"><strong>MNS KAUÇUK</strong><span></span></div>';
  el.querySelector("img")!.setAttribute("src", withBasePath("/assets/logos/mns/mns-emblem-gold.svg"));
  el.querySelector(".ct-omap__label span")!.textContent = pinSub;
  return el;
}

export function TuzlaMap({
  locale,
  directionsUrl,
}: {
  locale: Locale;
  directionsUrl: string;
}) {
  const copy = UI[locale].map;
  const containerRef = useRef<HTMLDivElement>(null);
  const { mapRef } = useMapLibre(containerRef, {
    center: POS,
    zoom: ZOOM,
    locale,
    createMarker: () => createPin(copy.pinSub),
    padding: { right: 220, top: 40 },
  });

  const zoomBy = (d: number) => mapRef.current?.easeTo({ zoom: mapRef.current.getZoom() + d });
  const recenter = () => mapRef.current?.easeTo({ center: [POS.lng, POS.lat], zoom: ZOOM });

  return (
    <div className="ct-omap" role="region" aria-label={copy.regionLabel}>
      <div ref={containerRef} className="ct-omap__canvas" />

      <div className="ct-omap__controls">
        <button type="button" className="ct-omap__btn" aria-label={copy.zoomIn} onClick={() => zoomBy(1)}>
          +
        </button>
        <button type="button" className="ct-omap__btn" aria-label={copy.zoomOut} onClick={() => zoomBy(-1)}>
          −
        </button>
        <button
          type="button"
          className="ct-omap__btn ct-omap__btn--reset"
          aria-label={copy.recenter}
          title={copy.recenter}
          onClick={recenter}
        >
          ⌖
        </button>
      </div>

      <div className="ct-omap__foot">
        <span className="ct-omap__coords mono">
          {POS.lat.toFixed(4)}° N · {POS.lng.toFixed(4)}° E
        </span>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="ct-omap__dir mono">
          {copy.directions} →
        </a>
      </div>

      <MapAttribution className="ct-omap__attr" />
    </div>
  );
}
