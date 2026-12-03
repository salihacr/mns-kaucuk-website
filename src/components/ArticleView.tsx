"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LOCALE_META, type Locale } from "@/i18n/config";
import {
  ARTICLE_IDS,
  getArticlePath,
  getHomePath,
  type ArticleId,
} from "@/i18n/routes";
import { ARTICLES } from "@/data/articles";
import { TRANSLATIONS } from "@/data/translations";
import { BASE_PATH } from "@/lib/assetPath";
import { LinkChainIcon, LinkedInIcon, MailIcon } from "./Icons";

interface ArticleViewProps {
  locale: Locale;
  articleId: ArticleId;
}

export function ArticleProgressBar() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prose = document.querySelector<HTMLElement>(".prose");
    const bar = barRef.current;
    if (!prose || !bar) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = prose.getBoundingClientRect();
      const total = Math.max(1, prose.offsetHeight - window.innerHeight * 0.6);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.2);
      bar.style.transform = `scaleX(${Math.min(1, passed / total).toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="read-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}

export function ArticleView({ locale, articleId }: ArticleViewProps) {
  const article = ARTICLES[articleId][locale];
  const { articleUi, common, meta } = TRANSLATIONS[locale];
  const proseRef = useRef<HTMLDivElement>(null);

  const [shareUrl, setShareUrl] = useState("");
  const [copiedId, setCopiedId] = useState<"top" | "bottom" | null>(null);

  useEffect(() => {
    setShareUrl(window.location.href.split("#")[0]);
  }, []);

  useEffect(() => {
    const prose = proseRef.current;
    if (!prose) return;
    prose.querySelectorAll("table").forEach((tbl) => {
      if (tbl.parentElement?.classList.contains("prose-table-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "prose-table-wrap";
      wrap.setAttribute("tabindex", "0");
      tbl.parentNode?.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });
  }, [article.bodyHtml]);

  const formattedDate = (() => {
    const d = new Date(`${article.datePublished}T00:00:00`);
    if (Number.isNaN(d.getTime())) return article.datePublished;
    return new Intl.DateTimeFormat(LOCALE_META[locale].intlLocale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
  })();

  const linkedinHref = shareUrl
    ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        shareUrl
      )}`
    : "#";
  const mailHref = shareUrl
    ? `mailto:?subject=${encodeURIComponent(
        article.title
      )}&body=${encodeURIComponent(`${article.title}\n${shareUrl}`)}`
    : "#";

  const handleCopy = async (which: "top" | "bottom") => {
    const url = shareUrl || window.location.href.split("#")[0];
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch {
      // fallback below
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        // ignore
      }
      ta.remove();
    }
    if (ok) {
      setCopiedId(which);
      setTimeout(() => setCopiedId((cur) => (cur === which ? null : cur)), 2200);
    }
  };

  const relatedIds = ARTICLE_IDS.filter((id) => id !== articleId);
  const homeHref = getHomePath(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    inLanguage: locale,
    datePublished: article.datePublished,
    author: { "@type": "Organization", name: meta.siteName },
    publisher: { "@type": "Organization", name: meta.siteName },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="post-hero">
        <div className="post-hero__inner">
          <nav className="crumbs mono" aria-label="Breadcrumb">
            <Link href={homeHref}>{common.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`${homeHref}#makaleler`}>{articleUi.crumbBlog}</Link>
            <span aria-hidden="true">/</span>
            <span className="crumbs__cat">{article.category}</span>
          </nav>

          <h1 id="post-title" lang={locale}>
            {article.title}
          </h1>
          <p className="post-lead" lang={locale}>
            {article.lead}
          </p>

          <div className="post-meta">
            <div className="post-meta__info">
              <span className="post-meta__author">{article.author}</span>
              <span className="post-meta__dot" aria-hidden="true">
                ·
              </span>
              <time dateTime={article.datePublished}>{formattedDate}</time>
              <span className="post-meta__dot" aria-hidden="true">
                ·
              </span>
              <span>
                <span>{article.readMinutes}</span>{" "}
                <span>{articleUi.minutes}</span>
              </span>
            </div>
            <div className="share share--dark">
              <a
                className="share__btn"
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={articleUi.shareLinkedinAria}
              >
                <LinkedInIcon />
              </a>
              <a
                className="share__btn"
                href={mailHref}
                aria-label={articleUi.shareMailAria}
              >
                <MailIcon />
              </a>
              <button
                type="button"
                className={`share__btn${copiedId === "top" ? " is-copied" : ""}`}
                aria-label={articleUi.shareCopyAria}
                onClick={() => handleCopy("top")}
              >
                <LinkChainIcon />
                <span className="share__ok mono">{articleUi.copied}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <article className="post-article" lang={locale}>
        <div
          className="prose"
          ref={proseRef}
          dangerouslySetInnerHTML={{
            __html: BASE_PATH
              ? article.bodyHtml.replace(/href="\//g, `href="${BASE_PATH}/`)
              : article.bodyHtml,
          }}
        />

        <footer className="post-foot">
          <div className="tags" aria-label={articleUi.tagsAriaLabel}>
            {article.tags.map((tag) => (
              <span key={tag} className="tag mono">
                {tag}
              </span>
            ))}
          </div>
          <div className="share">
            <span className="mono">{articleUi.share}</span>
            <a
              className="share__btn"
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={articleUi.shareLinkedinAria}
            >
              <LinkedInIcon />
            </a>
            <a
              className="share__btn"
              href={mailHref}
              aria-label={articleUi.shareMailAria}
            >
              <MailIcon />
            </a>
            <button
              type="button"
              className={`share__btn${
                copiedId === "bottom" ? " is-copied" : ""
              }`}
              aria-label={articleUi.shareCopyAria}
              onClick={() => handleCopy("bottom")}
            >
              <LinkChainIcon />
              <span className="share__ok mono">{articleUi.copied}</span>
            </button>
          </div>
        </footer>
      </article>

      <section className="post-more" aria-labelledby="more-h2">
        <div className="wrap">
          <div className="post-more__head">
            <h2 id="more-h2" className="sec-h2">
              {articleUi.moreLead}
              <strong>{articleUi.moreStrong}</strong>
            </h2>
            <Link
              href={`${homeHref}#makaleler`}
              className="post-more__all mono"
            >
              {articleUi.moreAll}
            </Link>
          </div>
          <div className="more-grid" lang={locale}>
            {relatedIds.map((id) => {
              const rel = ARTICLES[id][locale];
              return (
                <Link
                  key={id}
                  className="more-card"
                  href={getArticlePath(locale, id)}
                >
                  <h3>{rel.title}</h3>
                  <p>{rel.lead}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
