"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { getHomePath } from "@/i18n/routes";
import { SITE_CONTACT } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { TuzlaMap } from "./TuzlaMap";

const MAP_LAT = 40.8396482;
const MAP_LNG = 29.2959073;
const OSM_DIRECTIONS_URL = `https://www.openstreetmap.org/?mlat=${MAP_LAT}&mlon=${MAP_LNG}#map=17/${MAP_LAT}/${MAP_LNG}`;

export function ContactView({ locale }: { locale: Locale }) {
  const { contactPage, common } = TRANSLATIONS[locale];

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(contactPage.topics[0].value);
  const [message, setMessage] = useState("");

  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<{ msg: string; isErr: boolean } | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SITE_CONTACT.email;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore fallback error
      }
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const nextInvalid = {
      name: name.trim().length === 0,
      company: company.trim().length === 0,
      email: !emailOk,
      message: message.trim().length === 0,
    };
    setInvalid(nextInvalid);

    if (Object.values(nextInvalid).some(Boolean)) {
      setStatus({ msg: contactPage.errReq, isErr: true });
      return;
    }

    if (SITE_CONTACT.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(SITE_CONTACT.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            company: company.trim(),
            email: email.trim(),
            phone: phone.trim(),
            topic,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setName("");
        setCompany("");
        setEmail("");
        setPhone("");
        setMessage("");
        setStatus({ msg: contactPage.okSent, isErr: false });
      } catch {
        setStatus({ msg: contactPage.okMail, isErr: false });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = `${topic} — ${company.trim()}`;
    const body = [
      `Ad Soyad: ${name.trim()}`,
      `Firma: ${company.trim()}`,
      `E-posta: ${email.trim()}`,
      phone.trim() ? `Telefon: ${phone.trim()}` : null,
      `Konu: ${topic}`,
      "",
      message.trim(),
    ]
      .filter((x): x is string => x !== null)
      .join("\n");

    window.location.href = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus({ msg: contactPage.okMail, isErr: false });
  };

  return (
    <div className="ct-page">
      <section
        id="teklif-formu"
        className="ct-section"
        aria-labelledby="form-h2"
      >
        <div className="wrap">
          <nav className="prd-crumbs mono" aria-label="Breadcrumb">
            <Link href={getHomePath(locale)}>{common.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="prd-crumbs__cur">{contactPage.breadcrumb}</span>
          </nav>

          <div className="ct-grid">
            <div className="ct-form-card">
              <div className="ct-form-head">
                <h1 id="form-h2">{contactPage.formTitle}</h1>
                <p>{contactPage.formSub}</p>
              </div>

            <form
              className="ct-form"
              id="contactForm"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="ct-row-2">
                <label
                  className={`ct-field${invalid.name ? " is-invalid" : ""}`}
                >
                  <span>{contactPage.lblName}</span>
                  <input
                    type="text"
                    id="cfName"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder={contactPage.phName}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label
                  className={`ct-field${invalid.company ? " is-invalid" : ""}`}
                >
                  <span>{contactPage.lblCompany}</span>
                  <input
                    type="text"
                    id="cfCompany"
                    name="company"
                    autoComplete="organization"
                    required
                    placeholder={contactPage.phCompany}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </label>
              </div>

              <div className="ct-row-2">
                <label
                  className={`ct-field${invalid.email ? " is-invalid" : ""}`}
                >
                  <span>{contactPage.lblEmail}</span>
                  <input
                    type="email"
                    id="cfEmail"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder={contactPage.phEmail}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label className="ct-field">
                  <span>{contactPage.lblPhone}</span>
                  <input
                    type="tel"
                    id="cfPhone"
                    name="phone"
                    autoComplete="tel"
                    placeholder={contactPage.phPhone}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
              </div>

              <label className="ct-field">
                <span>{contactPage.lblTopic}</span>
                <select
                  id="cfTopic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {contactPage.topics.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label
                className={`ct-field${invalid.message ? " is-invalid" : ""}`}
              >
                <span>{contactPage.lblMsg}</span>
                <textarea
                  id="cfMsg"
                  name="message"
                  rows={5}
                  required
                  placeholder={contactPage.phMsg}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              <p
                className={`ct-status${status?.isErr ? " is-err" : ""}`}
                id="cfStatus"
                role="status"
                aria-live="polite"
                hidden={!status}
              >
                {status?.msg ?? ""}
              </p>

              <div className="ct-form-foot">
                <span className="ct-sla mono">{contactPage.sla}</span>
                <button
                  type="submit"
                  className="btn-gold-lg"
                  id="cfSubmit"
                  disabled={submitting}
                >
                  {contactPage.submit}
                </button>
              </div>
            </form>
          </div>

          <aside
            className="ct-aside"
            aria-label={contactPage.asideAriaLabel}
          >
            <TuzlaMap locale={locale} directionsUrl={OSM_DIRECTIONS_URL} />

            <div className="ct-meta">
              <div className="ct-meta__addr">
                <address>{common.address}</address>
              </div>

              <dl className="ct-ledger">
                <div className="ct-ledger__row">
                  <dt className="mono">{contactPage.chanMob}</dt>
                  <dd>
                    <a href={SITE_CONTACT.mobileHref}>
                      {SITE_CONTACT.mobileDisplay}
                    </a>
                  </dd>
                </div>
                <div className="ct-ledger__row">
                  <dt className="mono">{contactPage.chanPlant}</dt>
                  <dd>
                    <a href={SITE_CONTACT.landlineHref}>
                      {SITE_CONTACT.landlineDisplay}
                    </a>
                  </dd>
                </div>
                <div className="ct-ledger__row">
                  <dt className="mono">{contactPage.chanMail}</dt>
                  <dd className="ct-ledger__mail">
                    <a href={SITE_CONTACT.emailHref}>{SITE_CONTACT.email}</a>
                    <button
                      type="button"
                      className={`ct-copy mono${copied ? " is-ok" : ""}`}
                      id="copyMailBtn"
                      onClick={handleCopyEmail}
                    >
                      {copied ? contactPage.copied : contactPage.copy}
                    </button>
                  </dd>
                </div>
                <div className="ct-ledger__row">
                  <dt className="mono">{contactPage.hoursK}</dt>
                  <dd>{contactPage.hoursV}</dd>
                </div>
              </dl>
            </div>
          </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
