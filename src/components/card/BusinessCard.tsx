import type { CSSProperties } from "react";
import { cardData } from "@/data/card";
import { buildLinks, fullName } from "@/lib/card";
import { withBasePath } from "@/lib/assetPath";
import { CardIcon } from "./CardIcons";
import { CardToast, CopyButton, MapFrame, ShareButton, VCardButton } from "./CardClient";

const reveal = (i: number) => ({ "--i": i }) as CSSProperties;

export default function BusinessCard() {
  const d = cardData;
  const ln = buildLinks(d);
  let i = 0;

  return (
    <main className="vc-stage">
      <article className="vc-card" aria-label="Dijital kartvizit">
        {/* ── Üst bölge: Kimlik ve iletişim ── */}
        <header className="vc-identity" aria-labelledby="vc-name">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="vc-watermark" src={withBasePath(d.assets.watermark)} alt="" aria-hidden="true" />

          <div className="vc-brand">
            <div className="vc-brand__logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="vc-brand__emblem" src={withBasePath(d.assets.emblem)} alt="" width={19} height={30} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="vc-brand__wordmark" src={withBasePath(d.assets.wordmark)} alt={d.company.name} width={68} height={14} />
            </div>
            <ShareButton />
          </div>

          <h1 id="vc-name" className="vc-name vc-reveal" style={reveal(i++)}>
            {fullName(d)}
          </h1>
          <p className="vc-role vc-reveal" style={reveal(i++)}>
            {d.person.title} · {d.company.name}
          </p>
          <hr className="vc-rule vc-reveal" style={reveal(i++)} />
          {d.company.summary && (
            <p className="vc-summary vc-reveal" style={reveal(i++)}>
              {d.company.summary}
            </p>
          )}

          <div className="vc-actions vc-reveal" style={reveal(i++)}>
            <a className="vc-action vc-action--primary" href={ln.tel}>
              <CardIcon.phone />
              Ara
            </a>
            {ln.whatsapp && (
              <a className="vc-action" href={ln.whatsapp} target="_blank" rel="noopener noreferrer">
                <CardIcon.chat />
                WhatsApp
              </a>
            )}
            <VCardButton />
          </div>

          <ul className="vc-list vc-reveal" style={reveal(i++)} aria-label="İletişim bilgileri">
            <li className="vc-row">
              <span className="vc-row__key" aria-hidden="true">T</span>
              <a className="vc-row__val" href={ln.telLandline} aria-label={`Sabit hattı ara: ${d.contact.landline.display}`}>
                {d.contact.landline.display}
                <small>Sabit</small>
              </a>
              <CopyButton value={d.contact.landline.display} toastText="Telefon numarası kopyalandı" ariaLabel="Sabit hat numarasını kopyala" />
            </li>
            <li className="vc-row">
              <span className="vc-row__key" aria-hidden="true">M</span>
              <a className="vc-row__val" href={ln.tel} aria-label={`Cep telefonunu ara: ${d.contact.mobile.display}`}>
                {d.contact.mobile.display}
                <small>Cep</small>
              </a>
              <CopyButton value={d.contact.mobile.display} toastText="Telefon numarası kopyalandı" ariaLabel="Cep telefonu numarasını kopyala" />
            </li>
            <li className="vc-row">
              <span className="vc-row__key" aria-hidden="true">E</span>
              <a className="vc-row__val" href={ln.mail}>
                {d.contact.email}
              </a>
              <CopyButton value={d.contact.email} toastText="E-posta adresi kopyalandı" ariaLabel="E-posta adresini kopyala" />
            </li>
            <li className="vc-row">
              <span className="vc-row__key" aria-hidden="true">W</span>
              <a className="vc-row__val" href={ln.web} target="_blank" rel="noopener noreferrer">
                {ln.webDisplay}
              </a>
              <a className="vc-row__btn" href={ln.web} target="_blank" rel="noopener noreferrer" aria-label="Web sitesini yeni sekmede aç">
                <CardIcon.arrow />
              </a>
            </li>
          </ul>
        </header>

        {/* ── Alt bölge: Konum ve harita ── */}
        <section className="vc-map" aria-labelledby="vc-map-label">
          <h2 id="vc-map-label" className="sr-only">Konum</h2>
          <MapFrame src={ln.mapEmbed} title={`${d.company.name} konumu — harita`} />

          <a className="vc-map__route" href={ln.directions} target="_blank" rel="noopener noreferrer">
            <CardIcon.route />
            Yol Tarifi Al
          </a>

          {/* Adres: üstteki iletişim satırlarıyla aynı yapıda */}
          <div className="vc-map__sheet">
            <span className="vc-map__key" aria-hidden="true">A</span>
            <address className="vc-map__addr">
              {d.location.lines.map((line, idx) => (
                <span key={idx} style={{ display: "block" }}>
                  {line}
                </span>
              ))}
            </address>
            <CopyButton value={ln.addressText} toastText="Adres kopyalandı" ariaLabel="Adresi kopyala" className="vc-row__btn vc-map__copy" />
          </div>
        </section>
      </article>
      <CardToast />
    </main>
  );
}
