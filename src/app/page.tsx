import type { Metadata } from "next";
import { getHomeAlternates } from "@/i18n/routes";

export const metadata: Metadata = {
  title: "MNS Kauçuk ve Makina | Özel Elastomer & Kauçuk Parça Üretimi",
  alternates: {
    canonical: "/tr/",
    languages: getHomeAlternates(),
  },
};

export default function RootRedirectPage() {
  const redirectScript = `
    (function () {
      var lang = 'tr';
      try {
        var saved = localStorage.getItem('mns_v1_lang');
        if (saved === 'en' || saved === 'de' || saved === 'tr') lang = saved;
      } catch (_) {}
      window.location.replace('/' + lang + '/' + (window.location.hash || ''));
    })();
  `;

  return (
    <div
      style={{
        margin: 0,
        background: "#17191C",
        color: "#F4F4F1",
        fontFamily: "sans-serif",
        display: "grid",
        placeItems: "center",
        minHeight: "100vh",
      }}
    >
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/tr/" />
      </noscript>
      <p>
        <a href="/tr/" style={{ color: "#BE9842" }}>
          MNS Kauçuk → /tr/
        </a>
      </p>
    </div>
  );
}
