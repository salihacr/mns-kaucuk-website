/**
 * Bileşenlerde kullanılan kısa arayüz metinleri (TR / EN / DE).
 * Uzun sayfa içerikleri translations.ts, ürünler products.ts, yasal metinler legal.ts içindedir.
 */
import type { Locale } from "@/i18n/config";

export interface UiDictionary {
  nav: { articles: string; privacy: string; imprint: string };
  footerLegal: string;
  productBadge: string;
  productCount: string;
  productsHeading: string;
  watermarks: { engineering: string; certs: string };
  whatsapp: { aria: string; prefill: string };
  map: {
    regionLabel: string;
    pinSub: string;
    zoomIn: string;
    zoomOut: string;
    recenter: string;
    directions: string;
  };
  form: {
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
    errConsent: string;
    notice: string;
  };
  notFound: { kicker: string; title: string; text: string; home: string };
  articlesPage: {
    title: string;
    description: string;
    h1Lead: string;
    h1Strong: string;
    lead: string;
  };
  legalUpdated: string;
  cookies: {
    title: string;
    textBefore: string;
    reject: string;
    textMid: string;
    policy: string;
    textAfter: string;
    accept: string;
    settings: string;
    stateGranted: string;
    stateDenied: string;
  };
}

export const UI: Record<Locale, UiDictionary> = {
  tr: {
    nav: { articles: "Blog", privacy: "Gizlilik ve KVKK", imprint: "Künye" },
    footerLegal: "Yasal",
    productBadge: "Size Özel Çözümler",
    productCount: "ürün grubu",
    productsHeading: "Ürün grupları",
    watermarks: { engineering: "MÜHENDİSLİK", certs: "SERTİFİKALAR" },
    whatsapp: {
      aria: "WhatsApp ile iletişime geçin",
      prefill: "Merhaba, MNS Kauçuk web sitesinden ulaşıyorum.",
    },
    map: {
      regionLabel: "MNS Kauçuk konum haritası",
      pinSub: "Tuzla Gemi Yan San. Sit. F-Blok No:32",
      zoomIn: "Yakınlaştır",
      zoomOut: "Uzaklaştır",
      recenter: "Konuma dön",
      directions: "Yol Tarifi",
    },
    form: {
      consentBefore: "",
      consentLink: "Aydınlatma Metni",
      consentAfter:
        "'ni okudum. Talebimin iletilmesi için form içeriğinin yurt dışındaki form hizmeti sağlayıcısı aracılığıyla aktarılmasına açık rıza veriyorum. (Onay vermek istemezseniz bize e-posta veya telefonla ulaşabilirsiniz.)",
      errConsent:
        "Formla göndermek için onay kutusunu işaretleyin ya da bize doğrudan e-posta gönderin.",
      notice: "Kişisel verilerinizin nasıl işlendiğini öğrenmek için",
    },
    notFound: {
      kicker: "HATA 404",
      title: "Aradığınız sayfa bulunamadı.",
      text: "Bağlantı eski ya da hatalı olabilir. Ana sayfadan devam edebilir, ürünlerimize göz atabilir veya bize doğrudan yazabilirsiniz.",
      home: "Ana Sayfaya Dön",
    },
    articlesPage: {
      title: "Blog ve Teknik Notlar | MNS Kauçuk ve Makina",
      description:
        "Elastomer seçimi, tersine mühendislik, kalıp toleransı ve ölçüm doğrulaması üzerine teknik blog yazıları.",
      h1Lead: "Blog ve ",
      h1Strong: "Teknik Notlar.",
      lead: "Malzeme seçimi, tersine mühendislik, kalıp toleransı ve ölçüm doğrulaması üzerine sahadan teknik paylaşımlar.",
    },
    legalUpdated: "Son güncelleme",
    cookies: {
      title: "Çerez Tercihi",
      textBefore: "Size daha iyi bir deneyim sunmak için anonim ziyaret istatistikleri kullanıyoruz. Dilerseniz ",
      reject: "reddedebilir",
      textMid: " veya ",
      policy: "ayrıntıları inceleyebilirsiniz",
      textAfter: ".",
      accept: "Kabul Et",
      settings: "Çerez tercihleri",
      stateGranted: "Şu anki tercihiniz: kabul edildi.",
      stateDenied: "Şu anki tercihiniz: reddedildi.",
    },
  },
  en: {
    nav: { articles: "Blog", privacy: "Privacy", imprint: "Imprint" },
    footerLegal: "Legal",
    productBadge: "Tailored Solutions",
    productCount: "product lines",
    productsHeading: "Product lines",
    watermarks: { engineering: "ENGINEERING", certs: "CERTIFICATIONS" },
    whatsapp: {
      aria: "Contact us on WhatsApp",
      prefill: "Hello, I am reaching out from the MNS Kauçuk website.",
    },
    map: {
      regionLabel: "MNS Kauçuk location map",
      pinSub: "Tuzla Shipyard Ind. Zone, F-Block No:32",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      recenter: "Recenter map",
      directions: "Directions",
    },
    form: {
      consentBefore: "I have read the ",
      consentLink: "Privacy Policy",
      consentAfter:
        " and consent to my message being delivered through a form service provider located abroad. (If you prefer not to consent, email or call us directly.)",
      errConsent:
        "Please tick the consent box to send the form, or email us directly.",
      notice: "To learn how we process your personal data, see our",
    },
    notFound: {
      kicker: "ERROR 404",
      title: "The page you are looking for could not be found.",
      text: "The link may be outdated or mistyped. Continue from the home page, browse our products, or contact us directly.",
      home: "Back to Home",
    },
    articlesPage: {
      title: "Blog & Technical Notes | MNS Kauçuk ve Makina",
      description:
        "Technical blog posts on elastomer selection, reverse engineering, mold tolerances and dimensional metrology.",
      h1Lead: "Blog & ",
      h1Strong: "Technical Notes.",
      lead: "Field engineering insights on compound selection, reverse engineering, mold tolerances, and dimensional metrology.",
    },
    legalUpdated: "Last updated",
    cookies: {
      title: "Cookie Preferences",
      textBefore: "We use anonymous visit statistics to improve your experience. You can ",
      reject: "decline",
      textMid: " or ",
      policy: "review the details",
      textAfter: " at any time.",
      accept: "Accept",
      settings: "Cookie settings",
      stateGranted: "Your current choice: accepted.",
      stateDenied: "Your current choice: declined.",
    },
  },
  de: {
    nav: { articles: "Blog", privacy: "Datenschutz", imprint: "Impressum" },
    footerLegal: "Rechtliches",
    productBadge: "Maßgeschneidert",
    productCount: "Produktgruppen",
    productsHeading: "Produktgruppen",
    watermarks: { engineering: "TECHNIK", certs: "ZERTIFIKATE" },
    whatsapp: {
      aria: "Kontakt per WhatsApp",
      prefill: "Hallo, ich melde mich über die MNS Kauçuk Website.",
    },
    map: {
      regionLabel: "Standortkarte MNS Kauçuk",
      pinSub: "Tuzla Werft-Industriegebiet, F-Block Nr. 32",
      zoomIn: "Vergrößern",
      zoomOut: "Verkleinern",
      recenter: "Zentrieren",
      directions: "Route",
    },
    form: {
      consentBefore: "Ich habe die ",
      consentLink: "Datenschutzerklärung",
      consentAfter:
        " gelesen und willige ein, dass meine Nachricht über einen Formular-Dienst mit Servern im Ausland übermittelt wird. (Ohne Einwilligung erreichen Sie uns direkt per E-Mail oder Telefon.)",
      errConsent:
        "Bitte setzen Sie das Häkchen zur Einwilligung oder schreiben Sie uns direkt per E-Mail.",
      notice: "Informationen zur Verarbeitung Ihrer Daten finden Sie in unserer",
    },
    notFound: {
      kicker: "FEHLER 404",
      title: "Die gesuchte Seite wurde nicht gefunden.",
      text: "Der Link ist möglicherweise veraltet oder fehlerhaft. Fahren Sie auf der Startseite fort, sehen Sie sich unsere Produkte an oder kontaktieren Sie uns direkt.",
      home: "Zur Startseite",
    },
    articlesPage: {
      title: "Blog & Technik-Notizen | MNS Kauçuk ve Makina",
      description:
        "Blogbeiträge zu Werkstoffwahl, Reverse Engineering, Formtoleranzen und Koordinatenmesstechnik.",
      h1Lead: "Blog & ",
      h1Strong: "Technik-Notizen.",
      lead: "Praxisnahe Einblicke zu Werkstoffwahl, Reverse Engineering, Formtoleranzen und Koordinatenmesstechnik.",
    },
    legalUpdated: "Stand",
    cookies: {
      title: "Cookie-Einstellungen",
      textBefore: "Wir nutzen anonyme Besuchsstatistiken, um Ihr Erlebnis zu verbessern. Sie können dies ",
      reject: "ablehnen",
      textMid: " oder ",
      policy: "Details ansehen",
      textAfter: ".",
      accept: "Akzeptieren",
      settings: "Cookie-Einstellungen",
      stateGranted: "Ihre aktuelle Wahl: akzeptiert.",
      stateDenied: "Ihre aktuelle Wahl: abgelehnt.",
    },
  },
};
