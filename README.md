# MNS Kauçuk — Web Sitesi

MNS Kauçuk ve Makina'nın **Next.js (App Router) + TypeScript** ile geliştirilmiş, tek kod tabanlı 3 dilli (TR / EN / DE) kurumsal web sitesidir. `output: "export"` ile statik HTML/CSS/JS çıktısı (`out/`) üretir. Şu an GitHub Actions ile GitHub Pages'e yayınlanacak şekilde ayarlıdır (`.github/workflows/static.yml`); çıktı herhangi bir statik barındırmada da çalışır.

## Proje yapısı

Tüm diller tek bir bileşen ve rota mimarisinden üretilir:

| Yol | Açıklama |
| --- | --- |
| `src/app/[locale]/page.tsx` | Ana sayfa (`/tr/`, `/en/`, `/de/`) |
| `src/app/[locale]/[section]/page.tsx` | Hakkımızda, Ürünler, İletişim, Makaleler listesi, Gizlilik ve Künye sayfaları |
| `src/app/[locale]/[section]/[slug]/page.tsx` | Makale sayfaları (`/tr/makaleler/...`, `/en/articles/...`, `/de/beitraege/...`) |
| `src/app/not-found.tsx` | Markalı, üç dilli 404 sayfası |
| `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` | `sitemap.xml`, `robots.txt` ve web uygulaması bildirimi |
| `src/i18n/` | Dil tanımları, yerelleştirilmiş adresler, canonical/hreflang yardımcıları |
| `src/data/site.ts` | İletişim bilgileri, **şirket resmî bilgileri (COMPANY)**, site adresi, referans logoları |
| `src/data/products.ts` | Ürün kataloğu (tek kaynak: ana sayfa + Ürünler sayfası) |
| `src/data/translations.ts` | Sayfa metinleri (TR / EN / DE) |
| `src/data/ui.ts` | Bileşenlerdeki kısa arayüz metinleri |
| `src/data/legal.ts` | KVKK / Gizlilik ve Künye / Impressum metinleri |
| `src/data/articles.ts` | Makaleler |
| `src/lib/seo.ts` | Sayfa başlıkları, paylaşım kartları ve schema.org verisi |
| `src/components/`, `src/styles/` | Bileşenler ve stiller |

## Geliştirme & Derleme

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript kontrolü
npm run lint       # ESLint
npm run build      # Statik üretim çıktısı (out/)
```

## Yayın öncesi yapılacaklar

1. `src/data/site.ts` → `COMPANY` içindeki boş alanları doldurun: ticaret sicili, MERSİS no, vergi dairesi ve numarası (varsa posta kodu ve AB KDV no). Künye / Impressum sayfası bu bilgileri gösterir; eksik alanlar derlemede uyarı verir.
2. Site kendi alan adında yayınlanacaksa `NEXT_PUBLIC_SITE_URL` (varsayılan `https://mnskaucuk.com`) doğru olmalı; alt yol olmadan yayınlanacaksa iş akışındaki `NEXT_PUBLIC_BASE_PATH` satırını kaldırın.
3. Barındırma değişirse `COMPANY.hostingProvider` ve gizlilik metnini güncelleyin.
4. Yasal metinleri (`src/data/legal.ts`) bir hukukçuya kontrol ettirin.

## Yeni makale ekleme

1. `src/i18n/routes.ts` içindeki `ArticleId` tipi, `ARTICLE_SLUGS` ve `ARTICLE_IDS` listelerine yeni makaleyi ekleyin.
2. `src/data/articles.ts` içine TR / EN / DE içeriğini ekleyin.
3. `npm run build` çalıştırdığınızda 3 dildeki sayfalar, `hreflang` etiketleri, makale listesi, site haritası ve ana sayfa kartları otomatik üretilir. Okuma süresi metinden hesaplanır.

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

Tüm fontlar kendi sunucumuzdan yüklenir (Google Fonts kullanılmaz):

- Barlow (gövde) ve Barlow Condensed (başlıklar), Instrument Sans (iç sayfa başlıkları), IBM Plex Mono (teknik etiketler): `public/assets/fonts/`, tanımları `src/styles/style.css` başında.
- Agency FB (logo yazısı ve filigranlar): `src/fonts/agency-fb-bold.ttf`, `src/app/layout.tsx` içinde `next/font/local` ile yüklenir; CSS'te `var(--font-agency)`.
  Agency FB ticari bir Microsoft/Monotype fontudur; web'de kullanmak için web lisansı gerekir.

## Harita

İletişim sayfası ve kartvizitteki harita [OpenFreeMap](https://openfreemap.org) (Positron stili) ile
[MapLibre GL JS](https://maplibre.org) kullanır; API anahtarı ve çerez gerektirmez. Kütüphane yalnızca
harita olan sayfada yüklenir. MapLibre'nin işçi dosyası `npm run dev` / `npm run build` öncesinde
`scripts/copy-map-worker.mjs` ile `public/assets/vendor/` altına kopyalanır (git'e eklenmez).
Konum `src/data/card.ts` → `location.coords` alanından gelir.
