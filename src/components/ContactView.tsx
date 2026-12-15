"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { getSectionPath } from "@/i18n/routes";
import { UI } from "@/data/ui";
import { PageHead } from "./PageHead";
import { SITE_CONTACT } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { TRANSLATIONS } from "@/data/translations";
import { TuzlaMap } from "./TuzlaMap";
import { cardData } from "@/data/card";
import { buildLinks } from "@/lib/card";

// Yol tarifi kartvizitle aynı Google Maps bağlantısını kullanır (konum: src/data/card.ts → location)
const DIRECTIONS_URL = buildLinks(cardData).directions;

export function ContactView({ locale }: { locale: Locale }) {
  const { contactPage, common } = TRANSLATIONS[locale];
  const ui = UI[locale];
  const privacyHref = getSectionPath(locale, "privacy");
  const useService = Boolean(SITE_CONTACT.web3formsKey);
  const [consent, setConsent] = useState(false);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(contactPage.topics[0].value);
  const [message, setMessage] = useState("");

  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<{
    msg: string;
    isErr: boolean;
    showCopy: boolean;
  } | null>(null);
  const [botcheck, setBotcheck] = useState(false);
  const [msgCopied, setMsgCopied] = useState(false);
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

  const buildMessage = () => {
    const L = contactPage.mailLabels;
    const subject = `${topic} — ${company.trim()}`;
    const body = [
      `${L.name}: ${name.trim()}`,
      `${L.company}: ${company.trim()}`,
      `${L.email}: ${email.trim()}`,
      phone.trim() ? `${L.phone}: ${phone.trim()}` : null,
      `${L.topic}: ${topic}`,
      "",
      message.trim(),
    ]
      .filter((x): x is string => x !== null)
      .join("\n");
    return { subject, body };
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        // ignore fallback error
      }
      ta.remove();
      return ok;
    }
  };

  const handleCopyMessage = async () => {
    const { subject, body } = buildMessage();
    if (await copyText(`${subject}\n\n${body}`)) {
      setMsgCopied(true);
      setTimeout(() => setMsgCopied(false), 2000);
    }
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
      setStatus({ msg: contactPage.errReq, isErr: true, showCopy: false });
      return;
    }

    if (useService && !consent) {
      setInvalid({ ...nextInvalid, consent: true });
      setStatus({ msg: ui.form.errConsent, isErr: true, showCopy: true });
      return;
    }

    // Bot tuzağı: insanlar bu gizli kutuyu görmez, dolduruluysa gönderme
    if (botcheck) return;

    const { subject, body } = buildMessage();

    if (useService) {
      setSubmitting(true);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: SITE_CONTACT.web3formsKey,
            subject: `[Web] ${subject}`,
            from_name: `${name.trim()} (${company.trim()})`,
            replyto: email.trim(),
            name: name.trim(),
            company: company.trim(),
            email: email.trim(),
            phone: phone.trim(),
            topic,
            message: message.trim(),
            language: locale,
          }),
        });
        const data = (await res.json().catch(() => null)) as
          | { success?: boolean }
          | null;
        if (!res.ok || !data?.success) throw new Error(`HTTP ${res.status}`);
        setName("");
        setCompany("");
        setEmail("");
        setPhone("");
        setMessage("");
        setStatus({ msg: contactPage.okSent, isErr: false, showCopy: false });
        trackEvent("generate_lead", { method: "form", topic });
      } catch {
        setStatus({ msg: contactPage.errSend, isErr: true, showCopy: true });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    window.location.href = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus({ msg: contactPage.okMail, isErr: false, showCopy: true });
    trackEvent("generate_lead", { method: "email_app", topic });
  };

  const filesMailHref = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
    `${contactPage.topics[0].value}${company.trim() ? ` — ${company.trim()}` : ""}`
  )}`;

  return (
    <div className="ct-page">
      <section
        id="teklif-formu"
        className="ct-section"
        aria-labelledby="form-h2"
      >
        <div className="wrap">
          <PageHead
            locale={locale}
            crumbs={[{ label: contactPage.breadcrumb }]}
            titleLead={contactPage.h1Lead}
            titleStrong={contactPage.h1Strong}
            lead={contactPage.lead}
          />

          <div className="ct-grid">
            <div className="ct-form-card">
              <div className="ct-form-head">
                <h2 id="form-h2">{contactPage.formTitle}</h2>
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

              {useService ? (
                <label
                  className={`ct-consent${invalid.consent ? " is-invalid" : ""}`}
                >
                  <input
                    type="checkbox"
                    name="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    {ui.form.consentBefore}
                    <Link href={privacyHref}>{ui.form.consentLink}</Link>
                    {ui.form.consentAfter}
                  </span>
                </label>
              ) : (
                <p className="ct-files">
                  {ui.form.notice}{" "}
                  <Link href={privacyHref}>{ui.nav.privacy}</Link>.
                </p>
              )}

              <p
                className={`ct-status${status?.isErr ? " is-err" : ""}`}
                id="cfStatus"
                role="status"
                aria-live="polite"
                hidden={!status}
              >
                {status?.msg ?? ""}
                {status?.showCopy && (
                  <>
                    {" "}
                    <button
                      type="button"
                      className={`ct-copy mono${msgCopied ? " is-ok" : ""}`}
                      onClick={handleCopyMessage}
                    >
                      {msgCopied ? contactPage.copied : contactPage.copyMsg}
                    </button>
                  </>
                )}
              </p>

              <p className="ct-files">
                {contactPage.filesNote}{" "}
                <a href={filesMailHref}>{contactPage.filesLink} →</a>
              </p>

              <input
                type="checkbox"
                name="botcheck"
                className="ct-botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
              />

              <div className="ct-form-foot">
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
            <TuzlaMap locale={locale} directionsUrl={DIRECTIONS_URL} />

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
