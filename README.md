# MNS Kauçuk — Web Sitesi

MNS Kauçuk ve Makina'nın **Next.js (App Router) + TypeScript** ile geliştirilmiş, tek kod tabanlı 3 dilli (TR / EN / DE) kurumsal web sitesidir. `output: "export"` ile statik HTML/CSS/JS çıktısı (`out/`) üretir; Cloudflare Pages, Cloudflare R2, Netlify, Vercel veya herhangi bir web sunucusunda yayınlanabilir.

## Proje yapısı

Tüm diller tek bir bileşen ve rota mimarisinden üretilir:

| Yol | Açıklama |
| --- | --- |
| `src/app/[locale]/page.tsx` | Ana sayfa (`/tr/`, `/en/`, `/de/`) |
| `src/app/[locale]/[section]/page.tsx` | Hakkımızda, Ürünler, İletişim (`/tr/hakkimizda/`, `/en/about/`, `/de/ueber-uns/` vb.) |
| `src/app/[locale]/[section]/[slug]/page.tsx` | Teknik makaleler (`/tr/bloglar/...`, `/en/articles/...`, `/de/beitraege/...`) |
| `src/i18n/config.ts`, `src/i18n/routes.ts` | Dil tanımları, yerelleştirilmiş slug haritası ve `hreflang` yardımcıları |
| `src/data/translations.ts`, `src/data/articles.ts`, `src/data/site.ts` | Merkezi TR / EN / DE metinler, makaleler ve ortak sabitler |
| `src/components/` | Ortak bileşenler (Header, Footer, HeroHoneycomb, ProductPortfolio, ProcessSteps, SectorsSection, ContactView, ArticleView vb.) |
| `src/styles/` & `public/assets/` | Ortak stiller ve medya dosyaları |

## Geliştirme & Derleme

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript kontrolü
npm run build      # Statik üretim çıktısı (out/)
```

## Yeni makale ekleme

1. `src/i18n/routes.ts` içindeki `ArticleId` tipi, `ARTICLE_SLUGS` ve `ARTICLE_IDS` listelerine yeni makaleyi ekleyin.
2. `src/data/articles.ts` içine TR / EN / DE içeriğini ekleyin.
3. `npm run build` çalıştırdığınızda 3 dildeki sayfalar, `hreflang` etiketleri ve ana sayfa kartları otomatik üretilir.

## Notlar: Renk temaları

Tasarım sürecinde sitede sağ altta bir **renk paleti seçici** vardı (`palette.js`). Seçici kaldırıldı ve
**Kurumsal Kimlik** teması `style.css` içindeki `:root` değişkenlerine sabitlendi. Diğer temalar ileride
gerekirse diye aşağıda saklanıyor.

### 1. Kurumsal Kimlik — *aktif tema*

Kılavuz renkleri: Kauçuk Siyahı `#17191C` · Altın `#BE9842` · Çelik Grisi `#5E6268` · Kâğıt Beyazı `#F4F4F1`.
Koyu header / hero / footer, açık içerik bölümleri. Değerler `style.css` → `:root`.

### 2. Kurumsal Kimlik · Beyaz (`corporate-light-plain`)

Aynı kılavuz renkleri ve aynı `:root` değişkenleri; farkı koyu bölümlerin (header, hero, sektörler, iletişim bandı,
footer, mobil alt çubuk) Kâğıt Beyazı'na dönmesi. Hero'da fotoğraf yok, düz zemin üzerine peteğe doğru hafif
koyulaşan gradyan ve altın ışıma var. Bölümler Kâğıt Beyazı ile çok hafif Çelik Grisi tonu arasında dönüşümlü.

<details>
<summary>Geri getirmek için CSS</summary>

`<html>` etiketine `data-palette="corporate-light-plain"` ekleyip aşağıdaki bloğu `style.css` sonuna koyun.
Ayrıca dosya sonundaki "kaydırınca beyaz menü" ve "üst iletişim şeridi" kurallarındaki `:root` önekini
`:root:not([data-palette^="corporate-light"])` olarak geri değiştirin (bu kurallar yalnızca koyu temada geçerliydi)
ve `.brand-title svg path { fill: currentColor; }` kuralını beyaz tema için de etkinleştirin.

```css
/* ===== KURUMSAL KİMLİK · BEYAZ: koyu bölümler Kâğıt Beyazı'na döner (yalnızca kılavuz renkleri) ===== */
[data-palette^="corporate-light"] .site-header,
[data-palette^="corporate-light"] .hero,
[data-palette^="corporate-light"] .sectors-dark,
[data-palette^="corporate-light"] .closing-screen,
[data-palette^="corporate-light"] .cta-band,
[data-palette^="corporate-light"] .mns-footer,
[data-palette^="corporate-light"] .m-bar {
  --dark: #F4F4F1; --dark-deep: #F4F4F1; --dark-panel: #F4F4F1; --dark-surface: #F4F4F1;
  --dark-rgb: 244, 244, 241; --dark-deep-rgb: 244, 244, 241; --dark-panel-rgb: 244, 244, 241;
  --white: #17191C; --mist: rgba(23, 25, 28, 0.82); --fog: #5E6268; --steel: rgba(94, 98, 104, 0.35);
}
/* Fotoğraflı ve üst katman öğeler koyu kalır */
[data-palette^="corporate-light"] .comb,
[data-palette^="corporate-light"] .sec-card,
[data-palette^="corporate-light"] .sm-bg,
[data-palette^="corporate-light"] .pm-bg {
  --dark: #17191C; --dark-deep: #17191C; --dark-panel: #17191C; --dark-surface: #17191C;
  --dark-rgb: 23, 25, 28; --dark-deep-rgb: 23, 25, 28; --dark-panel-rgb: 23, 25, 28;
  --white: #F4F4F1; --mist: rgba(244, 244, 241, 0.82); --fog: rgba(244, 244, 241, 0.6); --steel: #5E6268;
}
/* Altın butonlarda yazı her zaman Kauçuk Siyahı */
[data-palette^="corporate-light"] .btn-gold,
[data-palette^="corporate-light"] .btn-gold-lg,
[data-palette^="corporate-light"] .m-bar__cta { color: #17191C; }
/* Beyaz saydam çizgiler açık zeminde Çelik Grisi saydamına */
[data-palette^="corporate-light"] .site-header.is-scrolled { border-bottom-color: rgba(94, 98, 104, 0.2); box-shadow: 0 8px 24px rgba(23, 25, 28, 0.08); }
[data-palette^="corporate-light"] .lang-trigger { border-color: rgba(94, 98, 104, 0.35); }
[data-palette^="corporate-light"] .lang-trigger:hover,
[data-palette^="corporate-light"] .lang-dd.is-open .lang-trigger { background: rgba(94, 98, 104, 0.08); }
[data-palette^="corporate-light"] .lang-opt:hover { background: rgba(94, 98, 104, 0.1); }
[data-palette^="corporate-light"] .brand-sub { color: #5E6268; }
[data-palette^="corporate-light"] .hero .bg img { filter: saturate(0.35) brightness(1.08) contrast(0.95); }
[data-palette^="corporate-light"] .hero h1, [data-palette^="corporate-light"] .hero-lead { text-shadow: none; }
[data-palette^="corporate-light"] .cta-contact { border-top-color: rgba(94, 98, 104, 0.25); }
[data-palette^="corporate-light"] .cta-line { border-bottom-color: rgba(94, 98, 104, 0.2); }
[data-palette^="corporate-light"] .mns-footer { border-top: 1px solid rgba(94, 98, 104, 0.2); }
[data-palette^="corporate-light"] .mns-footer__bottom { border-top-color: rgba(94, 98, 104, 0.2); }
[data-palette^="corporate-light"] .car-dots--dark button { background: rgba(94, 98, 104, 0.3); }
[data-palette^="corporate-light"] .car-dots--dark button.is-active { background: #BE9842; }
[data-palette^="corporate-light"] .ha-secondary { border-color: rgba(94, 98, 104, 0.35); background: transparent; }
[data-palette^="corporate-light"] .m-bar { border-color: rgba(94, 98, 104, 0.2); box-shadow: 0 14px 36px rgba(23, 25, 28, 0.14); }
[data-palette^="corporate-light"] .m-bar__item { background: rgba(94, 98, 104, 0.08); }
[data-palette^="corporate-light"] .nav-bar.open .nav-links li { border-bottom-color: rgba(94, 98, 104, 0.2); }
[data-palette^="corporate-light"] .site-header:has(.nav-bar.open) { border-bottom-color: rgba(94, 98, 104, 0.2) !important; }
[data-palette^="corporate-light"] .sectors-dark { border-top: 1px solid rgba(94, 98, 104, 0.15); border-bottom: 1px solid rgba(94, 98, 104, 0.15); }
[data-palette^="corporate-light"] .top-ribbon { --white: #F4F4F1; border-bottom-color: rgba(94, 98, 104, 0.2); }
[data-palette^="corporate-light"] .gh--f { background: rgba(94, 98, 104, 0.06); }
[data-palette^="corporate-light"] .gh .hx-ring { stroke: rgba(94, 98, 104, 0.18); }
/* Beyaz kurumsal: hero fotoğrafı daha görünür — sol tarafta metin için perde, sağa doğru açılır */
[data-palette^="corporate-light"] .hero .bg img { filter: saturate(0.5) brightness(1.02) contrast(1); }
[data-palette^="corporate-light"] .hero__shade {
  background:
    linear-gradient(90deg, rgba(244, 244, 241, 0.84) 0%, rgba(244, 244, 241, 0.68) 38%, rgba(244, 244, 241, 0.3) 60%, rgba(244, 244, 241, 0.1) 100%),
    linear-gradient(180deg, rgba(244, 244, 241, 0.5) 0%, rgba(244, 244, 241, 0) 22%),
    linear-gradient(0deg, rgba(244, 244, 241, 0.6) 0%, rgba(244, 244, 241, 0) 26%);
}
/* Beyaz kurumsal: logoda amblem altın, yazılar Kauçuk Siyahı */
[data-palette^="corporate-light"] .brand-title { color: #17191C; }
[data-palette^="corporate-light"] .brand-sub { color: #17191C; }

/* Beyaz kurumsal: menü fotoğrafın üstünde de net okunsun — her zaman açık buzlu zemin, koyu yazılar */
[data-palette^="corporate-light"] .site-header,
[data-palette^="corporate-light"] .site-header.is-scrolled {
  background: rgba(244, 244, 241, 0.92);
  -webkit-backdrop-filter: blur(14px) saturate(1.1); backdrop-filter: blur(14px) saturate(1.1);
  border-bottom: 1px solid rgba(94, 98, 104, 0.18);
}
[data-palette^="corporate-light"] .site-header.is-scrolled { box-shadow: 0 8px 24px rgba(23, 25, 28, 0.08); }
[data-palette^="corporate-light"] .nav-links { color: #17191C; }
[data-palette^="corporate-light"] .nav-links a:hover { color: #BE9842; }
[data-palette^="corporate-light"] .lang-trigger { color: #17191C; }

/* KURUMSAL KİMLİK · BEYAZ SADE: hero'da arka plan fotoğrafı yok — düz Kâğıt Beyazı */
[data-palette="corporate-light-plain"] .hero__bg,
[data-palette="corporate-light-plain"] .hero__shade { display: none; }
[data-palette="corporate-light-plain"] .hero { background: #F4F4F1; }
[data-palette="corporate-light-plain"] .site-header,
[data-palette="corporate-light-plain"] .site-header.is-scrolled { background: rgba(244, 244, 241, 0.94); }
/* Beyaz Sade: sayfa başında menü hero ile bütün (şeffaf, çizgisiz); kaydırınca buzlu zemin geri gelir */
[data-palette="corporate-light-plain"] .site-header:not(.is-scrolled) {
  background: transparent;
  -webkit-backdrop-filter: none; backdrop-filter: none;
  border-bottom-color: transparent;
}
[data-palette="corporate-light-plain"] .site-header:not(.is-scrolled) .top-ribbon { background: transparent; border-bottom-color: rgba(94, 98, 104, 0.14); }

/* Beyaz kurumsal temalar: bölümler arası ritim — Kâğıt Beyazı ile Çelik Grisi'nin çok hafif tonu dönüşümlü,
   aralarında ince Çelik Grisi çizgi (yalnızca kılavuz renkleri) */
[data-palette^="corporate-light"] {
  --kk-tint: linear-gradient(rgba(94, 98, 104, 0.07), rgba(94, 98, 104, 0.07)), #F4F4F1;
  --kk-rule: 1px solid rgba(94, 98, 104, 0.16);
}
[data-palette^="corporate-light"] #urunler,
[data-palette^="corporate-light"] #sektorler,
[data-palette^="corporate-light"] #makaleler,
[data-palette^="corporate-light"] .mns-footer { background: var(--kk-tint); }
[data-palette^="corporate-light"] #surec,
[data-palette^="corporate-light"] #referanslar,
[data-palette^="corporate-light"] #iletisim { background: #F4F4F1; }
[data-palette^="corporate-light"] #urunler,
[data-palette^="corporate-light"] #surec,
[data-palette^="corporate-light"] #sektorler,
[data-palette^="corporate-light"] #referanslar,
[data-palette^="corporate-light"] #makaleler,
[data-palette^="corporate-light"] #iletisim,
[data-palette^="corporate-light"] .mns-footer { border-top: var(--kk-rule); border-bottom: 0; }
/* Kayan logo bandının kenar karartması zemine uysun */
[data-palette^="corporate-light"] .co-ref-row { -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }

/* Beyaz temalar: hero zemini peteğe doğru hafif koyulaşan gradyan + peteğin arkasında altın ışıma,
   arka plandaki boş petek çizgileri biraz daha belirgin (yalnızca kılavuz renkleri) */
[data-palette="corporate-light-plain"] .hero {
  background:
    radial-gradient(34% 48% at 74% 52%, rgba(190, 152, 66, 0.14), transparent 72%),
    linear-gradient(90deg, rgba(94, 98, 104, 0) 0%, rgba(94, 98, 104, 0) 34%, rgba(94, 98, 104, 0.10) 62%, rgba(94, 98, 104, 0.20) 100%),
    #F4F4F1;
}
[data-palette="corporate-light-plain"] .gh .hx-ring { stroke: rgba(94, 98, 104, 0.3); }
[data-palette="corporate-light-plain"] .gh--f { background: rgba(94, 98, 104, 0.09); }
[data-palette="corporate-light-plain"] .comb { filter: drop-shadow(0 18px 34px rgba(23, 25, 28, 0.28)); }
```

</details>

### 3. Midnight & Champagne Gold (`midnight`)

Lacivert-antrasit zemin, şampanya altını vurgu. Kılavuz dışı alternatif.

<details>
<summary>Değişkenler</summary>

Geri getirmek için `style.css` → `:root` içindeki karşılıklarıyla değiştirin. Logo gradyanı (`#mnsGoldGrad`)
durakları: `#988052`, `#C6A66B`, `#D9C39C`, `#C6A66B`, `#AA8F5C`.

```css
:root {
  --dark: #172638;
  --dark-deep: #101B27;
  --dark-panel: #243243;
  --dark-surface: #172638;
  --steel: #374454;
  --ink: #172638;
  --dark-rgb: 23, 38, 56;
  --dark-deep-rgb: 16, 27, 39;
  --dark-panel-rgb: 36, 50, 67;
  --white: #FFFFFF;
  --paper: #FFFFFF;
  --ink-body: #324253;
  --ink-muted: #5C6C7B;
  --fog: #8F9CA8;
  --mist: #C4CBD1;
  --bg-soft: #F1F3F3;
  --bg-line: #D8DCDF;
  --gold: #C6A66B;
  --gold-rgb: 198, 166, 107;
  --gold-hover: #D1B889;
  --gold-text: #796541;
  --gold-tint: #F8F4ED;
  --gold-line: #E5D7BC;
  --gold-metal: linear-gradient(140deg, #988052 0%, #C6A66B 25%, #D9C39C 50%, #C6A66B 75%, #AA8F5C 100%);
}
```

Not: Kurumsal temaya özgü bazı ince ayarlar (ürün fotoğraflarında `mix-blend-mode: multiply`, Çelik Grisi kart
kenarlıkları) artık koşulsuz uygulanıyor; bu tema geri getirilirse gözden geçirilmeli.

</details>

## Dijital Kartvizit (`/kartvizit/`)

Kartvizitteki QR kodun açtığı sayfa. Sitenin menü/alt bilgisinden bağımsızdır, dil klasörlerinin dışında durur.

| Ne değişecek? | Nereden? |
|---|---|
| Telefonlar, e-posta | `src/data/site.ts` → `SITE_CONTACT` (site ile ortak) |
| Ad soyad, unvan | `src/data/card.ts` → `person` |
| Şirket adı, kısa tanıtım | `src/data/card.ts` → `company` |
| Web adresi, WhatsApp mesajı | `src/data/card.ts` → `contact` |
| Adres, harita koordinatı | `src/data/card.ts` → `location` (`coords` girilirse iğne binaya tam oturur) |

Dosyalar: `src/app/kartvizit/page.tsx` (sayfa + meta), `src/components/card/` (görünüm ve etkileşimler), `src/lib/card.ts` (link ve rehber kaydı üretimi), `src/styles/kartvizit.css` (yalnızca bu sayfanın stili).

## İletişim formu

Form, statik sitede çalışabilmesi için [Web3Forms](https://web3forms.com) üzerinden gönderilir.
web3forms.com'da `info@mnskaucuk.com` adresiyle ücretsiz bir erişim anahtarı (Access Key) alın ve
GitHub'da repo Settings → Secrets and variables → Actions → Variables altına `WEB3FORMS_KEY`
adıyla ekleyin (iş akışı bunu `NEXT_PUBLIC_WEB3FORMS_KEY` olarak derlemeye verir) ya da doğrudan `src/data/site.ts` →
`SITE_CONTACT.web3formsKey` alanına yazın. Anahtar gizli değildir. Anahtar yoksa form, ziyaretçinin
e-posta uygulamasında hazır bir mesaj açar ve "Mesajı kopyala" seçeneği sunar.

## Fontlar

Agency FB (logo yazısı ve filigranlar) `src/fonts/agency-fb-bold.ttf` içinde durur ve
`src/app/layout.tsx` içinde `next/font/local` ile yüklenir; CSS'te `var(--font-agency)` olarak kullanılır.
Diğer yerel fontlar `public/assets/fonts/` altındadır.
