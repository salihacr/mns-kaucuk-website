import type { Metadata } from "next";
import { getHomeAlternates } from "@/i18n/routes";
import { BASE_PATH, withBasePath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "MNS Kauçuk ve Makina | Özel Elastomer & Kauçuk Parça Üretimi",
  alternates: {
    canonical: withBasePath("/tr/"),
    languages: getHomeAlternates(),
  },
};

export default function RootRedirectPage() {
  const trHref = withBasePath("/tr/");
  const redirectScript = `
    (function () {
      var lang = 'tr';
      try {
        var saved = localStorage.getItem('mns_v1_lang');
        if (saved === 'en' || saved === 'de' || saved === 'tr') lang = saved;
      } catch (_) {}
      window.location.replace(${JSON.stringify(BASE_PATH)} + '/' + lang + '/' + (window.location.hash || ''));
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
        <meta httpEquiv="refresh" content={`0; url=${trHref}`} />
      </noscript>
      <p>
        <a href={trHref} style={{ color: "#BE9842" }}>
          MNS Kauçuk → /tr/
        </a>
      </p>
    </div>
  );
}
