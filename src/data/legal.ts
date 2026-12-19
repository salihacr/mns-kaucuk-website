/**
 * YASAL METİNLER — Gizlilik / KVKK Aydınlatma Metni ve Künye (Impressum).
 *
 * Şirket bilgileri src/data/site.ts → COMPANY ve SITE_CONTACT'tan gelir.
 * Metinler genel bir şablondur; yayından önce bir hukukçuya kontrol ettirin.
 * Bir hizmet sağlayıcı (barındırma, e-posta, form) değişirse ilgili paragrafı güncelleyin.
 */
import type { Locale } from "@/i18n/config";
import { ANALYTICS_ENABLED, COMPANY, SITE_CONTACT } from "./site";

export const LEGAL_UPDATED = "2026-12-20";

export interface LegalBlock {
  h: string;
  p?: string[];
  ul?: string[];
}

export interface LegalPage {
  title: string;
  description: string;
  lead: string;
  blocks: LegalBlock[];
}

export interface ImprintRow {
  k: string;
  v: string;
}

const C = COMPANY;
const address = (l: Locale) =>
  [C.street, [C.postalCode, C.city].filter(Boolean).join(" "), C.country[l]].join(", ");
const phones = `${SITE_CONTACT.landlineDisplay} · ${SITE_CONTACT.mobileDisplay}`;
const mail = SITE_CONTACT.email;
/** Google Analytics paragrafları yalnızca ölçüm kimliği tanımlıysa metne eklenir. */
const GA = ANALYTICS_ENABLED;
const ifGa = (...items: string[]) => (GA ? items : []);

/* ------------------------------------------------------------------ */
/* GİZLİLİK / KVKK                                                     */
/* ------------------------------------------------------------------ */

const PRIVACY: Record<Locale, LegalPage> = {
  tr: {
    title: "KVKK Aydınlatma Metni ve Gizlilik Politikası",
    description:
      "MNS Kauçuk web sitesinde kişisel verilerin nasıl işlendiği, haklarınız ve başvuru yolları.",
    lead: "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) madde 10 ve ilgili Tebliğ uyarınca, web sitemizi ziyaret eden ve bizimle iletişime geçen kişileri bilgilendirmek için hazırlanmıştır. Avrupa Birliği'nden ziyaret edenler için Genel Veri Koruma Tüzüğü (GDPR) kapsamındaki bilgiler de aşağıda yer alır.",
    blocks: [
      {
        h: "1. Veri sorumlusu",
        p: [
          `${C.legalName} („MNS Kauçuk“), ${address("tr")}.`,
          `E-posta: ${mail} · Telefon: ${phones}`,
        ],
      },
      {
        h: "2. Hangi verileri, hangi amaçla işliyoruz?",
        ul: [
          "İletişim ve teklif formu: ad soyad, firma adı, e-posta, telefon (isteğe bağlı), talep konusu ve mesajınız. Amaç: talebinizi değerlendirmek, size dönüş yapmak ve teklif hazırlamak. Hukuki sebep: bir sözleşmenin kurulmasıyla doğrudan ilgili olması (KVKK m. 5/2-c) ve meşru menfaatimiz (KVKK m. 5/2-f); GDPR m. 6/1-b ve 6/1-f.",
          "E-posta, telefon ve WhatsApp ile iletişim: paylaştığınız iletişim bilgileri ile teknik resim, numune bilgisi gibi içerikler. Amaç ve hukuki sebep yukarıdakiyle aynıdır.",
          "Sunucu kayıtları: siteyi ziyaret ettiğinizde IP adresiniz, tarih ve saat, istenen sayfa ve tarayıcı bilgisi barındırma hizmeti sağlayıcısı tarafından güvenlik ve sitenin çalışması amacıyla otomatik olarak kaydedilir. Hukuki sebep: meşru menfaat (KVKK m. 5/2-f; GDPR m. 6/1-f).",
          "Harita: İletişim sayfasındaki ve dijital kartvizitteki harita, açık kaynaklı OpenFreeMap hizmetinden yüklenir. Hizmet kayıt ve çerez kullanmaz; haritanın görüntülenebilmesi için tarayıcınız harita sunucusuna bağlanır ve bu sırada IP adresiniz teknik olarak iletilir. Hukuki sebep: konumumuzu ziyaretçilere göstermedeki meşru menfaatimiz (KVKK m. 5/2-f; GDPR m. 6/1-f).",
          ...ifGa(
            "Ziyaret istatistikleri (Google Analytics 4): Yalnızca çerez bildiriminde onay vermeniz hâlinde, sitenin nasıl kullanıldığını anlamak ve geliştirmek amacıyla; ziyaret ettiğiniz sayfalar, ziyaret süresi, geldiğiniz site, cihaz, işletim sistemi ve tarayıcı türü, IP adresinden türetilen yaklaşık konum (ülke ve şehir) ile form gönderimi ve telefon, e-posta veya WhatsApp bağlantısına tıklama gibi olaylar, tarayıcınıza atanan rastgele bir kimlikle birlikte işlenir. Google Analytics 4 IP adreslerini kaydetmez; Google sinyalleri ve reklam kişiselleştirme kapalıdır, adınız veya e-posta adresiniz gibi bilgiler Google'a gönderilmez. Hukuki sebep: açık rızanız (KVKK m. 5/1 ve yurt dışına aktarım için m. 9; GDPR m. 6/1-a)."
          ),
        ],
      },
      {
        h: "3. Verilerin aktarılması",
        p: [
          "Kişisel verileriniz yalnızca yukarıdaki amaçlar için ve gerektiği ölçüde şu alıcılara aktarılabilir:",
        ],
        ul: [
          `Barındırma hizmeti sağlayıcısı: ${C.hostingProvider}. Sunucu kayıtları bu sağlayıcı tarafından tutulur ve yurt dışında işlenebilir.`,
          "Form iletim hizmeti (Web3Forms): İletişim formu bu hizmet üzerinden gönderildiğinde form içeriği yurt dışındaki sunucular aracılığıyla e-posta adresimize iletilir. Bu aktarım, formdaki onay kutusunu işaretleyerek verdiğiniz açık rızaya dayanır (KVKK m. 9). Onay vermek istemezseniz bize doğrudan e-posta veya telefonla ulaşabilirsiniz.",
          "Harita hizmeti (OpenFreeMap): Harita görüntülenirken IP adresiniz harita sunucusuna iletilir.",
          ...ifGa(
            "Analiz hizmeti (Google Analytics — Google Ireland Limited, İrlanda ve Google LLC, ABD): Onay vermeniz hâlinde yukarıda belirtilen kullanım verileri Google sunucularına aktarılır ve ABD dahil yurt dışında işlenebilir. Bu aktarım açık rızanıza dayanır (KVKK m. 9). Google'ın gizlilik politikası: https://policies.google.com/privacy"
          ),
          "E-posta altyapı hizmeti sağlayıcımız: Bize gönderdiğiniz e-postalar bu hizmet aracılığıyla saklanır.",
          "Yasal bir zorunluluk olduğunda yetkili kamu kurum ve kuruluşları.",
        ],
      },
      {
        h: "4. Toplama yöntemi",
        p: [
          GA
            ? "Veriler; iletişim formu, e-posta, telefon ve WhatsApp yoluyla sizin tarafınızdan, sunucu kayıtları ile (onay vermeniz hâlinde) ziyaret istatistikleri ise siteyi ziyaretiniz sırasında çerezler aracılığıyla otomatik olarak elektronik ortamda toplanır."
            : "Veriler; iletişim formu, e-posta, telefon ve WhatsApp yoluyla sizin tarafınızdan, sunucu kayıtları ise siteyi ziyaretiniz sırasında otomatik olarak elektronik ortamda toplanır.",
        ],
      },
      {
        h: "5. Saklama süresi",
        p: [
          "İletişim ve teklif talepleri, talep sonuçlandıktan sonra en fazla 2 yıl saklanır. Talep bir ticari ilişkiye dönüşürse, ilgili kayıtlar Türk Ticaret Kanunu ve vergi mevzuatındaki süreler (genellikle 10 yıl) boyunca saklanır. Süre dolduğunda veriler silinir, yok edilir veya anonim hâle getirilir.",
          ...ifGa(
            "Google Analytics'teki ziyaret istatistikleri en fazla 14 ay saklanır ve bu süre sonunda Google tarafından otomatik olarak silinir."
          ),
        ],
      },
      {
        h: "6. Çerezler ve tarayıcı depolama",
        p: GA
          ? [
              "Sitemiz zorunlu olmayan çerez olarak yalnızca Google Analytics çerezlerini (_ga ve _ga_<kimlik>, saklama süresi en fazla 2 yıl) kullanır ve bunları yalnızca çerez bildiriminde “Kabul et” seçeneğini işaretlemeniz hâlinde yerleştirir. Onay vermezseniz analiz çerezi yerleştirilmez ve Google Analytics'e bağlantı kurulmaz. Reklam veya yeniden pazarlama aracı kullanılmaz. Yazı tipleri kendi sunucumuzdan yüklenir.",
              "Tercihinizi istediğiniz zaman sayfanın alt bilgisindeki “Çerez tercihleri” bağlantısından değiştirebilir ve onayınızı geri alabilirsiniz; onayınızı geri aldığınızda analiz çerezleri silinir ve ölçüm durdurulur.",
              "Tarayıcınızın yerel depolama alanında yalnızca seçtiğiniz dil ve çerez tercihiniz saklanır. Bu bilgiler sitenin istediğiniz şekilde çalışması için gereklidir, bize gönderilmez ve tarayıcı ayarlarınızdan silinebilir.",
            ]
          : [
              "Sitemiz çerez kullanmaz; ziyaretçi istatistiği, reklam veya izleme aracı bulunmaz. Yazı tipleri kendi sunucumuzdan yüklenir.",
              "Tarayıcınızın yerel depolama alanında yalnızca seçtiğiniz dil saklanır. Bu bilgiler sitenin istediğiniz şekilde çalışması için gereklidir, bize gönderilmez ve tarayıcı ayarlarınızdan silinebilir.",
            ],
      },
      {
        h: "7. Dış bağlantılar",
        p: [
          "WhatsApp, LinkedIn, Instagram ve Google Haritalar yol tarifi bağlantılarına tıkladığınızda ilgili şirketin sayfasına yönlendirilirsiniz; bu noktadan sonra o şirketin gizlilik politikası geçerlidir.",
        ],
      },
      {
        h: "8. Haklarınız",
        p: ["KVKK madde 11 uyarınca; kişisel verilerinizin"],
        ul: [
          "işlenip işlenmediğini öğrenme ve işlenmişse bilgi talep etme,",
          "işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,",
          "yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,",
          "eksik veya yanlış işlenmişse düzeltilmesini, KVKK m. 7 kapsamında silinmesini veya yok edilmesini ve bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme,",
          "münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme,",
          "kanuna aykırı işlenmesi nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.",
        ],
      },
      {
        h: "9. Başvuru",
        p: [
          `Taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'de belirtilen yöntemlerle; yazılı olarak yukarıdaki adrese veya sistemimizde kayıtlı e-posta adresinizden ${mail} adresine iletebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. Başvurunuzun reddedilmesi veya yanıtı yetersiz bulmanız hâlinde Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.`,
          "AB'den ziyaret edenler GDPR kapsamında ayrıca erişim, düzeltme, silme, işlemeyi kısıtlama, veri taşınabilirliği ve itiraz haklarına sahiptir; verdiği rızayı her zaman geri alabilir ve bulunduğu ülkedeki denetim makamına şikâyette bulunabilir.",
        ],
      },
    ],
  },

  en: {
    title: "Privacy Policy",
    description:
      "How MNS Kauçuk processes personal data on this website, your rights and how to contact us.",
    lead: "This notice explains how we process personal data when you visit our website or contact us. It is provided under the Turkish Personal Data Protection Law No. 6698 (KVKK) and, for visitors from the European Union, the General Data Protection Regulation (GDPR).",
    blocks: [
      {
        h: "1. Controller",
        p: [
          `${C.legalName} ("MNS Kauçuk"), ${address("en")}.`,
          `Email: ${mail} · Phone: ${phones}`,
        ],
      },
      {
        h: "2. What we process and why",
        ul: [
          "Contact and quote form: name, company, email, phone (optional), inquiry type and your message. Purpose: to assess your request, reply and prepare a quotation. Legal basis: steps prior to entering into a contract (GDPR Art. 6(1)(b); KVKK Art. 5(2)(c)) and our legitimate interest (GDPR Art. 6(1)(f); KVKK Art. 5(2)(f)).",
          "Email, phone and WhatsApp: the contact details and content you share, such as drawings or sample information. Same purpose and legal basis as above.",
          "Server logs: when you visit the site, your IP address, date and time, requested page and browser information are recorded automatically by our hosting provider for security and operation. Legal basis: legitimate interest (GDPR Art. 6(1)(f)).",
          "Maps: the maps on the contact page and the digital business card are loaded from the open-source OpenFreeMap service, which uses no accounts or cookies. To display the map, your browser connects to the map server and your IP address is transmitted for technical reasons. Legal basis: our legitimate interest in showing visitors our location (GDPR Art. 6(1)(f)).",
          ...ifGa(
            "Visit statistics (Google Analytics 4): only if you accept in the cookie notice, we process the pages you visit, visit duration, referring site, device, operating system and browser type, approximate location derived from your IP address (country and city), and events such as form submissions and clicks on phone, email or WhatsApp links, together with a random identifier assigned to your browser. Purpose: to understand and improve how the site is used. Google Analytics 4 does not log IP addresses; Google signals and ad personalisation are disabled, and no names or email addresses are sent to Google. Legal basis: your consent (GDPR Art. 6(1)(a); KVKK Art. 5(1) and Art. 9)."
          ),
        ],
      },
      {
        h: "3. Recipients",
        p: ["Your data is only shared to the extent needed for the purposes above:"],
        ul: [
          `Hosting provider: ${C.hostingProvider}. Server logs are kept by this provider and may be processed outside Türkiye and the EU.`,
          "Form delivery service (Web3Forms): when the contact form is sent through this service, its content is delivered to our mailbox via servers abroad. This transfer is based on the consent you give by ticking the box in the form. If you prefer not to consent, you can email or call us directly.",
          "Map service (OpenFreeMap): your IP address is sent to the map server when the map is displayed.",
          ...ifGa(
            "Analytics service (Google Analytics — Google Ireland Limited, Ireland, and Google LLC, USA): if you consent, the usage data described above is transferred to Google and may be processed in the USA. Google LLC is certified under the EU-U.S. Data Privacy Framework (GDPR Art. 45); for Turkish law the transfer is based on your consent (KVKK Art. 9). Google's privacy policy: https://policies.google.com/privacy"
          ),
          "Our email service provider, which stores the emails you send us.",
          "Public authorities where we are legally required to disclose data.",
        ],
      },
      {
        h: "4. Retention",
        p: [
          "Inquiries are kept for up to 2 years after they are closed. If an inquiry leads to a business relationship, records are kept for the periods required by Turkish commercial and tax law (generally 10 years). Data is then deleted or anonymised.",
          ...ifGa("Visit statistics in Google Analytics are kept for no more than 14 months and are then deleted automatically by Google."),
        ],
      },
      {
        h: "5. Cookies and browser storage",
        p: GA
          ? [
              "The only non-essential cookies on this site are Google Analytics cookies (_ga and _ga_<ID>, kept for up to 2 years), and they are set only if you choose “Accept” in the cookie notice. If you do not consent, no analytics cookies are set and no connection to Google Analytics is made. We use no advertising or remarketing tools. Fonts are served from our own server.",
              "You can change your choice or withdraw consent at any time via “Cookie settings” in the footer; when you withdraw, the analytics cookies are deleted and measurement stops.",
              "Your browser's local storage only keeps your language and cookie choices. This is needed for the site to work as you asked, is not sent to us and can be deleted in your browser settings.",
            ]
          : [
              "This site does not use cookies, analytics, advertising or tracking tools. Fonts are served from our own server.",
              "Your browser's local storage only keeps your language choice. This is needed for the site to work as you asked, is not sent to us and can be deleted in your browser settings.",
            ],
      },
      {
        h: "6. External links",
        p: [
          "Links to WhatsApp, LinkedIn, Instagram and Google Maps directions take you to those companies' sites, where their privacy policies apply.",
        ],
      },
      {
        h: "7. Your rights",
        p: [
          "You have the right to access, rectify and erase your data, to restrict or object to processing, to data portability and to withdraw consent at any time. Under KVKK Art. 11 you may also ask whether and how your data is processed and to whom it was transferred.",
          `Send requests to ${mail}. We reply free of charge within 30 days. You may also lodge a complaint with the Turkish Personal Data Protection Authority (KVKK) or the data protection authority in your country.`,
        ],
      },
    ],
  },

  de: {
    title: "Datenschutzerklärung",
    description:
      "Wie MNS Kauçuk personenbezogene Daten auf dieser Website verarbeitet, Ihre Rechte und Kontaktmöglichkeiten.",
    lead: "Diese Erklärung informiert Sie darüber, wie wir personenbezogene Daten verarbeiten, wenn Sie unsere Website besuchen oder uns kontaktieren. Sie folgt der Datenschutz-Grundverordnung (DSGVO) sowie dem türkischen Datenschutzgesetz Nr. 6698 (KVKK).",
    blocks: [
      {
        h: "1. Verantwortlicher",
        p: [
          `${C.legalName} („MNS Kauçuk“), ${address("de")}.`,
          `E-Mail: ${mail} · Telefon: ${phones}`,
        ],
      },
      {
        h: "2. Welche Daten wir verarbeiten und warum",
        ul: [
          "Kontakt- und Angebotsformular: Name, Unternehmen, E-Mail, Telefon (freiwillig), Anliegen und Ihre Nachricht. Zweck: Bearbeitung Ihrer Anfrage und Erstellung eines Angebots. Rechtsgrundlage: vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).",
          "E-Mail, Telefon und WhatsApp: die von Ihnen übermittelten Kontaktdaten und Inhalte wie Zeichnungen oder Musterangaben. Zweck und Rechtsgrundlage wie oben.",
          "Server-Logfiles: Beim Besuch der Website erfasst unser Hosting-Anbieter automatisch IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browserangaben, um Sicherheit und Betrieb zu gewährleisten. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.",
          "Karten: Die Karten auf der Kontaktseite und der digitalen Visitenkarte werden vom Open-Source-Dienst OpenFreeMap geladen, der ohne Konten und Cookies arbeitet. Zur Anzeige verbindet sich Ihr Browser mit dem Kartenserver; dabei wird Ihre IP-Adresse technisch bedingt übertragen. Rechtsgrundlage: unser berechtigtes Interesse, Besuchern unseren Standort zu zeigen (Art. 6 Abs. 1 lit. f DSGVO).",
          ...ifGa(
            "Besuchsstatistik (Google Analytics 4): Nur wenn Sie im Cookie-Hinweis einwilligen, verarbeiten wir aufgerufene Seiten, Verweildauer, verweisende Website, Gerät, Betriebssystem und Browsertyp, den aus Ihrer IP-Adresse abgeleiteten ungefähren Standort (Land und Stadt) sowie Ereignisse wie Formularversand und Klicks auf Telefon-, E-Mail- oder WhatsApp-Links, jeweils zusammen mit einer zufälligen Kennung Ihres Browsers. Zweck: die Nutzung der Website zu verstehen und sie zu verbessern. Google Analytics 4 speichert keine IP-Adressen; Google Signals und Werbepersonalisierung sind deaktiviert, Namen oder E-Mail-Adressen werden nicht an Google übermittelt. Rechtsgrundlage: Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG)."
          ),
        ],
      },
      {
        h: "3. Empfänger",
        p: ["Ihre Daten werden nur im für die genannten Zwecke erforderlichen Umfang weitergegeben an:"],
        ul: [
          `Hosting-Anbieter: ${C.hostingProvider}. Die Server-Logfiles werden von diesem Anbieter gespeichert und können außerhalb der EU verarbeitet werden.`,
          "Formular-Dienst (Web3Forms): Wird das Kontaktformular über diesen Dienst versendet, wird sein Inhalt über Server im Ausland an unser Postfach übermittelt. Grundlage ist Ihre Einwilligung über das Kontrollkästchen im Formular. Möchten Sie nicht einwilligen, erreichen Sie uns direkt per E-Mail oder Telefon.",
          "Kartendienst (OpenFreeMap): Bei der Anzeige der Karte wird Ihre IP-Adresse an den Kartenserver übertragen.",
          ...ifGa(
            "Analysedienst (Google Analytics – Google Ireland Limited, Irland, und Google LLC, USA): Mit Ihrer Einwilligung werden die oben genannten Nutzungsdaten an Google übermittelt und können in den USA verarbeitet werden. Datenschutzerklärung von Google: https://policies.google.com/privacy"
          ),
          "Unseren E-Mail-Dienstleister, bei dem Ihre E-Mails an uns gespeichert werden.",
          "Behörden, soweit wir gesetzlich zur Herausgabe verpflichtet sind.",
        ],
        },
      {
        h: "4. Übermittlung in Drittländer",
        p: [
          "Unser Unternehmen hat seinen Sitz in der Türkei. Anfragen aus der EU werden daher in der Türkei verarbeitet; dies ist zur Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage erforderlich (Art. 49 Abs. 1 lit. b DSGVO).",
          ...ifGa(
            "Für Google Analytics: Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert; die Übermittlung in die USA stützt sich auf den Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO)."
          ),
        ],
      },
      {
        h: "5. Speicherdauer",
        p: [
          "Anfragen speichern wir bis zu 2 Jahre nach Abschluss. Entsteht daraus eine Geschäftsbeziehung, gelten die handels- und steuerrechtlichen Aufbewahrungsfristen (in der Regel 10 Jahre). Danach werden die Daten gelöscht oder anonymisiert.",
          ...ifGa("Besuchsstatistiken in Google Analytics werden höchstens 14 Monate gespeichert und danach von Google automatisch gelöscht."),
        ],
      },
      {
        h: "6. Cookies und lokale Speicherung",
        p: GA
          ? [
              "Als nicht notwendige Cookies setzen wir ausschließlich Cookies von Google Analytics (_ga und _ga_<ID>, Speicherdauer bis zu 2 Jahre) – und nur, wenn Sie im Cookie-Hinweis „Akzeptieren“ wählen. Ohne Einwilligung werden keine Analyse-Cookies gesetzt und keine Verbindung zu Google Analytics aufgebaut. Werbe- oder Remarketing-Werkzeuge verwenden wir nicht. Schriftarten werden von unserem eigenen Server geladen.",
              "Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ in der Fußzeile ändern und Ihre Einwilligung mit Wirkung für die Zukunft widerrufen; dabei werden die Analyse-Cookies gelöscht und die Messung beendet.",
              "Im lokalen Speicher Ihres Browsers werden nur Ihre Sprachwahl und Ihre Cookie-Entscheidung abgelegt. Dies ist für die von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG), wird nicht an uns übertragen und kann in Ihren Browsereinstellungen gelöscht werden.",
            ]
          : [
              "Diese Website verwendet keine Cookies, keine Analyse-, Werbe- oder Tracking-Werkzeuge. Schriftarten werden von unserem eigenen Server geladen.",
              "Im lokalen Speicher Ihres Browsers wird nur Ihre Sprachwahl abgelegt. Dies ist für die von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG), wird nicht an uns übertragen und kann in Ihren Browsereinstellungen gelöscht werden.",
            ],
      },
      {
        h: "7. Externe Links",
        p: [
          "Links zu WhatsApp, LinkedIn, Instagram und Google-Maps-Routenplanung führen zu Angeboten dieser Unternehmen; dort gelten deren Datenschutzbestimmungen.",
        ],
      },
      {
        h: "8. Ihre Rechte",
        p: [
          "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, eine Einwilligung jederzeit zu widerrufen.",
          `Anfragen richten Sie bitte an ${mail}. Wir antworten kostenlos innerhalb von 30 Tagen. Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts.`,
        ],
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* KÜNYE / IMPRESSUM                                                    */
/* ------------------------------------------------------------------ */

const IMPRINT_COPY: Record<
  Locale,
  {
    title: string;
    description: string;
    lead: string;
    labels: {
      company: string;
      form: string;
      formValue: string;
      address: string;
      manager: string;
      phone: string;
      email: string;
      registry: string;
      mersis: string;
      tax: string;
      vat: string;
      responsible: string;
    };
    blocks: LegalBlock[];
  }
> = {
  tr: {
    title: "Künye",
    description: "MNS Kauçuk ve Makina künyesi: şirket unvanı, adres, iletişim bilgileri, sorumlu kişi ve yasal açıklamalar.",
    lead: "Bu web sitesinin sahibi ve içerikten sorumlu şirkete ait bilgiler.",
    labels: {
      company: "Unvan",
      form: "Şirket türü",
      formValue: "Limited Şirket",
      address: "Adres",
      manager: "Genel Müdür",
      phone: "Telefon",
      email: "E-posta",
      registry: "Ticaret sicili",
      mersis: "MERSİS No",
      tax: "Vergi dairesi / No",
      vat: "KDV No",
      responsible: "İçerikten sorumlu",
    },
    blocks: [
      {
        h: "Marka ve logolar",
        p: [
          "Referanslar bölümünde yer alan şirket adları, marka ve logolar ilgili sahiplerine aittir ve yalnızca birlikte çalışılan kurumları belirtmek amacıyla kullanılmıştır.",
        ],
      },
      {
        h: "Sorumluluk",
        p: [
          "Sitedeki bilgiler özenle hazırlanmıştır ancak bağlayıcı teklif niteliği taşımaz; teknik değerler genel bilgi amaçlıdır ve uygulamaya göre değişebilir. Bağlantı verilen dış sitelerin içeriğinden ilgili site sahipleri sorumludur.",
        ],
      },
    ],
  },
  en: {
    title: "Imprint",
    description: "Company details, contact and legal information of MNS Kauçuk ve Makina.",
    lead: "Information on the company that owns this website and is responsible for its content.",
    labels: {
      company: "Company",
      form: "Legal form",
      formValue: "Limited company (Limited Şirketi) under Turkish law",
      address: "Address",
      manager: "General Manager",
      phone: "Phone",
      email: "Email",
      registry: "Trade register",
      mersis: "MERSİS No",
      tax: "Tax office / No",
      vat: "VAT ID",
      responsible: "Responsible for content",
    },
    blocks: [
      {
        h: "Trademarks and logos",
        p: [
          "Company names, trademarks and logos shown in the references section belong to their respective owners and are used only to name organisations we have worked with.",
        ],
      },
      {
        h: "Liability",
        p: [
          "The information on this site has been prepared with care but does not constitute a binding offer; technical values are for general guidance and depend on the application. The operators of linked external sites are responsible for their content.",
        ],
      },
    ],
  },
  de: {
    title: "Impressum",
    description: "Impressum der MNS Kauçuk ve Makina: Anbieterkennzeichnung gemäß § 5 DDG, Kontakt, Vertretung und rechtliche Hinweise.",
    lead: "Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).",
    labels: {
      company: "Firma",
      form: "Rechtsform",
      formValue: "Gesellschaft mit beschränkter Haftung nach türkischem Recht (Limited Şirketi)",
      address: "Anschrift",
      manager: "Vertreten durch die Geschäftsführerin",
      phone: "Telefon",
      email: "E-Mail",
      registry: "Handelsregister",
      mersis: "MERSİS-Nr.",
      tax: "Steuerbehörde / Steuernummer",
      vat: "USt-IdNr.",
      responsible: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
    },
    blocks: [
      {
        h: "Verbraucherstreitbeilegung",
        p: [
          "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Unser Angebot richtet sich ausschließlich an Unternehmen.",
        ],
      },
      {
        h: "Marken und Logos",
        p: [
          "Die im Referenzbereich gezeigten Firmennamen, Marken und Logos sind Eigentum der jeweiligen Inhaber und dienen nur der Nennung von Unternehmen, mit denen wir zusammengearbeitet haben.",
        ],
      },
      {
        h: "Haftung",
        p: [
          "Die Inhalte wurden mit Sorgfalt erstellt, stellen jedoch kein verbindliches Angebot dar; technische Werte dienen der allgemeinen Orientierung und hängen von der Anwendung ab. Für Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich.",
        ],
      },
    ],
  },
};

export function getPrivacyPage(locale: Locale): LegalPage {
  return PRIVACY[locale];
}

export function getImprintPage(locale: Locale): LegalPage & { rows: ImprintRow[] } {
  const c = IMPRINT_COPY[locale];
  const L = c.labels;
  const rows: ImprintRow[] = [
    { k: L.company, v: C.legalName },
    { k: L.form, v: L.formValue },
    { k: L.address, v: address(locale) },
    { k: L.manager, v: C.manager },
    { k: L.phone, v: phones },
    { k: L.email, v: mail },
    { k: L.registry, v: C.tradeRegistry },
    { k: L.mersis, v: C.mersisNo },
    { k: L.tax, v: [C.taxOffice, C.taxNo].filter(Boolean).join(" / ") },
    { k: L.vat, v: C.vatId },
    { k: L.responsible, v: `${C.manager}, ${address(locale)}` },
  ].filter((r) => r.v);
  return { title: c.title, description: c.description, lead: c.lead, blocks: c.blocks, rows };
}
