# MNS KAUÇUK VE MAKİNA — MOMENT CREATIVE EDITION
## Görsel Denetim, Tasarım Kararları ve Tamamlama Raporu

**Teslim Klasörü:** `designs/moment-edition/`  
**Bağlayıcı Tasarım Rehberi:** `docs/MOMENT_CREATIVE_SKILL.md`  
**Sayfa Mimarisi:** 7 özgün HTML sayfası + ortak `style.css` ve `main.js` (sıfır harici CSS framework bağımlılığı)

---

## 1. İncelenen Moment Creative Sayfaları ve Müşteri Projeleri

Faz 1 kapsamında `https://momentcreative.com/tr` ana sitesi, portfolyo (`/tr/isler`), stüdyo manifestosu (`/tr/studyo`), endüstriyel/donanım vaka çalışmaları (`/tr/isler/noks-solar`, `/tr/isler/ilos`, `/tr/isler/hefer`, `/tr/isler/dogan-logistic`) ile Moment Creative portfolyo ve referans listesinden **10 canlı müşteri web sitesi** masaüstü (`1440×900`) çözünürlükte yukarıdan aşağıya kaydırılarak, canlı DOM/CSS ölçümleriyle incelendi:

| # | Proje / Alan Adı | Sektör | Gözlem & Tasarım DNA'sı Notu |
| :--- | :--- | :--- | :--- |
| 0 | `momentcreative.com/tr` (+ `/tr/isler`, `/tr/studyo`, `noks-solar`, `ilos`) | Tasarım & Mühendislik Stüdyosu (Bilişim Vadisi, Gebze) | **Birincil referans:** `85px` sabit beyaz header, `border-radius: 0`, `1px` saç kılı ayraçlar (`#e5e5e2`), `8×8px` kare eyebrow işareti, monospace üst etiketler, `01–08` numaralı yatay liste satırları, `#f7f7f5` dönüşümlü zemin, koyu siyah dönüşüm bandı → beyaz çok sütunlu footer. |
| 1 | `hefer.com.tr` | Endüstriyel Fabrika & Depo İnşaatı (Gebze) | **Özgün Moment Creative sanayi üretimi (Next.js + Tailwind v4):** `Barlow Condensed` + `Barlow` + `Mono` tipografi eşleştirmesi, `36–40px` üst bilgi şeridi + `76px` sabit header, `#fbfbfa`/`#f4f5f3`/`#0d2233` yüzey ritmi, `01–05` numaralı hizmet bantları, `cubic-bezier(0.22, 1, 0.36, 1)` geçiş eğrisi. |
| 2 | `organotarim.com.tr` | Tarımsal Biyoteknoloji (Bilişim Vadisi) | Ferah `%5.4` yatay kenar boşlukları, tam ekran atmosferik fotoğraf açılışı, `#f5f1e8`/`#fffdf8` sıcak kâğıt-taş yüzey dengesi, net teknik detay kartları. |
| 3 | `cowealthy.com` | AgriTech IoT Donanım & SaaS | Koyu zemin + yüksek kontrastlı telemetri verileri, sade 5 öğeli üst menü, `TR/EN` seçici. |
| 4 | `saykal.com` | Otomotiv & Mobilite Elektroniği | Koyu mühendislik sunumu, geometrik display tipografi (`Manifold` + `Satoshi`), 1240px ızgara. |
| 5 | `omchain.io` | Blokzincir Altyapısı | Güçlü tipografi ölçeği, yüksek boşluk disiplini, saç kılı yatay blog/haber satırları. |
| 6 | `erkba.com` | Akıllı Sensör Donanımı | `0px` keskin kenarlı butonlar (`--vamtam-border-radius: 0px`), 1280px konteyner, 2×2 ürün sunum ızgarası. |
| 7 | `doganlogistic.com` | Uluslararası Lojistik | Portfolyoda vaka çalışması mevcut; canlı site sonradan Astra/Elementor ile yenilendiği için görsel DNA referansı dışında tutuldu. |
| 8 | `delphisonic.com` | Endüstriyel Kestirimci Bakım | Canlı site Bosa/Elementor şablonuna geçtiği için yalnızca sektörel içerik hiyerarşisi gözlemlendi. |
| 9 | `landfillenerji.com` | Atıktan Enerji & Çevre Mühendisliği | Canlı site İLTAWEB Canvas şablonuyla yenilendiği tespit edilerek Moment Creative DNA'sından ayrıştırıldı. |
| 10 | `demaymotor.com` | Endüstriyel Motor & Pompalar | Canlı site Seed Yazılım şablonuyla yenilendiği tespit edilerek Moment Creative DNA'sından ayrıştırıldı. |

---

## 2. Uygulanan Temel Tasarım Kararları ve Gerekçeleri

1. **İsviçre Mimari Keskinlik (`border-radius: 0`, sıfır yapay gölge):**
   - *Gerekçe:* `momentcreative.com/tr` ve `hefer.com.tr` sitelerinin ortak imzası olan keskin kenarlı, gölgesiz, `1px` saç kılı (`#E2E1DC` / `rgba(255,255,255,0.13)`) çizgilerle kurulan yapı birebir uygulandı. Pill rozetler, glassmorphism ve neon parlamalar sıfırlandı; her bölüm başlığı yalnızca `8×8px` mat altın kare + `IBM Plex Mono` büyük harf etiket ile açıldı.
2. **MNS Renk Kimliği Uyarlaması (Antrasit + Kırık Beyaz / Sıcak Taş + Mat Altın `#C59B27`):**
   - *Gerekçe:* Moment Creative'in `#FFFFFF` ↔ `#F7F7F5` ↔ `#000000` + tek vurgu rengi (`#D20000`) sistemi; MNS için Saf Beyaz (`#FFFFFF`), Kırık Beyaz (`#F8F8F6`), Sıcak Taş (`#F1F0EC`), Derin Antrasit (`#111419`) ve kontrollü Mat Altın (`#C59B27` / açık zeminde AA kontrast için `#8A660F`) olarak kodlandı.
3. **Tipografi Hiyerarşisi (`Saira Semi Condensed` + `Plus Jakarta Sans` + `IBM Plex Mono`):**
   - *Gerekçe:* `hefer.com.tr`'deki `Barlow Condensed` + `Barlow` + `Mono` endüstriyel eşleştirmesi, `docs/MNS_SPEC.md` font kimliğiyle birebir örtüştürüldü. Sıkı başlık satır yükseklikleri (`1.02–1.06`) ve negatif harf aralığı (`-0.025em`) ile mimari otorite kuruldu.
4. **Gerçek Çok Sayfalı (Multi-Page) Mimari — 7 Özgün Sayfa:**
   - `index.html`: Sakin, nefes alan vitrin (video döngülü antrasit hero, Munise Aktağ özeti, 6 adım süreç satırları, 3 kabiliyet plakası, FAF Havacılık & ABC Avrasya özeti, 3 satır monokrom referans bandı, 3 teknik makale).
   - `hakkimizda.html`: Kurucu Munise Aktağ profili, 40+ yıl / 1.200 m² / 7–10 ton / 3 birim / 17 uzman KPI bandı, 3 üretim birimi detayı, `momentcreative.com/tr/studyo` tarzı 4 mühendislik ilkesi ve 5 ISO standart tablosu.
   - `calisma-sureci.html`: Sol 6 tıklanabilir adım + sağ `sticky` koyu antrasit detay paneli (girdi, ekipman, somut çıktı ve müşteri onay kapısı), başlangıç yolları (CAD vs Fiziksel Numune) ve mühendislik SSS akordeonu.
   - `kabiliyetler.html`: Kategori filtreli 7+1 ürün plakaları (`assets/urunler/*`), 8 elastomer malzeme karşılaştırma matrisi, 4 hidrolik pres + 5 CNC/EDM kalıphane tablosu ve koyu antrasit Mitutoyo CMM (`±(2.0+L/300) µm`) bölümü.
   - `sektorler-referanslar.html`: 6 sektörün numaralı analizi, FAF Havacılık ve ABC Avrasya (Türk Loydu) derin vaka çalışmaları, 3 satır monokrom logo bandı ve tam 20 kurumsal referans dizini.
   - `blog.html`: Filtrelenebilir 6 teknik makale ve sayfa içi açılan, gerçek teknik içerikli okuma çekmecesi (sıfır ölü link).
   - `iletisim.html`: Tuzla Merkez & Gebze Üretim kartları, doğrudan mühendislik hattı ve `.STEP/.DXF/.PDF` sürükle-bırak destekli, istemci doğrulamalı B2B teklif formu.
5. **İmza Pre-Footer Koyu Dönüşüm Bandı → Beyaz Kurumsal Footer → 5 ISO Sertifika Duvarı:**
   - *Gerekçe:* `momentcreative.com/tr`'nin en güçlü görsel ritmi olan koyu siyah CTA bandı altındaki beyaz 4 sütunlu footer düzeni benimsendi; footer tabanında 5 gerçek ISO standardı (`9001:2015`, `14001:2015`, `45001:2018`, `27001:2022`, `10002:2018`) monokrom vektörel SVG mühürlerle yerleştirildi.

---

## 3. Self-QA (1440px Masaüstü & 390px Mobil) Tespitleri ve Yapılan Düzeltmeler

Tüm 7 sayfa yerel HTTP sunucusu üzerinden Playwright ile **1440×900** ve **390×844** çözünürlüklerinde tek tek açılıp tam sayfa ekran görüntüleri ve DOM/etkileşim testleriyle denetlendi:

1. **Tespit 1 — `[data-reveal]` Görünürlük ve `loading="lazy"` Görsel Gecikmesi (Düzeltildi):**
   - İlk tam sayfa QA taramasında `IntersectionObserver` tabanlı `opacity: 0` kuralının hızlı kaydırma veya tam sayfa görünümünde alt bölümleri geçici olarak görünmez bırakabildiği ve `loading="lazy"` özniteliğinin ekran dışı görsellerin yüklenmesini geciktirdiği tespit edildi.
   - **Çözüm:** Moment Creative'in anında okunabilirlik ilkesiyle uyumlu olarak `[data-reveal]` opacity gizlemesi kaldırıldı ve tüm yerel proje görselleri anında (`eager`) yüklenecek şekilde güncellendi. İkinci QA geçişinde tüm sayfalarda `brokenImgs: []` ve `invisibleSections: 0` doğrulandı.
2. **Tespit 2 — `kabiliyetler.html` 390px Mobilde 3px Yatay Taşma (Düzeltildi):**
   - İlk mobil taramada yalnızca `kabiliyetler.html` sayfasında `scrollWidth: 393px` (`+3px` taşma) tespit edildi. Kaynağının `PRD-08` özel proje kartındaki `white-space: nowrap` uzun CTA butonu ve sabit iç dolgu olduğu belirlendi.
   - **Çözüm:** Kartlara `min-width: 0`, mobil kırılımda butonlara `white-space: normal; max-width: 100%` ve esnek `.plate__body--cta` padding kuralı eklendi. İkinci QA geçişinde 7/7 sayfada `scrollWidth: 390 === innerWidth: 390` (`overflowX: false`) elde edildi.
3. **Tespit 3 — `/favicon.ico` 404 Konsol Hatası (Düzeltildi):**
   - İlk açılışta tarayıcının varsayılan `/favicon.ico` isteğinin 404 ürettiği görüldü.
   - **Çözüm:** Tüm 7 HTML sayfasına MNS'nin antrasit/altın geometrik monogramını taşıyan satır içi SVG favicon eklendi; ikinci QA geçişinde `errors: []` ve `brokenLinks: []` doğrulandı.
4. **Tespit 4 — `iletisim.html` `<select>` Seçenek Uzunluğu ve Sağ Boşluk (Düzeltildi):**
   - `iletisim.html` 1440px görsel incelemesinde *"Öngörülen Elastomer"* açılır menüsündeki varsayılan metnin sağ ok simgesine fazla yaklaştığı görüldü.
   - **Çözüm:** Metin *"Henüz Belirlenmedi (Öneri)"* olarak sadeleştirildi ve `select.form-control` öğesine `padding-right: 2.25rem` eklendi.
5. **Etkileşim Doğrulaması (Tümü Başarılı):**
   - `calisma-sureci.html`: Adım 04 seçimi sticky detay panelini `"Kalıp İmalatı"` olarak anında güncelledi.
   - `kabiliyetler.html`: `Sızdırmazlık` filtresi ilgili 5 ürünü hatasız süzdü.
   - `blog.html`: Makale tıklaması tam metin okuma çekmecesini açtı ve `ESC`/kapat butonuyla kapandı.
   - `iletisim.html`: Boş gönderimde hata uyarısı, dolu gönderimde `MNS-2026-XXXX` referanslı onay mesajı üretildi.
   - Mobil `390px`: `Menü` çekmecesi taşma olmadan açıldı ve tüm 7 sayfaya geçiş sağladı.
