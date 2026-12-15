"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { Map as MapLibreMap } from "maplibre-gl";
import type { Locale } from "@/i18n/config";
import { withBasePath } from "@/lib/assetPath";

/**
 * OpenFreeMap (https://openfreemap.org) vektör haritası.
 * Kayıt, API anahtarı ve çerez gerektirmez. Kütüphane yalnızca harita olan sayfada,
 * tarayıcıda yüklenir (ilk sayfa yükünü büyütmez).
 */
export const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

/**
 * Positron stilini kurumsal kimliğe uyarlar: Kâğıt Beyazı zemin, Çelik Grisi yazılar,
 * sade yollar; kalabalık yapan etiket ve işaretler gizlenir.
 */
type PaintProp = Parameters<MapLibreMap["setPaintProperty"]>[1];
type PaintValue = Parameters<MapLibreMap["setPaintProperty"]>[2];

const BRAND_PAINT: Record<string, Partial<Record<PaintProp, PaintValue>>> = {
  background: { "background-color": "#F4F4F1" },
  landuse_residential: { "fill-color": "#EFEEEA" },
  park: { "fill-color": "#E6E9E2" },
  landcover_wood: { "fill-color": "#E3E6DF" },
  water: { "fill-color": "#D3DADD" },
  waterway: { "line-color": "#D3DADD" },
  building: { "fill-color": "#EAE7E0", "fill-outline-color": "#DEDAD2" },
  highway_path: { "line-color": "#FFFFFF" },
  highway_minor: { "line-color": "#FFFFFF", "line-opacity": 1 },
  highway_major_casing: { "line-color": "rgba(190, 152, 66, 0.45)" },
  highway_major_inner: { "line-color": "#FFFFFF" },
  highway_major_subtle: { "line-color": "#E2DFD9" },
  highway_motorway_casing: { "line-color": "rgba(190, 152, 66, 0.55)" },
  highway_motorway_inner: { "line-color": "#FFFFFF" },
  highway_motorway_bridge_casing: { "line-color": "rgba(190, 152, 66, 0.55)" },
  highway_motorway_bridge_inner: { "line-color": "#FFFFFF" },
  railway: { "line-color": "#DAD7D0" },
  railway_service: { "line-color": "#DAD7D0" },
  railway_transit: { "line-color": "#DAD7D0" },
  "highway-name-minor": { "text-color": "#5E6268", "text-halo-color": "#F4F4F1", "text-halo-width": 1.4, "text-halo-blur": 0 },
  "highway-name-major": { "text-color": "#5E6268", "text-halo-color": "#F4F4F1", "text-halo-width": 1.4, "text-halo-blur": 0 },
  water_name_point_label: { "text-color": "#7C8790", "text-halo-color": "#F4F4F1" },
  water_name_line_label: { "text-color": "#7C8790", "text-halo-color": "#F4F4F1" },
  label_other: { "text-color": "#5E6268", "text-halo-color": "#F4F4F1" },
  label_village: { "text-color": "#17191C", "text-halo-color": "#F4F4F1" },
  label_town: { "text-color": "#17191C", "text-halo-color": "#F4F4F1" },
  label_city: { "text-color": "#17191C", "text-halo-color": "#F4F4F1" },
};
const HIDDEN_LAYERS = [
  "highway-name-path",
  "highway-shield-non-us",
  "highway-shield-us-interstate",
  "road_shield_us",
  "airport",
  "boundary_2",
  "boundary_3",
  "boundary_disputed",
  "railway_dashline",
  "railway_service_dashline",
  "railway_transit_dashline",
];

function applyBrandStyle(map: MapLibreMap) {
  for (const [id, paint] of Object.entries(BRAND_PAINT)) {
    if (!map.getLayer(id)) continue;
    for (const [prop, value] of Object.entries(paint)) {
      try {
        map.setPaintProperty(id, prop as PaintProp, value);
      } catch {
        // stil sürümü değişirse bu ayar atlanır
      }
    }
  }
  for (const id of HIDDEN_LAYERS) {
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", "none");
  }
}

const GESTURE_TEXT: Record<Locale, Record<string, string>> = {
  tr: {
    "CooperativeGesturesHandler.WindowsHelpText": "Haritayı yakınlaştırmak için Ctrl + kaydırma kullanın",
    "CooperativeGesturesHandler.MacHelpText": "Haritayı yakınlaştırmak için ⌘ + kaydırma kullanın",
    "CooperativeGesturesHandler.MobileHelpText": "Haritayı hareket ettirmek için iki parmak kullanın",
  },
  en: {
    "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + scroll to zoom the map",
    "CooperativeGesturesHandler.MacHelpText": "Use ⌘ + scroll to zoom the map",
    "CooperativeGesturesHandler.MobileHelpText": "Use two fingers to move the map",
  },
  de: {
    "CooperativeGesturesHandler.WindowsHelpText": "Zum Zoomen Strg + Scrollen verwenden",
    "CooperativeGesturesHandler.MacHelpText": "Zum Zoomen ⌘ + Scrollen verwenden",
    "CooperativeGesturesHandler.MobileHelpText": "Verschieben Sie die Karte mit zwei Fingern",
  },
};

export function useMapLibre(
  containerRef: RefObject<HTMLDivElement | null>,
  {
    center,
    zoom,
    locale,
    createMarker,
    padding,
  }: {
    center: { lat: number; lng: number };
    zoom: number;
    locale: Locale;
    /** Konum işaretçisi olarak kullanılacak HTML öğesini üretir */
    createMarker: () => HTMLElement;
    /** Konumu ortadan kaydırmak için kenar boşluğu (ör. etiket sağa sığsın diye) */
    padding?: { top?: number; right?: number; bottom?: number; left?: number };
  }
) {
  const mapRef = useRef<MapLibreMap | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let map: MapLibreMap | null = null;
    const el = containerRef.current;
    if (!el) return;

    import("maplibre-gl")
      .then(({ Map, Marker, setWorkerUrl }) => {
        if (cancelled) return;
        // İşçi dosyası scripts/copy-map-worker.mjs ile public/assets/vendor altına kopyalanır
        setWorkerUrl(new URL(withBasePath("/assets/vendor/maplibre-gl-worker.mjs"), window.location.href).href);
        map = new Map({
          container: el,
          style: MAP_STYLE_URL,
          center: [center.lng, center.lat],
          zoom,
          minZoom: 11,
          maxZoom: 18,
          attributionControl: false,
          cooperativeGestures: true,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          locale: GESTURE_TEXT[locale],
        });
        map.touchZoomRotate.disableRotation();
        if (padding) map.setPadding({ top: 0, right: 0, bottom: 0, left: 0, ...padding });
        new Marker({ element: createMarker(), anchor: "center" })
          .setLngLat([center.lng, center.lat])
          .addTo(map);
        map.on("style.load", () => applyBrandStyle(map!));
        map.once("load", () => !cancelled && setReady(true));
        map.on("error", () => !cancelled && setFailed(true));
        mapRef.current = map;
      })
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
    // Harita bir kez kurulur; konum sabittir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { mapRef, ready, failed };
}
