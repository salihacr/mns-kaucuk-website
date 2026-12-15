"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import { cardData } from "@/data/card";
import { buildVCard, fullName, slugify } from "@/lib/card";
import { CardIcon } from "./CardIcons";
import { useMapLibre } from "@/lib/useMapLibre";
import { withBasePath } from "@/lib/assetPath";
import { MapAttribution } from "../MapAttribution";

/* ---------- Bildirim (toast) ---------- */
const TOAST_EVENT = "vc-toast";

function toast(message: string) {
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }));
}

export function CardToast() {
  const [msg, setMsg] = useState("");
  const [visible, setVisible] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onToast = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      setVisible(false);
      requestAnimationFrame(() => setVisible(true));
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setVisible(false), 2000);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => window.removeEventListener(TOAST_EVENT, onToast);
  }, []);

  return (
    <div className={`vc-toast${visible ? " is-visible" : ""}`} role="status" aria-live="polite">
      {msg && (
        <>
          <CardIcon.check />
          <span>{msg}</span>
        </>
      )}
    </div>
  );
}

/* ---------- Kopyalama ---------- */
async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      /* aşağıdaki yönteme düş */
    }
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  if (!ok) throw new Error("copy failed");
}

export function CopyButton({
  value,
  toastText,
  ariaLabel,
  label,
  className = "vc-row__btn",
}: {
  value: string;
  toastText: string;
  ariaLabel?: string;
  label?: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  const onClick = async () => {
    try {
      await copyText(value);
      setDone(true);
      toast(toastText);
      window.setTimeout(() => setDone(false), 1800);
    } catch {
      toast("Kopyalanamadı, lütfen elle seçin");
    }
  };
  return (
    <button type="button" className={`${className}${done ? " is-done" : ""}`} onClick={onClick} aria-label={ariaLabel}>
      {done ? <CardIcon.check /> : <CardIcon.copy />}
      {label && <span>{done ? "Kopyalandı" : label}</span>}
    </button>
  );
}

/* ---------- Rehbere ekle (vCard) ---------- */
export function VCardButton() {
  const onClick = () => {
    const blob = new Blob([buildVCard(cardData)], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugify(fullName(cardData))}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast("Kişi kartı hazırlandı");
  };
  return (
    <button type="button" className="vc-action" onClick={onClick}>
      <CardIcon.userPlus />
      Rehbere Ekle
    </button>
  );
}

/* ---------- Paylaş ---------- */
export function ShareButton() {
  const onClick = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${fullName(cardData)} — ${cardData.company.name}`,
          text: `${cardData.person.title}, ${cardData.company.name}`,
          url,
        });
      } catch {
        /* kullanıcı vazgeçti */
      }
      return;
    }
    try {
      await copyText(url);
      toast("Sayfa bağlantısı kopyalandı");
    } catch {
      toast("Bağlantı kopyalanamadı");
    }
  };
  return (
    <button type="button" className="vc-iconbtn" onClick={onClick} aria-label="Kartviziti paylaş">
      <CardIcon.share />
    </button>
  );
}

/* ---------- Harita çerçevesi ---------- */
/* ---------- Harita: OpenFreeMap (MapLibre) ---------- */
export function MapFrame({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = cardData.location.coords ?? { lat: 40.8396482, lng: 29.2959073 };
  const { ready, failed } = useMapLibre(ref, {
    center: pos,
    zoom: cardData.location.zoom,
    locale: "tr",
    createMarker: () => {
      const el = document.createElement("div");
      el.className = "vc-map__pin";
      el.innerHTML = '<span class="vc-map__badge"><img alt="" width="14" height="22" /></span>';
      el.querySelector("img")!.setAttribute("src", withBasePath(cardData.assets.emblem));
      return el;
    },
  });
  return (
    <div className="vc-map__frame" role="region" aria-label={title}>
      {!ready && (
        <span className="vc-map__loading">{failed ? "Harita yüklenemedi" : "Harita yükleniyor…"}</span>
      )}
      <div ref={ref} className="vc-map__canvas" />
      <MapAttribution className="vc-map__attr" />
    </div>
  );
}
