import type { Locale } from "@/i18n/config";

export type ProductCategory = "all" | "seal" | "vib" | "bellows" | "pu";

export interface ProcessStepItem {
  code: string;
  title: string;
  gateMini: string;
  description: string;
  output: string;
  gate: string;
}

export interface ProductCatalogItem {
  cat: Exclude<ProductCategory, "all">;
  img: string;
  mat: string;
  title: string;
  desc: string;
}

export interface SiteDictionary {
  meta: {
    siteName: string;
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    productsTitle: string;
    productsDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  common: {
    skipToContent: string;
    location: string;
    address: string;
    nav: {
      home: string;
      about: string;
      products: string;
      contact: string;
    };
    navAriaLabel: string;
    footerNavAriaLabel: string;
    menuToggleAriaLabel: string;
    langButtonAriaLabel: string;
    langMenuAriaLabel: string;
    navCta: string;
    quickContactAriaLabel: string;
    barCall: string;
    barMail: string;
    barQuote: string;
    close: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    button: string;
    mobileLabel: string;
    landlineLabel: string;
    emailLabel: string;
  };
  footer: {
    intro: string;
    quickLinks: string;
    contact: string;
    copyright: string;
  };
  home: {
    heroVersionLabel: string;
    sealingEyebrow: string;
    sealingTitle: [string, string];
    sealingLead: string;
    sealingProducts: string;
    heroH1Top: string;
    heroH1Sub: string;
    heroLead: string;
    heroQuote: string;
    heroCall: string;
    combAriaLabel: string;
    combCells: [string, string, string, string, string, string];
    certsAriaLabel: string;
    prodH2Lead: string;
    prodH2Strong: string;
    prodSub: string;
    matTitle: string;
    matList: string[];
    products: Array<{ title: string; desc: string }>;
    accentSteps: [string, string, string];
    prodCardCta: string;
    modalMatLabel: string;
    modalScopeLabel: string;
    modalScopeValue: string;
    modalPrevAria: string;
    modalNextAria: string;
    modalGalleryAria: string;
    procH2Lead: string;
    procH2Strong: string;
    procSub: string;
    procAriaLabel: string;
    procPrevAria: string;
    procNextAria: string;
    stepOutLabel: string;
    stepGateLabel: string;
    steps: ProcessStepItem[];
    secH2Lead: string;
    secH2Strong: string;
    secSub: string;
    sectors: Array<{ title: string; desc: string; ariaLabel: string }>;
    sectorPrevAria: string;
    sectorNextAria: string;
    refH2Strong: string;
    refH2Rest: string;
    refSub: string;
    refAriaLabel: string;
    blogH2Lead: string;
    blogH2Strong: string;
    blogSub: string;
    blogRead: string;
  };
  about: {
    breadcrumb: string;
    h1Lead: string;
    h1Strong: string;
    lead: string;
    founder: {
      eyebrow: string;
      title: string;
      name: string;
      role: string;
      photoAlt: string;
      paragraphs: string[];
    };
    stats: Array<{ value: string; label: string }>;
    storyH2Lead: string;
    storyH2Strong: string;
    storyParagraphs: string[];
    pillars: Array<{ kicker: string; title: string; desc: string }>;
    isoTitle: string;
    isoSub: string;
    isoCards: Array<{ code: string; name: string }>;
    facilityKicker: string;
    facilityTitle: string;
    facilityDesc: string;
  };
  productsPage: {
    breadcrumb: string;
    h1Lead: string;
    h1Strong: string;
    lead: string;
    filterAriaLabel: string;
    filters: Array<{ key: ProductCategory; label: string }>;
    ctaLabel: string;
    items: ProductCatalogItem[];
    elastomersTitle: string;
    elastomers: Array<{ name: string; temp: string; desc: string }>;
  };
  contactPage: {
    breadcrumb: string;
    kicker: string;
    h1Lead: string;
    h1Strong: string;
    lead: string;
    formKicker: string;
    formTitle: string;
    formSub: string;
    lblName: string;
    phName: string;
    lblCompany: string;
    phCompany: string;
    lblEmail: string;
    phEmail: string;
    lblPhone: string;
    phPhone: string;
    lblTopic: string;
    topics: Array<{ value: string; label: string }>;
    lblMsg: string;
    phMsg: string;
    sla: string;
    submit: string;
    directKicker: string;
    directTitle: string;
    chanMob: string;
    chanPlant: string;
    chanMail: string;
    copy: string;
    copied: string;
    hoursK: string;
    hoursV: string;
    asideAriaLabel: string;
    errReq: string;
    okMail: string;
    okSent: string;
  };
  articleUi: {
    crumbBlog: string;
    minutes: string;
    share: string;
    shareLinkedinAria: string;
    shareMailAria: string;
    shareCopyAria: string;
    copied: string;
    moreLead: string;
    moreStrong: string;
    moreAll: string;
    tagsAriaLabel: string;
  };
}

export const TRANSLATIONS: Record<Locale, SiteDictionary> = {
  tr: {
    meta: {
      siteName: "MNS Kauçuk ve Makina",
      homeTitle: "MNS Kauçuk ve Makina | Özel Elastomer & Kauçuk Parça Üretimi",
      homeDescription:
        "Numuneden seri üretime; kendi CNC kalıphanemiz ve 3D CMM ölçümüyle havacılık, savunma ve ağır sanayi için özel kauçuk ve poliüretan parçalar.",
      aboutTitle: "Hakkımızda | MNS Kauçuk ve Makina",
      aboutDescription:
        "MNS Kauçuk ve Makina — Tuzla / İstanbul tesisinde CNC kalıphane, 3D CMM ölçüm ve özel elastomer üretimi.",
      productsTitle: "Ürünler | MNS Kauçuk ve Makina",
      productsDescription:
        "Özel kauçuk contalar, O-ringler, titreşim takozları, körükler, kauçuk-metal parçalar, yağ keçeleri ve poliüretan üretimi.",
      contactTitle: "İletişim & Teklif Talebi | MNS Kauçuk ve Makina",
      contactDescription:
        "MNS Kauçuk ve Makina iletişim bilgileri, Tuzla / İstanbul adresi, teknik teklif talebi formu.",
    },
    common: {
      skipToContent: "Ana içeriğe atla",
      location: "Tuzla / İstanbul",
      address:
        "Evliya Çelebi Mh. Cömert Sk. Tuzla Gemi Yan. San. Sit. F-Blok No: 32, Tuzla / İstanbul",
      nav: {
        home: "Ana Sayfa",
        about: "Hakkımızda",
        products: "Ürünler",
        contact: "İletişim",
      },
      navAriaLabel: "Ana menü",
      footerNavAriaLabel: "Alt menü",
      menuToggleAriaLabel: "Menüyü aç veya kapat",
      langButtonAriaLabel: "Dil seçimi",
      langMenuAriaLabel: "Dil seçenekleri",
      navCta: "Teklif Alın",
      quickContactAriaLabel: "Hızlı iletişim",
      barCall: "Ara",
      barMail: "E-posta",
      barQuote: "Teklif Al",
      close: "Kapat",
    },
    cta: {
      eyebrow: "İLETİŞİM",
      title: "Projenizi Hayata Geçirelim.",
      description:
        "Teknik resminizi (PDF, STEP, DXF) veya fiziksel numunenizi çalışma koşullarıyla paylaşın; mühendislik ekibimiz ön değerlendirme ve teklif çalışmasını başlatsın.",
      button: "Projeniz İçin Teklif Alın",
      mobileLabel: "Mobil",
      landlineLabel: "Sabit Hat",
      emailLabel: "E-posta",
    },
    footer: {
      intro:
        "Kauçuk, poliüretan, CNC kalıp ve talaşlı imalat alanlarında tek çatı altında mühendislik çözümleri.",
      quickLinks: "Hızlı bağlantılar",
      contact: "İletişim",
      copyright: "© 2026 MNS Kauçuk ve Makina · Tüm hakları saklıdır.",
    },
    home: {
      heroVersionLabel: "Hero sürümü",
      sealingEyebrow: "Numuneden Seri Üretime",
      sealingTitle: ["Kritik Noktalarda", "Kusursuz Sızdırmazlık"],
      sealingLead: "Çizime özel kauçuk parçalar, conta ve sızdırmazlık elemanları.",
      sealingProducts: "Ürünleri İnceleyin",
      heroH1Top: "Numuneden Seri Üretime.",
      heroH1Sub: "Özel Elastomerde Çözüm Ortağınız.",
      heroLead: "Kritik noktalarda kusursuz sızdırmazlık.",
      heroQuote: "Teklif Alın",
      heroCall: "Hemen Ara",
      combAriaLabel: "Sektör seçimi",
      combCells: [
        "Havacılık",
        "Savunma Sanayi",
        "Denizcilik & Gemi İnşa",
        "Lojistik",
        "Demir Çelik",
        "Ağır Sanayi",
      ],
      certsAriaLabel:
        "ISO 9001, 14001, 45001, 27001 ve 10002 Yönetim Sistemi Sertifikaları",
      prodH2Lead: "Ürün ",
      prodH2Strong: "Portföyü",
      prodSub:
        "Sekiz ana ürün ailesinde, bünyemizde işlenen çelik kalıplar ve sekiz elastomer malzeme grubuyla numuneden seri üretime özel imalat.",
      matTitle: "9 Elastomer Malzeme Grubu",
      matList: [
        "EPDM",
        "NBR",
        "NR",
        "SBR",
        "Silikon (VMQ)",
        "Viton (FKM)",
        "Neopren (CR)",
        "Poliüretan (PU)",
        "Florosilikon (FVMQ)",
      ],
      products: [
        {
          title: "Vana Contası & O-Ring",
          desc: "DN40–DN1200 arası proses ve denizcilik vanaları için Viton (FKM), Silikon (VMQ), EPDM ve NBR esaslı yüksek sızdırmazlık contaları ve O-ringler.",
        },
        {
          title: "Titreşim & Konik Takozlar",
          desc: "İş makinaları, jeneratörler ve gemi motorları için eksenel ve radyal şok emici vulkanize metal-kauçuk titreşim ve konik takozlar.",
        },
        {
          title: "Silikon & Kauçuk Diyafram",
          desc: "Regülatör, pompa ve endüstriyel valf sistemleri için yüksek esneklik ve sızdırmazlık sunan özel kalıp silikon ve kauçuk diyaframlar.",
        },
        {
          title: "Pimli & Fıçı Kaplinler",
          desc: "Pompa, kompresör ve ağır tahrik gruplarında tork aktarımını koruyan aşınmaya dayanıklı pimli, fıçı kaplin lastikleri ve burçlar.",
        },
        {
          title: "NBR & Poliüretan Keçeler",
          desc: "Yüksek basınçlı hidrolik ve pnömatik sistemler için yırtılma direnci yüksek NBR keçeler, döküm poliüretan keçeler ve özel O-ringler.",
        },
        {
          title: "Tekerlek & Merdane Kaplama",
          desc: "Ağır yük ve konveyör hatları için çelik/alüminyum göbekli döküm poliüretan tekerlekler ile aşınmaya dayanıklı kauçuk kaplı merdaneler.",
        },
        {
          title: "Metal-Kauçuk Yapıştırma",
          desc: "Çelik, paslanmaz veya alüminyum insertlerin kumlama ve çift kat primer sonrası elastomerle tek parça vulkanizasyonu.",
        },
        {
          title: "Özel Proje & Tersine Mühendislik",
          desc: "Katalogda olmayan parçalar için mevcut numunenizden CMM taramasıyla kalıp tasarımı, ilk parça onayı ve seri imalat.",
        },
      ],
      accentSteps: [
        "Numune / Teknik Resim",
        "CMM Tarama & CAD",
        "Kalıp & Seri İmalat",
      ],
      prodCardCta: "Projeniz İçin Teklif Alın",
      modalMatLabel: "ELASTOMER GRUBU",
      modalScopeLabel: "ÜRETİM KAPSAMI",
      modalScopeValue: "Numune / CAD · CNC Kalıp · CMM Onayı",
      modalPrevAria: "Önceki ürün",
      modalNextAria: "Sonraki ürün",
      modalGalleryAria: "Ürün galerisi",
      procH2Lead: "Çalışma ",
      procH2Strong: "Süreci",
      procSub:
        "Her özel elastomer projesi, CNC kalıphanemizden 3D CMM ölçüm laboratuvarımıza kadar altı kontrollü adım ve onay noktasıyla ilerler.",
      procAriaLabel: "6 adımlık çalışma süreci",
      procPrevAria: "Önceki adım",
      procNextAria: "Sonraki adım",
      stepOutLabel: "Adım çıktısı",
      stepGateLabel: "Onay noktası",
      steps: [
        {
          code: "01",
          title: "Teknik Resim / Numune İnceleme",
          gateMini: "Kapsam & termin onayı",
          description:
            "Çalışma sıcaklığı, akışkan teması, tolerans ve üretilebilirlik gereksinimleri mühendislik ekibimizce incelenir; fizibilite ve termin planı oluşturulur.",
          output: "Teknik fizibilite raporu",
          gate: "Teknik kapsam ve termin onayı",
        },
        {
          code: "02",
          title: "Tersine Mühendislik",
          gateMini: "Ölçü & geometri onayı",
          description:
            "Teknik resmi bulunmayan fiziksel numuneden 3D CMM ile hassas ölçü alınır ve üretime hazır 3D CAD geometrisi oluşturulur.",
          output: "3D CAD ve ölçüm modeli",
          gate: "Ölçü ve geometri onayı",
        },
        {
          code: "03",
          title: "Kalıp Tasarımı",
          gateMini: "Ayrım hattı onayı",
          description:
            "Elastomer çekme payı, ayrım hattı, çapak kontrolü ve seri üretim verimliliğine uygun çelik kalıp mühendisliği tamamlanır.",
          output: "Kalıp tasarım dosyası",
          gate: "Ayrım hattı ve göz sayısı onayı",
        },
        {
          code: "04",
          title: "CNC Kalıp İmalatı",
          gateMini: "Kalıp boşluğu kontrolü",
          description:
            "Bünyemizdeki CNC işleme merkezleri, CNC torna ve tel erezyon (EDM) tezgâhlarında çelik kalıplar yüksek yüzey kalitesiyle işlenir.",
          output: "Kalıp ölçüm kaydı",
          gate: "Kalıp boşluğu ön ölçü kontrolü",
        },
        {
          code: "05",
          title: "Malzeme & Pres Üretimi",
          gateMini: "İlk numune onayı",
          description:
            "Uygun elastomer reçetesi seçilir, metal insertler kumlama ve çift kat primerle hazırlanır, hidrolik pres hattında vulkanizasyon gerçekleştirilir.",
          output: "İlk numune ve proses kaydı",
          gate: "İlk numune ve seri başlangıç onayı",
        },
        {
          code: "06",
          title: "CMM Kontrol & Raporlu Teslim",
          gateMini: "Son kalite & sevk onayı",
          description:
            "3D CMM boyutsal doğrulama, kalibreli Shore sertlik testi ve parti izlenebilirlik kaydıyla raporlu sevkiyat yapılır.",
          output: "CMM + Shore ölçüm raporu",
          gate: "Son kalite ve sevk onayı",
        },
      ],
      secH2Lead: "Altı Stratejik ",
      secH2Strong: "Sektör",
      secSub:
        "Her sektörün sıcaklık, yük, akışkan ve doğrulama gereksinimine göre elastomer reçetesi ve kalıp kararı veriyoruz.",
      sectors: [
        {
          title: "Havacılık",
          desc: "Geniş sıcaklık aralığında kararlı VMQ silikon aksamlar, dar toleranslı diyaframlar ve CMM doğrulamalı ilk parça teslimatı.",
          ariaLabel: "Havacılık uygulaması",
        },
        {
          title: "Savunma Sanayi",
          desc: "Zorlu iklim, yakıt ve titreşim koşullarına dayanıklı kapak contaları, şok izolatörleri ve gizlilik odaklı kalıp yönetimi.",
          ariaLabel: "Savunma Sanayi uygulaması",
        },
        {
          title: "Denizcilik & Gemi İnşa",
          desc: "Tuzla ve Yalova tersaneleri için usturmaça, varagele arabası ve deniz suyuna dayanıklı EPDM/neopren sızdırmazlık elemanları.",
          ariaLabel: "Denizcilik ve Gemi İnşa uygulaması",
        },
        {
          title: "Lojistik",
          desc: "Yükleme ve taşıma ekipmanları için darbe emici takozlar, titreşim izolatörleri ve aşınmaya dayanıklı poliüretan parçalar.",
          ariaLabel: "Lojistik uygulaması",
        },
        {
          title: "Demir Çelik",
          desc: "Haddehane ve çelik tesisi ekipmanları için aşınmaya dayanıklı poliüretan parçalar, hidrolik keçeler ve koruyucu körükler.",
          ariaLabel: "Demir Çelik uygulaması",
        },
        {
          title: "Ağır Sanayi",
          desc: "Yüksek basınçlı döküm poliüretan hidrolik keçeler, ağır şasi konik takozları ve toz/çamur korumalı çok boğumlu körükler.",
          ariaLabel: "Ağır Sanayi uygulaması",
        },
      ],
      sectorPrevAria: "Önceki sektör",
      sectorNextAria: "Sonraki sektör",
      refH2Strong: "Referanslar",
      refH2Rest: " ve İş Ortaklıkları",
      refSub:
        "Havacılıktan tersanelere Türkiye’nin önde gelen sanayi kuruluşları için özel elastomer ve kalıp tedarik ortağı.",
      refAriaLabel: "Referans şirketler",
      blogH2Lead: "Makaleler ve ",
      blogH2Strong: "Teknik Notlar",
      blogSub:
        "Malzeme seçimi, tersine mühendislik, kalıp toleransı ve ölçüm doğrulaması üzerine sahadan teknik paylaşımlar.",
      blogRead: "Makaleyi okuyun →",
    },
    about: {
      breadcrumb: "Hakkımızda",
      h1Lead: "Tek Çatı Altında ",
      h1Strong: "Elastomer Mühendisliği.",
      lead: "MNS Kauçuk ve Makina olarak; numune analizinden 3D CAD modellemeye, kurum içi CNC kalıphaneden 3D CMM ölçüm onaylı seri üretime kadar tüm süreci tek merkezden yönetiyoruz.",
      founder: {
        eyebrow: "KURUCU · MNS KAUÇUK",
        title: "40 yıllık üretim birikimi, yeni nesil üretim vizyonu.",
        name: "Munise Aktağ",
        role: "Kurucu / Firma Sahibi",
        photoAlt: "MNS Kauçuk Kurucusu Munise Aktağ",
        paragraphs: [
          "2026 yılında Munise Aktağ tarafından kurulan MNS Kauçuk, yaklaşık 40 yıllık aile üretim birikimini modern üretim yaklaşımıyla geleceğe taşıyor. Üretimin temel aşamalarından başlayarak 7 yıl boyunca sahada yetişen Aktağ; makina kullanımı, üretim süreçleri ve işletme yönetiminde doğrudan deneyim kazandı.",
          "Aile işletmesindeki çalışma döneminde atölye anlayışından daha sistemli ve kapasite odaklı bir üretim yapısına geçişte aktif rol üstlendi; üretim kapasitesinin ve müşteri portföyünün geliştirilmesine katkı sağladı. 2026 itibarıyla kendi vizyonunu üretime doğrudan yansıtmak amacıyla MNS Kauçuk’u kurdu.",
        ],
      },
      stats: [
        { value: "1.200 m²", label: "Toplam Üretim Alanı" },
        { value: "3", label: "Üretim Birimi" },
        { value: "17", label: "Kişilik Uzman Ekip" },
        { value: "7–10 Ton", label: "Aylık Üretim Kapasitesi" },
      ],
      storyH2Lead: "Kalıptan Seri Üretime ",
      storyH2Strong: "Tam Kontrol.",
      storyParagraphs: [
        "Özel kauçuk ve poliüretan parça üretiminde kalite yalnızca pres aşamasında belirlenmez; malzeme seçimi, çekme payı hesabı, CNC kalıp işçiliği ve ölçüm doğrulaması bir bütün olarak yönetildiğinde tekrarlanabilir sonuç alınır.",
        "Kalıphanemizi, talaşlı imalat parkurumuzu ve 3D CMM kalite kontrol altyapımızı kendi bünyemizde tutarak tedarik zincirindeki aracı kopuklukları ortadan kaldırıyoruz. Bu sayede teknik resmi bulunmayan aşınmış bir numuneden bile kısa sürede seri üretime hazır parçalar üretiyoruz.",
      ],
      pillars: [
        {
          kicker: "01 · TERSİNE MÜHENDİSLİK",
          title: "CMM Tarama & 3D CAD",
          desc: "Teknik resmi bulunmayan parçalar 3D CMM ile ölçülerek üretime uygun 3D CAD geometrisine dönüştürülür.",
        },
        {
          kicker: "02 · CNC KALIPHANE",
          title: "Kurum İçi Kalıp İmalatı",
          desc: "Hassas çelik kalıplar ve metal insertler kendi CNC işleme merkezlerimizde tek sorumlulukla işlenir.",
        },
        {
          kicker: "03 · ELASTOMER ÜRETİM",
          title: "Pres, Döküm & Ekstrüzyon",
          desc: "EPDM, NBR, FKM, VMQ ve poliüretan karışımlarla prototipten yüksek adetli seri üretime esnek hatlar.",
        },
        {
          kicker: "04 · KALİTE GÜVENCE",
          title: "İzlenebilir Ölçüm Raporu",
          desc: "İlk parça onayı (FAI), Shore A sertlik testi ve periyodik CMM kontrolüyle tutarlı sevkiyat.",
        },
      ],
      isoTitle: "Kalite ve Yönetim Sertifikaları",
      isoSub:
        "Üretim, çevre, iş güvenliği, bilgi güvenliği ve müşteri memnuniyeti süreçlerimiz UAC International Certification kapsamında belgelendirilmiştir.",
      isoCards: [
        { code: "ISO 9001:2015", name: "Kalite Yönetim Sistemi" },
        { code: "ISO 14001:2015", name: "Çevre Yönetim Sistemi" },
        { code: "ISO 45001:2018", name: "İş Sağlığı ve Güvenliği" },
        { code: "ISO 27001:2022", name: "Bilgi Güvenliği Yönetimi" },
        { code: "ISO 10002:2018", name: "Müşteri Memnuniyeti" },
      ],
      facilityKicker: "ADRES & MÜHENDİSLİK",
      facilityTitle: "Tuzla / İstanbul",
      facilityDesc:
        "Proje yönetimi, mühendislik görüşmeleri, numune kabul ve lojistik koordinasyon merkezi.",
    },
    productsPage: {
      breadcrumb: "Ürünler",
      h1Lead: "Özel Elastomer ",
      h1Strong: "Ürün Portföyü.",
      lead: "Standart katalog parçalarının ötesinde; teknik resminize veya fiziksel numunenize özel CNC kalıplarla ürettiğimiz kauçuk, poliüretan ve kauçuk-metal gruplar.",
      filterAriaLabel: "Kategori filtresi",
      filters: [
        { key: "all", label: "Tümü" },
        { key: "seal", label: "Sızdırmazlık" },
        { key: "vib", label: "Titreşim & Kaplin" },
        { key: "pu", label: "Tekerlek & Keçe" },
        { key: "bellows", label: "Profil & Kablo" },
      ],
      ctaLabel: "Teklif isteyin →",
      items: [
        {
          cat: "seal",
          img: "/assets/products/white-background/oring.webp",
          mat: "FKM · VMQ · EPDM · NBR",
          title: "Vana Contaları, O-Ring ve Sızdırmazlık",
          desc: "Hidrolik, pnömatik ve proses hatları için Viton (FKM), Silikon (VMQ), EPDM ve NBR esaslı yüksek dayanımlı vana contaları ve O-ringler.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/vibration.webp",
          mat: "NR · CR · SBR",
          title: "Titreşim & Konik Takozlar",
          desc: "Ağır makina, jeneratör ve araç şasileri için eksenel ve radyal dinamik yük sönümleyici titreşim ve konik takozlar.",
        },
        {
          cat: "seal",
          img: "/assets/products/white-background/diaphragm.webp",
          mat: "VMQ · EPDM · NBR",
          title: "Silikon & Kauçuk Diyaframlar",
          desc: "Regülatör, pompa ve endüstriyel valf sistemleri için yüksek esneklik ve sızdırmazlık sunan özel kalıp silikon ve kauçuk diyaframlar.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/coupling.webp",
          mat: "NBR · PU · NR",
          title: "Pimli, Fıçı & Yıldız Kaplinler",
          desc: "Pompa, kompresör ve ağır tahrik gruplarında tork aktarımını koruyan aşınmaya dayanıklı pimli, fıçı ve yıldız kaplin lastikleri.",
        },
        {
          cat: "pu",
          img: "/assets/products/white-background/oil-seal.webp",
          mat: "PU · FKM · NBR",
          title: "NBR & Poliüretan Keçeler / Yağ Keçeleri",
          desc: "Döner ve doğrusal hidrolik millerde yüksek aşınma, yırtılma ve ekstrüzyon direnci sunan NBR ve döküm poliüretan keçeler.",
        },
        {
          cat: "pu",
          img: "/assets/products/white-background/wheel-roller.webp",
          mat: "PU · NBR · EPDM + Çelik / Al",
          title: "Tekerlek ve Merdane Kaplama",
          desc: "Ağır yük, forklift ve konveyör hatları için metal göbekli döküm poliüretan tekerlekler ile yüksek aşınma dirençli kauçuk kaplı merdaneler.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/rubber-metal.webp",
          mat: "NBR · PU · NR + Çelik / Al",
          title: "Kauçuk-Metal Bağlı Burç ve Parçalar",
          desc: "Yüksek yapışma dayanımlı vulkanizasyon ile çelik veya alüminyum çekirdeğe bağlı kompozit burç ve bağlantı parçaları.",
        },
        {
          cat: "bellows",
          img: "/assets/products/white-background/extrusion.webp",
          mat: "EPDM · CR · VMQ",
          title: "Ekstrüzyon Profilleri ve Fitiller",
          desc: "Kabin, kapak, gemi ve endüstriyel muhafazalar için özel kesitli sürekli ekstrüzyon profilleri.",
        },
        {
          cat: "bellows",
          img: "/assets/products/white-background/cable-grommet.webp",
          mat: "EPDM · NBR · CR · VMQ",
          title: "Kablo Geçit Lastikleri & Kelepçeleri",
          desc: "Elektrik panoları, makina gövdeleri ve araç tesisatları için IP sızdırmaz kademeli, çok delikli kablo geçit lastikleri ve kauçuk kablo kelepçeleri.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/rubber-metal-2.webp",
          mat: "Özel Çelik / Al · Elastomer",
          title: "Talaşlı İmalat ve Özel Metal-Elastomer Grupları",
          desc: "CNC işleme ve kauçuk kaplamayı tek süreçte birleştiren montaja hazır mühendislik alt grupları.",
        },
      ],
      elastomersTitle: "Kullandığımız Elastomer Grupları",
      elastomers: [
        {
          name: "EPDM",
          temp: "−50 / +150 °C",
          desc: "Sıcak su, buhar, ozon ve dış ortam koşullarına yüksek dayanım.",
        },
        {
          name: "NBR",
          temp: "−30 / +100 °C",
          desc: "Mineral yağ, yakıt ve hidrolik sıvılar için dengeli endüstriyel çözüm.",
        },
        {
          name: "FKM (Viton)",
          temp: "−20 / +200 °C",
          desc: "Yüksek sıcaklık, yakıt ve agresif kimyasal proses ortamları.",
        },
        {
          name: "VMQ (Silikon)",
          temp: "−60 / +200 °C",
          desc: "Geniş sıcaklık aralığı, ozon direnci ve gıda/medikal uygulamalar.",
        },
        {
          name: "FVMQ (Florosilikon)",
          temp: "−60 / +200 °C",
          desc: "Havacılık yakıtları, yağlar, solventler ve aşırı sıcaklık ortamlarında üstün dayanım.",
        },
        {
          name: "PU (Poliüretan)",
          temp: "−30 / +80 °C",
          desc: "Üstün aşınma, yırtılma ve yüksek dinamik basınç dayanımı.",
        },
        {
          name: "NR / CR / SBR",
          temp: "−40 / +95 °C",
          desc: "Titreşim sönümleme, darbe emilimi ve kauçuk-metal takozlar.",
        },
      ],
    },
    contactPage: {
      breadcrumb: "İletişim",
      kicker: "MÜHENDİSLİK & TEKLİF İLETİŞİMİ",
      h1Lead: "Projenizi ",
      h1Strong: "Konuşalım.",
      lead: "Teknik resminizi (PDF, STEP, DXF), çalışma koşullarınızı veya numune bilginizi paylaşın; mühendislik ekibimiz ön değerlendirme ve teklif çalışmasıyla dönüş yapsın.",
      formKicker: "TEKLİF & BİLGİ TALEBİ",
      formTitle: "Bize Yazın",
      formSub:
        "Sıcaklık, akışkan, basınç, adet veya mevcut parça bilgisini eklemeniz ön değerlendirmeyi hızlandırır.",
      lblName: "Ad Soyad *",
      phName: "Adınız Soyadınız",
      lblCompany: "Firma Adı *",
      phCompany: "Şirket / Kurum",
      lblEmail: "E-posta *",
      phEmail: "ad@firma.com",
      lblPhone: "Telefon",
      phPhone: "+90 5xx xxx xx xx",
      lblTopic: "Talep Konusu",
      topics: [
        {
          value: "Teklif Talebi",
          label: "Teklif Talebi (Özel Parça / Seri Üretim)",
        },
        {
          value: "Tersine Mühendislik / Numune",
          label: "Tersine Mühendislik & Numuneden Üretim",
        },
        {
          value: "Malzeme Danışmanlığı",
          label: "Elastomer / Malzeme Seçimi Danışmanlığı",
        },
        { value: "Genel İletişim", label: "Genel İletişim" },
      ],
      lblMsg: "Proje Detayları / Mesajınız *",
      phMsg:
        "Parça türü, çalışma sıcaklığı, temas eden akışkan, tahmini adet veya sorularınız...",
      sla: "Çalışma saatleri içinde aynı gün dönüş",
      submit: "Teklif Talebi Gönder",
      directKicker: "DOĞRUDAN İLETİŞİM",
      directTitle: "Hızlı Ulaşım",
      chanMob: "MOBİL / WHATSAPP",
      chanPlant: "SABİT HAT",
      chanMail: "E-POSTA (CAD / STEP / PDF)",
      copy: "Kopyala",
      copied: "Kopyalandı",
      hoursK: "ÇALIŞMA SAATLERİ",
      hoursV: "Pzt – Cum · 08:30 – 18:00",
      asideAriaLabel: "İletişim kanalları ve adresler",
      errReq:
        "Lütfen zorunlu alanları (*) eksiksiz ve geçerli bir e-posta adresiyle doldurun.",
      okMail:
        "E-posta uygulamanız hazır mesajla açıldı. Açılmadıysa doğrudan info@mnskaucuk.com adresine yazabilirsiniz.",
      okSent:
        "Talebiniz alındı. Mühendislik ekibimiz en kısa sürede dönüş yapacaktır.",
    },
    articleUi: {
      crumbBlog: "Makaleler",
      minutes: "dk okuma",
      share: "Paylaş",
      shareLinkedinAria: "LinkedIn'de paylaş",
      shareMailAria: "E-posta ile gönder",
      shareCopyAria: "Bağlantıyı kopyala",
      copied: "Kopyalandı",
      moreLead: "Diğer ",
      moreStrong: "Makaleler",
      moreAll: "Tüm makaleler →",
      tagsAriaLabel: "Etiketler",
    },
  },
  en: {
    meta: {
      siteName: "MNS Rubber & Machinery",
      homeTitle:
        "MNS Rubber & Machinery | Custom Elastomer & Rubber Parts Manufacturing",
      homeDescription:
        "From sample to series production: custom rubber and polyurethane parts for aerospace, defense and heavy industry, backed by our in-house CNC mold shop and 3D CMM metrology.",
      aboutTitle: "About Us | MNS Rubber & Machinery",
      aboutDescription:
        "MNS Rubber & Machinery — integrated CNC mold shop, 3D CMM metrology, and custom elastomer production in Tuzla / Istanbul.",
      productsTitle: "Products | MNS Rubber & Machinery",
      productsDescription:
        "Custom rubber seals, O-rings, anti-vibration mounts, bellows, rubber-to-metal bonded parts, oil seals, and polyurethane components.",
      contactTitle: "Contact & Request a Quote | MNS Rubber & Machinery",
      contactDescription:
        "MNS Rubber & Machinery contact details, Tuzla / Istanbul address, and technical RFQ form.",
    },
    common: {
      skipToContent: "Skip to main content",
      location: "Tuzla / Istanbul",
      address:
        "Evliya Çelebi Mh. Cömert Sk. Tuzla Gemi Yan. San. Sit. F-Blok No: 32, Tuzla / Istanbul",
      nav: {
        home: "Home",
        about: "About Us",
        products: "Products",
        contact: "Contact",
      },
      navAriaLabel: "Main menu",
      footerNavAriaLabel: "Footer menu",
      menuToggleAriaLabel: "Toggle menu",
      langButtonAriaLabel: "Language selection",
      langMenuAriaLabel: "Language options",
      navCta: "Request Quote",
      quickContactAriaLabel: "Quick contact",
      barCall: "Call",
      barMail: "Email",
      barQuote: "Get a Quote",
      close: "Close",
    },
    cta: {
      eyebrow: "CONTACT",
      title: "Let's Build Your Project.",
      description:
        "Share your technical drawing (PDF, STEP, DXF) or physical sample along with operating conditions; our engineers will prepare an evaluation and quotation.",
      button: "Request a Project Quote",
      mobileLabel: "Mobile",
      landlineLabel: "Landline",
      emailLabel: "Email",
    },
    footer: {
      intro:
        "Single-roof engineering solutions for custom rubber, polyurethane, CNC mold making, and precision machining.",
      quickLinks: "Quick links",
      contact: "Contact",
      copyright: "© 2026 MNS Rubber & Machinery · All rights reserved.",
    },
    home: {
      heroVersionLabel: "Hero version",
      sealingEyebrow: "From Sample to Series Production",
      sealingTitle: ["Flawless Sealing", "at Critical Points"],
      sealingLead: "Custom-engineered rubber parts, gaskets, and sealing elements.",
      sealingProducts: "Explore Products",
      heroH1Top: "From Sample to Series Production.",
      heroH1Sub: "Your Partner in Custom Elastomers.",
      heroLead: "Flawless sealing at critical points.",
      heroQuote: "Get a Quote",
      heroCall: "Call Now",
      combAriaLabel: "Sector selection",
      combCells: [
        "Aerospace",
        "Defense",
        "Marine & Shipbuilding",
        "Logistics",
        "Iron & Steel",
        "Heavy Industry",
      ],
      certsAriaLabel:
        "ISO 9001, 14001, 45001, 27001 and 10002 Management System Certificates",
      prodH2Lead: "Product ",
      prodH2Strong: "Portfolio",
      prodSub:
        "Custom manufacturing from prototype to series across eight product families with in-house machined steel molds and eight elastomer compound groups.",
      matTitle: "9 Elastomer Compound Families",
      matList: [
        "EPDM",
        "NBR",
        "NR",
        "SBR",
        "Silicone (VMQ)",
        "Viton (FKM)",
        "Neoprene (CR)",
        "Polyurethane (PU)",
        "Fluorosilicone (FVMQ)",
      ],
      products: [
        {
          title: "Valve Gaskets & O-Rings",
          desc: "High compression-set recovery Viton (FKM), Silicone (VMQ), EPDM, and NBR valve gaskets and O-rings for DN40–DN1200 process and marine lines.",
        },
        {
          title: "Anti-Vibration & Conical Mounts",
          desc: "Axial and radial shock-absorbing rubber-to-metal bonded cylindrical and conical mounts for generators, marine engines, and heavy equipment.",
        },
        {
          title: "Silicone & Rubber Diaphragms",
          desc: "Custom-molded silicone and rubber diaphragms delivering high flexibility and tight sealing for regulators, pumps, and industrial valves.",
        },
        {
          title: "Pin & Barrel Couplings",
          desc: "Wear-resistant pin and barrel flexible coupling inserts and bushings protecting torque transmission in pumps and heavy drives.",
        },
        {
          title: "NBR & Polyurethane Seals",
          desc: "High tear-strength NBR seals, cast polyurethane hydraulic seals, and custom O-rings for high-pressure systems.",
        },
        {
          title: "PU Wheels & Rubber Rollers",
          desc: "Heavy-duty cast polyurethane load wheels with steel/aluminum hubs and wear-resistant rubber-coated industrial rollers.",
        },
        {
          title: "Rubber-to-Metal Bonding",
          desc: "Single-piece vulcanization of grit-blasted and dual-primed steel, stainless, or aluminum inserts with elastomers.",
        },
        {
          title: "Custom Projects & Reverse Eng.",
          desc: "CMM scanning from your physical sample, steel mold design, first-article inspection, and repeatable series production.",
        },
      ],
      accentSteps: ["Sample / Drawing", "CMM Scan & CAD", "Tooling & Series"],
      prodCardCta: "Request a Project Quote",
      modalMatLabel: "ELASTOMER FAMILY",
      modalScopeLabel: "MANUFACTURING SCOPE",
      modalScopeValue: "Sample / CAD · CNC Tooling · CMM Verified",
      modalPrevAria: "Previous product",
      modalNextAria: "Next product",
      modalGalleryAria: "Product gallery",
      procH2Lead: "Engineering ",
      procH2Strong: "Process",
      procSub:
        "Every custom elastomer project progresses through six controlled gates from our CNC toolroom to our 3D CMM system inspection lab.",
      procAriaLabel: "6-step engineering process",
      procPrevAria: "Previous step",
      procNextAria: "Next step",
      stepOutLabel: "Deliverable",
      stepGateLabel: "Approval gate",
      steps: [
        {
          code: "01",
          title: "Drawing / Sample Review",
          gateMini: "Scope & lead-time gate",
          description:
            "Our engineering team reviews operating temperature, media exposure, tolerances, and manufacturability to build a feasibility and lead-time plan.",
          output: "Technical feasibility report",
          gate: "Technical scope & lead-time approval",
        },
        {
          code: "02",
          title: "Reverse Engineering",
          gateMini: "Geometry approval",
          description:
            "Physical samples without drawings are accurately scanned via 3D CMM to generate production-ready 3D CAD geometry.",
          output: "3D CAD & scan model",
          gate: "Dimensional & geometry approval",
        },
        {
          code: "03",
          title: "Mold Engineering",
          gateMini: "Parting-line approval",
          description:
            "Steel mold engineering is completed accounting for elastomer shrinkage, parting line, flash control, and series efficiency.",
          output: "Mold design package",
          gate: "Parting-line & cavity approval",
        },
        {
          code: "04",
          title: "CNC Mold Manufacturing",
          gateMini: "Cavity verification",
          description:
            "Steel molds are machined to tight surface finishes on our in-house CNC machining centers, CNC lathes, and wire EDM equipment.",
          output: "Tooling inspection log",
          gate: "Pre-production cavity verification",
        },
        {
          code: "05",
          title: "Compounding & Press Molding",
          gateMini: "First-article approval",
          description:
            "The target elastomer compound is selected, metal inserts are grit-blasted and dual-primed, and parts are vulcanized on our hydraulic presses.",
          output: "First article & cure log",
          gate: "First-article & series release",
        },
        {
          code: "06",
          title: "CMM Inspection & Delivery",
          gateMini: "Final quality release",
          description:
            "Batch-traceable shipments are delivered with 3D CMM dimensional reports and calibrated Shore hardness verification.",
          output: "CMM + Shore test report",
          gate: "Final quality & dispatch release",
        },
      ],
      secH2Lead: "Six Strategic ",
      secH2Strong: "Sectors",
      secSub:
        "We tailor elastomer compounds and tooling decisions to each sector's temperature, load, fluid, and verification demands.",
      sectors: [
        {
          title: "Aerospace",
          desc: "Wide-temperature VMQ silicone assemblies, tight-tolerance diaphragms, and CMM-verified first-article deliveries.",
          ariaLabel: "Aerospace application",
        },
        {
          title: "Defense Industry",
          desc: "Hatch seals, shock isolators, and confidential tooling management engineered for harsh climates, fuels, and vibration.",
          ariaLabel: "Defense industry application",
        },
        {
          title: "Marine & Shipbuilding",
          desc: "Fenders, trolley wheels, and seawater-resistant EPDM/neoprene sealing elements for Tuzla and Yalova shipyards.",
          ariaLabel: "Marine and shipbuilding application",
        },
        {
          title: "Logistics",
          desc: "Impact buffers, vibration isolators, and wear-resistant polyurethane parts for loading and material handling equipment.",
          ariaLabel: "Logistics application",
        },
        {
          title: "Iron & Steel",
          desc: "Wear-resistant polyurethane parts, hydraulic seals, and protective bellows for rolling mill and steel plant equipment.",
          ariaLabel: "Iron and steel application",
        },
        {
          title: "Heavy Industry",
          desc: "High-pressure cast polyurethane hydraulic seals, heavy chassis conical mounts, and dust/mud-shielded bellows.",
          ariaLabel: "Heavy industry application",
        },
      ],
      sectorPrevAria: "Previous sector",
      sectorNextAria: "Next sector",
      refH2Strong: "References",
      refH2Rest: " & Industrial Partners",
      refSub:
        "Custom elastomer and tooling partner for leading aerospace, defense, shipyard, automotive, and industrial manufacturers.",
      refAriaLabel: "Reference companies",
      blogH2Lead: "Articles & ",
      blogH2Strong: "Technical Notes",
      blogSub:
        "Field engineering insights on compound selection, reverse engineering, mold tolerances, and dimensional metrology.",
      blogRead: "Read the article →",
    },
    about: {
      breadcrumb: "About Us",
      h1Lead: "Elastomer Engineering ",
      h1Strong: "Under One Roof.",
      lead: "At MNS Rubber & Machinery, we control every stage from sample analysis and 3D CAD reconstruction to in-house CNC tooling and 3D CMM-verified series production.",
      founder: {
        eyebrow: "FOUNDER · MNS RUBBER",
        title: "40 years of manufacturing heritage, next-generation vision.",
        name: "Munise Aktağ",
        role: "Founder / Owner",
        photoAlt: "MNS Rubber Founder Munise Aktağ",
        paragraphs: [
          "Founded in 2026 by Munise Aktağ, MNS Rubber carries nearly 40 years of family manufacturing heritage forward with a modern industrial approach. Having trained hands-on on the shop floor for 7 years from the fundamentals upward, Aktağ gained direct expertise in machine operation, production workflows, and plant management.",
          "During her years in the family business, she played an active role in transitioning from a traditional workshop model to a systematic, capacity-driven manufacturing structure—expanding both production output and the industrial client portfolio. In 2026, she established MNS Rubber to bring her own engineering and quality vision directly to production.",
        ],
      },
      stats: [
        { value: "1,200 m²", label: "Total Production Area" },
        { value: "3", label: "Production Units" },
        { value: "17", label: "Specialists on Team" },
        { value: "7–10 Tons", label: "Monthly Capacity" },
      ],
      storyH2Lead: "Full Control from ",
      storyH2Strong: "Tooling to Series.",
      storyParagraphs: [
        "In custom rubber and polyurethane manufacturing, repeatable precision is never achieved at the press alone. Compound selection, shrinkage compensation, steel mold accuracy, and dimensional inspection must work as one continuous loop.",
        "By keeping our CNC mold shop, metal machining, and 3D CMM inspection in-house, we eliminate multi-vendor handoffs and tolerance drift — taking even worn, undocumented samples cleanly into series production.",
      ],
      pillars: [
        {
          kicker: "01 · REVERSE ENGINEERING",
          title: "CMM Scanning & 3D CAD",
          desc: "Undocumented or worn parts are scanned via 3D CMM and reconstructed into production-ready 3D CAD.",
        },
        {
          kicker: "02 · CNC TOOLING",
          title: "In-House Mold Making",
          desc: "Precision steel molds and bonded metal inserts are machined in-house with full tolerance accountability.",
        },
        {
          kicker: "03 · ELASTOMER MOLDING",
          title: "Compression, PU & Extrusion",
          desc: "Flexible lines across EPDM, NBR, FKM, VMQ, and polyurethane from first prototype to series volumes.",
        },
        {
          kicker: "04 · QUALITY ASSURANCE",
          title: "Traceable Inspection",
          desc: "First-article inspection, Shore A hardness verification, and periodic CMM checks on every batch.",
        },
      ],
      isoTitle: "Quality & Management Certifications",
      isoSub:
        "Our quality, environmental, occupational safety, information security, and customer satisfaction systems are certified under UAC International Certification.",
      isoCards: [
        { code: "ISO 9001:2015", name: "Quality Management" },
        { code: "ISO 14001:2015", name: "Environmental Management" },
        { code: "ISO 45001:2018", name: "Occupational Health & Safety" },
        { code: "ISO 27001:2022", name: "Information Security" },
        { code: "ISO 10002:2018", name: "Customer Satisfaction" },
      ],
      facilityKicker: "HEADQUARTERS & PLANT · ISTANBUL",
      facilityTitle: "Tuzla / Istanbul",
      facilityDesc:
        "Project engineering, sample intake, technical consultations, and logistics coordination.",
    },
    productsPage: {
      breadcrumb: "Products",
      h1Lead: "Custom Elastomer ",
      h1Strong: "Product Portfolio.",
      lead: "Beyond off-the-shelf catalogs: custom rubber, polyurethane, and rubber-to-metal assemblies produced with in-house CNC tooling to your drawing or physical sample.",
      filterAriaLabel: "Category filter",
      filters: [
        { key: "all", label: "All" },
        { key: "seal", label: "Sealing" },
        { key: "vib", label: "Vibration & Couplings" },
        { key: "pu", label: "Wheels & Seals" },
        { key: "bellows", label: "Profiles & Cables" },
      ],
      ctaLabel: "Request quote →",
      items: [
        {
          cat: "seal",
          img: "/assets/products/white-background/oring.webp",
          mat: "FKM · VMQ · EPDM · NBR",
          title: "Valve Gaskets, O-Rings & Seals",
          desc: "Precision-molded Viton (FKM), Silicone (VMQ), EPDM, and NBR valve gaskets and seals for hydraulic, pneumatic, and process lines.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/vibration.webp",
          mat: "NR · CR · SBR",
          title: "Anti-Vibration & Conical Mounts",
          desc: "Dynamic axial and radial load-damping cylindrical and conical mounts for heavy machinery, generators, and industrial frames.",
        },
        {
          cat: "seal",
          img: "/assets/products/white-background/diaphragm.webp",
          mat: "VMQ · EPDM · NBR",
          title: "Silicone & Rubber Diaphragms",
          desc: "Custom-molded silicone and rubber diaphragms delivering high flexibility and tight sealing for regulators, pumps, and industrial valves.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/coupling.webp",
          mat: "NBR · PU · NR",
          title: "Pin, Barrel & Star Couplings",
          desc: "Wear-resistant pin, barrel, and spider flexible coupling inserts protecting torque transmission in pumps, compressors, and heavy drives.",
        },
        {
          cat: "pu",
          img: "/assets/products/white-background/oil-seal.webp",
          mat: "PU · FKM · NBR",
          title: "NBR & Polyurethane Oil Seals",
          desc: "High-wear, tear- and extrusion-resistant NBR and cast polyurethane sealing elements for rotary and reciprocating hydraulic shafts.",
        },
        {
          cat: "pu",
          img: "/assets/products/white-background/wheel-roller.webp",
          mat: "PU · NBR · EPDM + Steel / Al",
          title: "PU Wheels & Rubber-Coated Rollers",
          desc: "Heavy-duty cast polyurethane load wheels with metal hubs and wear-resistant rubber-coated industrial rollers for conveyor and handling lines.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/rubber-metal.webp",
          mat: "NBR · PU · NR + Steel / Al",
          title: "Rubber-to-Metal Bonded Components",
          desc: "High-adhesion vulcanized assemblies bonded to precision-machined steel or aluminum inserts.",
        },
        {
          cat: "bellows",
          img: "/assets/products/white-background/extrusion.webp",
          mat: "EPDM · CR · VMQ",
          title: "Extruded Profiles & Sealing Strips",
          desc: "Continuous custom-section profiles for enclosures, marine hatches, cabins, and industrial doors.",
        },
        {
          cat: "bellows",
          img: "/assets/products/white-background/cable-grommet.webp",
          mat: "EPDM · NBR · CR · VMQ",
          title: "Cable Grommets & Rubber Clamps",
          desc: "Stepped membrane grommets, multi-hole cable entry seals, and heavy-duty rubber cable clamps providing tight IP protection for panels and machinery.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/rubber-metal-2.webp",
          mat: "Custom Steel / Al · Elastomer",
          title: "Machined Metal-Elastomer Assemblies",
          desc: "Ready-to-install sub-assemblies combining in-house CNC metal machining and elastomer overmolding.",
        },
      ],
      elastomersTitle: "Elastomer Families We Process",
      elastomers: [
        {
          name: "EPDM",
          temp: "−50 / +150 °C",
          desc: "High resistance to hot water, steam, ozone, and outdoor weathering.",
        },
        {
          name: "NBR",
          temp: "−30 / +100 °C",
          desc: "Reliable industrial choice for mineral oils, fuels, and hydraulic fluids.",
        },
        {
          name: "FKM (Viton)",
          temp: "−20 / +200 °C",
          desc: "High temperature, fuel, and aggressive chemical process environments.",
        },
        {
          name: "VMQ (Silicone)",
          temp: "−60 / +200 °C",
          desc: "Wide thermal range, ozone stability, and food/medical grade options.",
        },
        {
          name: "FVMQ (Fluorosilicone)",
          temp: "−60 / +200 °C",
          desc: "Superior resistance to aviation fuels, oils, solvents, and extreme thermal ranges.",
        },
        {
          name: "PU (Polyurethane)",
          temp: "−30 / +80 °C",
          desc: "Superior abrasion, tear resistance, and high dynamic pressure capability.",
        },
        {
          name: "NR / CR / SBR",
          temp: "−40 / +95 °C",
          desc: "Vibration isolation, shock absorption, and bonded structural mounts.",
        },
      ],
    },
    contactPage: {
      breadcrumb: "Contact",
      kicker: "ENGINEERING & RFQ CONTACT",
      h1Lead: "Let’s Discuss ",
      h1Strong: "Your Project.",
      lead: "Share your technical drawing (PDF, STEP, DXF), operating conditions, or sample details; our engineering team will respond with an initial assessment and quote.",
      formKicker: "QUOTE & INQUIRY FORM",
      formTitle: "Send Us a Message",
      formSub:
        "Including temperature, fluid, pressure, batch size, or existing part details helps us evaluate faster.",
      lblName: "Full Name *",
      phName: "Your Full Name",
      lblCompany: "Company *",
      phCompany: "Company / Organization",
      lblEmail: "Email *",
      phEmail: "name@company.com",
      lblPhone: "Phone",
      phPhone: "+90 5xx xxx xx xx",
      lblTopic: "Inquiry Type",
      topics: [
        {
          value: "Request a Quote",
          label: "Request a Quote (Custom Part / Series)",
        },
        {
          value: "Reverse Engineering / Sample",
          label: "Reverse Engineering & Sample Production",
        },
        {
          value: "Material Selection",
          label: "Elastomer / Material Selection Advice",
        },
        { value: "General Inquiry", label: "General Inquiry" },
      ],
      lblMsg: "Project Details / Message *",
      phMsg:
        "Part type, operating temperature, fluid media, estimated quantity, or your questions...",
      sla: "Same-day response during business hours",
      submit: "Send Quote Request",
      directKicker: "DIRECT CHANNELS",
      directTitle: "Reach Us Directly",
      chanMob: "MOBILE / WHATSAPP",
      chanPlant: "LANDLINE",
      chanMail: "EMAIL (CAD / STEP / PDF)",
      copy: "Copy",
      copied: "Copied",
      hoursK: "WORKING HOURS",
      hoursV: "Mon – Fri · 08:30 – 18:00 (TRT)",
      asideAriaLabel: "Direct contact channels and address",
      errReq:
        "Please fill in all required fields (*) with a valid email address.",
      okMail:
        "Your email client has opened with a pre-filled message. If it did not open, email info@mnskaucuk.com directly.",
      okSent:
        "Your request has been sent. Our engineering team will get back to you shortly.",
    },
    articleUi: {
      crumbBlog: "Articles",
      minutes: "min read",
      share: "Share",
      shareLinkedinAria: "Share on LinkedIn",
      shareMailAria: "Send via email",
      shareCopyAria: "Copy link",
      copied: "Copied",
      moreLead: "More ",
      moreStrong: "Articles",
      moreAll: "All articles →",
      tagsAriaLabel: "Tags",
    },
  },
  de: {
    meta: {
      siteName: "MNS Kautschuk & Maschinenbau",
      homeTitle:
        "MNS Kautschuk & Maschinenbau | Spezial-Elastomere & Gummiformteile",
      homeDescription:
        "Vom Muster zur Serie: kundenspezifische Kautschuk- und Polyurethanteile für Luftfahrt, Verteidigung und Schwerindustrie – mit eigenem CNC-Formenbau und 3D-CMM-Messtechnik.",
      aboutTitle: "Über uns | MNS Kautschuk & Maschinenbau",
      aboutDescription:
        "MNS Kautschuk & Maschinenbau — eigener CNC-Formenbau, 3D CMM Messtechnik und kundenspezifische Elastomerfertigung in Tuzla / Istanbul.",
      productsTitle: "Produkte | MNS Kautschuk & Maschinenbau",
      productsDescription:
        "Kundenspezifische Gummidichtungen, O-Ringe, Schwingungsdämpfer, Faltenbälge, Gummi-Metall-Teile, Wellendichtringe und Polyurethan.",
      contactTitle: "Kontakt & Angebotsanfrage | MNS Kautschuk & Maschinenbau",
      contactDescription:
        "Kontaktinformationen, Standort Tuzla / Istanbul und technisches Angebotsformular von MNS Kautschuk & Maschinenbau.",
    },
    common: {
      skipToContent: "Zum Hauptinhalt springen",
      location: "Tuzla / Istanbul",
      address:
        "Evliya Çelebi Mh. Cömert Sk. Tuzla Gemi Yan. San. Sit. F-Blok No: 32, Tuzla / Istanbul",
      nav: {
        home: "Startseite",
        about: "Über uns",
        products: "Produkte",
        contact: "Kontakt",
      },
      navAriaLabel: "Hauptmenü",
      footerNavAriaLabel: "Fußzeilenmenü",
      menuToggleAriaLabel: "Menü öffnen oder schließen",
      langButtonAriaLabel: "Sprachauswahl",
      langMenuAriaLabel: "Sprachoptionen",
      navCta: "Angebot anfordern",
      quickContactAriaLabel: "Schnellkontakt",
      barCall: "Anrufen",
      barMail: "E-Mail",
      barQuote: "Angebot",
      close: "Schließen",
    },
    cta: {
      eyebrow: "KONTAKT",
      title: "Realisieren Sie Ihr Projekt.",
      description:
        "Senden Sie uns Ihre technische Zeichnung (PDF, STEP, DXF) oder ein physisches Muster mit den Einsatzbedingungen – unser Engineering erstellt zeitnah eine Bewertung und ein Angebot.",
      button: "Projektangebot anfordern",
      mobileLabel: "Mobil",
      landlineLabel: "Festnetz",
      emailLabel: "E-Mail",
    },
    footer: {
      intro:
        "Engineering-Lösungen aus einer Hand für Kautschuk, Polyurethan, CNC-Formenbau und Zerspanung.",
      quickLinks: "Schnellzugriff",
      contact: "Kontakt",
      copyright:
        "© 2026 MNS Kautschuk & Maschinenbau · Alle Rechte vorbehalten.",
    },
    home: {
      heroVersionLabel: "Hero-Version",
      sealingEyebrow: "Vom Muster zur Serie",
      sealingTitle: ["Perfekte Abdichtung", "an kritischen Stellen"],
      sealingLead: "Zeichnungsspezifische Gummiteile, Dichtungen und Elastomere.",
      sealingProducts: "Produkte ansehen",
      heroH1Top: "Vom Muster zur Serie.",
      heroH1Sub: "Ihr Partner für Spezial-Elastomere.",
      heroLead: "Perfekte Abdichtung an kritischen Stellen.",
      heroQuote: "Angebot anfordern",
      heroCall: "Jetzt anrufen",
      combAriaLabel: "Branchenauswahl",
      combCells: [
        "Luftfahrt",
        "Verteidigung",
        "Schiffbau & Marine",
        "Logistik",
        "Eisen & Stahl",
        "Schwerindustrie",
      ],
      certsAriaLabel:
        "ISO 9001, 14001, 45001, 27001 und 10002 Managementsystemzertifikate",
      prodH2Lead: "Produkt",
      prodH2Strong: "portfolio",
      prodSub:
        "Sonderfertigung vom Prototyp bis zur Serie in acht Produktfamilien mit eigengefertigten Stahlformen und acht Elastomergruppen.",
      matTitle: "9 Elastomer-Werkstoffgruppen",
      matList: [
        "EPDM",
        "NBR",
        "NR",
        "SBR",
        "Silikon (VMQ)",
        "Viton (FKM)",
        "Neopren (CR)",
        "Polyurethan (PU)",
        "Fluorsilikon (FVMQ)",
      ],
      products: [
        {
          title: "Ventildichtungen & O-Ringe",
          desc: "Viton- (FKM), Silikon- (VMQ), EPDM- und NBR-Ventildichtungen sowie O-Ringe mit hoher Rückstellkraft für Prozess- und Schiffsarmaturen.",
        },
        {
          title: "Schwingungs- & Konuslager",
          desc: "Axial und radial schockabsorbierende Gummi-Metall-Verbindungen und Konuslager für Generatoren, Schiffsmotoren und Schwermaschinen.",
        },
        {
          title: "Silikon- & Gummimembranen",
          desc: "Kundenspezifisch geformte Silikon- und Gummimembranen mit hoher Flexibilität und Dichtheit für Regler, Pumpen und Industrieventile.",
        },
        {
          title: "Bolzen- & Fasskupplungen",
          desc: "Verschleißfeste Bolzen- und Fasskupplungselemente sowie Buchsen zur sicheren Drehmomentübertragung in Pumpen und Antrieben.",
        },
        {
          title: "NBR- & Polyurethan-Dichtungen",
          desc: "Weiterreißfeste NBR-Dichtungen, gegossene Polyurethan-Hydraulikdichtungen und Sonder-O-Ringe für Hochdrucksysteme.",
        },
        {
          title: "PU-Räder & Gummiwalzen",
          desc: "Schwerlast-Polyurethanräder mit Stahl-/Alu-Kern sowie verschleißfeste gummibeschichtete Industriewalzen für Förder- und Produktionslinien.",
        },
        {
          title: "Gummi-Metall-Verbindungen",
          desc: "Einstückige Vulkanisation gestrahlter und zweifach grundierter Stahl-, Edelstahl- oder Aluminium-Einlegeteile.",
        },
        {
          title: "Sonderprojekte & Reverse Eng.",
          desc: "CMM-Vermessung Ihres Musters, Stahlformkonstruktion, Erstmusterprüfung und wiederholbare Serienfertigung.",
        },
      ],
      accentSteps: [
        "Muster / Zeichnung",
        "CMM-Scan & CAD",
        "Werkzeug & Serie",
      ],
      prodCardCta: "Projektangebot anfordern",
      modalMatLabel: "ELASTOMERGRUPPE",
      modalScopeLabel: "FERTIGUNGSUMFANG",
      modalScopeValue: "Muster / CAD · CNC-Formenbau · CMM-Prüfung",
      modalPrevAria: "Vorheriges Produkt",
      modalNextAria: "Nächstes Produkt",
      modalGalleryAria: "Produktgalerie",
      procH2Lead: "Fertigungs",
      procH2Strong: "prozess",
      procSub:
        "Jedes Sonderprojekt durchläuft sechs definierte Prüfstufen – vom eigenen CNC-Formenbau bis zum 3D-CMM-Messlabor.",
      procAriaLabel: "6-stufiger Fertigungsprozess",
      procPrevAria: "Vorheriger Schritt",
      procNextAria: "Nächster Schritt",
      stepOutLabel: "Ergebnis",
      stepGateLabel: "Freigabepunkt",
      steps: [
        {
          code: "01",
          title: "Zeichnungs- & Musterprüfung",
          gateMini: "Umfang & Termin",
          description:
            "Unser Engineering prüft Einsatztemperatur, Medienkontakt, Toleranzen und Herstellbarkeit für einen fundierten Projektplan.",
          output: "Technischer Machbarkeitsbericht",
          gate: "Technische Umfangs- & Terminfreigabe",
        },
        {
          code: "02",
          title: "Reverse Engineering",
          gateMini: "Geometriefreigabe",
          description:
            "Muster ohne Zeichnung werden per 3D CMM präzise erfasst und in fertigungsreife 3D-CAD-Daten überführt.",
          output: "3D-CAD- & Messmodell",
          gate: "Maß- & Geometriefreigabe",
        },
        {
          code: "03",
          title: "Werkzeugkonstruktion",
          gateMini: "Trennnahtfreigabe",
          description:
            "Stahlform-Engineering unter Berücksichtigung von Schwindung, Trennebene, Gratkontrolle und Serieneffizienz.",
          output: "Werkzeug-Konstruktionsdaten",
          gate: "Trennnaht- & Kavitätenfreigabe",
        },
        {
          code: "04",
          title: "CNC-Formenbau",
          gateMini: "Kavitätenprüfung",
          description:
            "Hochpräzise Fertigung der Stahlformen auf eigenen CNC-Bearbeitungszentren, CNC-Drehmaschinen und Drahterodieranlagen.",
          output: "Werkzeug-Messprotokoll",
          gate: "Vorabprüfung der Formkavität",
        },
        {
          code: "05",
          title: "Mischung & Pressfertigung",
          gateMini: "Erstmusterfreigabe",
          description:
            "Auswahl der Elastomermischung, Strahlen & Primern der Metallteile sowie Vulkanisation auf hydraulischen Pressen.",
          output: "Erstmuster- & Prozessprotokoll",
          gate: "Erstmuster- & Serienfreigabe",
        },
        {
          code: "06",
          title: "CMM-Prüfung & Auslieferung",
          gateMini: "Endfreigabe",
          description:
            "Chargenrückverfolgbare Lieferung inklusive 3D-CMM-Messbericht und kalibrierter Shore-Härteprüfung.",
          output: "CMM- & Shore-Prüfbericht",
          gate: "Endkontrolle & Versandfreigabe",
        },
      ],
      secH2Lead: "Sechs Schlüssel",
      secH2Strong: "branchen",
      secSub:
        "Wir stimmen Elastomerrezeptur und Werkzeugkonzept exakt auf Temperatur, Last, Medium und Prüfanforderung jeder Branche ab.",
      sectors: [
        {
          title: "Luftfahrt",
          desc: "Temperaturstabile VMQ-Silikonbauteile, eng tolerierte Membranen und CMM-geprüfte Erstmusterlieferungen.",
          ariaLabel: "Luftfahrt-Anwendung",
        },
        {
          title: "Verteidigungsindustrie",
          desc: "Klappendichtungen, Schockisolatoren und vertrauliches Werkzeugmanagement für extreme Klima- und Einsatzbedingungen.",
          ariaLabel: "Verteidigungsindustrie-Anwendung",
        },
        {
          title: "Schiffbau & Marine",
          desc: "Fender, Laufrollen und meerwasserbeständige EPDM-/Neopren-Dichtungen für Werften in Tuzla und Yalova.",
          ariaLabel: "Schiffbau- und Marine-Anwendung",
        },
        {
          title: "Logistik",
          desc: "Stoßpuffer, Schwingungsisolatoren und verschleißfeste Polyurethanteile für Verlade- und Fördertechnik.",
          ariaLabel: "Logistikanwendung",
        },
        {
          title: "Eisen & Stahl",
          desc: "Verschleißfeste Polyurethanteile, Hydraulikdichtungen und Schutzbälge für Walzwerke und Stahlwerksanlagen.",
          ariaLabel: "Anwendung in der Eisen- und Stahlindustrie",
        },
        {
          title: "Schwerindustrie",
          desc: "Hochdruck-Polyurethan-Hydraulikdichtungen, schwere Konuslager und staubgeschützte Mehrwellen-Faltenbälge.",
          ariaLabel: "Schwerindustrie-Anwendung",
        },
      ],
      sectorPrevAria: "Vorherige Branche",
      sectorNextAria: "Nächste Branche",
      refH2Strong: "Referenzen",
      refH2Rest: " & Industriepartner",
      refSub:
        "Lösungspartner für Spezial-Elastomere und Formenbau für führende Unternehmen aus Luftfahrt, Werften, Automotive und Industrie.",
      refAriaLabel: "Referenzunternehmen",
      blogH2Lead: "Fachbeiträge & ",
      blogH2Strong: "Technik-Notizen",
      blogSub:
        "Praxisnahe Einblicke zu Werkstoffwahl, Reverse Engineering, Formtoleranzen und Koordinatenmesstechnik.",
      blogRead: "Beitrag lesen →",
    },
    about: {
      breadcrumb: "Über uns",
      h1Lead: "Elastomertechnik ",
      h1Strong: "unter einem Dach.",
      lead: "Bei MNS Kautschuk & Maschinenbau steuern wir den gesamten Weg — von der Musteranalyse über 3D-CAD und eigenen CNC-Formenbau bis zur CMM-geprüften Serienfertigung.",
      founder: {
        eyebrow: "GRÜNDERIN · MNS KAUTSCHUK",
        title: "40 Jahre Fertigungserfahrung, moderne Produktionsvision.",
        name: "Munise Aktağ",
        role: "Gründerin / Inhaberin",
        photoAlt: "MNS Kautschuk Gründerin Munise Aktağ",
        paragraphs: [
          "Das 2026 von Munise Aktağ gegründete Unternehmen MNS Kautschuk führt rund 40 Jahre familiäre Fertigungstradition mit einem modernen Produktionsansatz in die Zukunft. Über 7 Jahre hinweg wuchs Aktağ von den Grundlagen an direkt in der Fertigung auf und sammelte praxisnahe Erfahrung in Maschinenbedienung, Produktionsprozessen und Betriebsführung.",
          "Im Familienbetrieb gestaltete sie den Übergang von einer handwerklichen Werkstatt hin zu einer systematischen, kapazitätsorientierten Industriestruktur aktiv mit und baute Produktionsleistung sowie Kundenportfolio aus. 2026 gründete sie MNS Kautschuk, um ihre eigene Qualitäts- und Fertigungsvision unmittelbar umzusetzen.",
        ],
      },
      stats: [
        { value: "1.200 m²", label: "Gesamtproduktionsfläche" },
        { value: "3", label: "Fertigungsbereiche" },
        { value: "17", label: "Fachkräfte im Team" },
        { value: "7–10 t", label: "Monatskapazität" },
      ],
      storyH2Lead: "Volle Kontrolle vom ",
      storyH2Strong: "Werkzeug bis zur Serie.",
      storyParagraphs: [
        "Reproduzierbare Maßhaltigkeit bei Gummi- und Polyurethanbauteilen entsteht nicht erst in der Presse — Werkstoffwahl, Schwindungsausgleich, CNC-Formenbau und Messtechnik müssen nahtlos ineinandergreifen.",
        "Da wir Formenbau, Metallbearbeitung und 3D-CMM-Prüfung im eigenen Haus bündeln, vermeiden wir Schnittstellenverluste und überführen selbst zeichnungslose Muster schnell in die Serie.",
      ],
      pillars: [
        {
          kicker: "01 · REVERSE ENGINEERING",
          title: "CMM-Scan & 3D-CAD",
          desc: "Zeichnungslose oder verschlissene Muster werden per 3D CMM erfasst und in fertigungsreife 3D-CAD-Daten überführt.",
        },
        {
          kicker: "02 · CNC-FORMENBAU",
          title: "Eigener Werkzeugbau",
          desc: "Präzisionsformen und Metall-Einlegeteile fertigen wir auf eigenen CNC-Bearbeitungszentren.",
        },
        {
          kicker: "03 · ELASTOMERFERTIGUNG",
          title: "Pressen, Guss & Extrusion",
          desc: "Flexible Linien für EPDM, NBR, FKM, VMQ und Polyurethan vom Prototyp bis zur Serienproduktion.",
        },
        {
          kicker: "04 · QUALITÄTSSICHERUNG",
          title: "Rückverfolgbare Prüfung",
          desc: "Erstmusterprüfung, Shore-A-Härteprüfung und serienbegleitende CMM-Messberichte.",
        },
      ],
      isoTitle: "Qualitäts- & Managementzertifikate",
      isoSub:
        "Unsere Prozesse in Qualität, Umwelt, Arbeitssicherheit, Informationssicherheit und Kundenzufriedenheit sind nach ISO zertifiziert.",
      isoCards: [
        { code: "ISO 9001:2015", name: "Qualitätsmanagement" },
        { code: "ISO 14001:2015", name: "Umweltmanagement" },
        { code: "ISO 45001:2018", name: "Arbeitssicherheit" },
        { code: "ISO 27001:2022", name: "Informationssicherheit" },
        { code: "ISO 10002:2018", name: "Kundenzufriedenheit" },
      ],
      facilityKicker: "HAUPTSITZ & WERK · ISTANBUL",
      facilityTitle: "Tuzla / Istanbul",
      facilityDesc:
        "Projektierung, Musterannahme, technische Beratung und Logistikkoordination.",
    },
    productsPage: {
      breadcrumb: "Produkte",
      h1Lead: "Spezial-Elastomer ",
      h1Strong: "Produktportfolio.",
      lead: "Über Standardkataloge hinaus: kundenspezifische Gummi-, Polyurethan- und Gummi-Metall-Bauteile aus eigenem CNC-Formenbau nach Zeichnung oder Muster.",
      filterAriaLabel: "Kategoriefilter",
      filters: [
        { key: "all", label: "Alle" },
        { key: "seal", label: "Dichtungen" },
        { key: "vib", label: "Schwingung & Kupplung" },
        { key: "pu", label: "Räder & Ringe" },
        { key: "bellows", label: "Profile & Kabel" },
      ],
      ctaLabel: "Angebot anfordern →",
      items: [
        {
          cat: "seal",
          img: "/assets/products/white-background/oring.webp",
          mat: "FKM · VMQ · EPDM · NBR",
          title: "Ventildichtungen, O-Ringe & Dichtelemente",
          desc: "Präzisionsdichtungen aus Viton (FKM), Silikon (VMQ), EPDM und NBR für Hydraulik-, Pneumatik- und Prozessanlagen.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/vibration.webp",
          mat: "NR · CR · SBR",
          title: "Schwingungs- & Konuslager",
          desc: "Dynamische Schwingungs-, Stoß- und Konuslager für Schwermaschinen, Aggregate und Fahrzeugrahmen.",
        },
        {
          cat: "seal",
          img: "/assets/products/white-background/diaphragm.webp",
          mat: "VMQ · EPDM · NBR",
          title: "Silikon- & Gummimembranen",
          desc: "Kundenspezifisch geformte Silikon- und Gummimembranen mit hoher Flexibilität und Dichtheit für Regler, Pumpen und Industrieventile.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/coupling.webp",
          mat: "NBR · PU · NR",
          title: "Bolzen-, Fass- & Sternkupplungen",
          desc: "Verschleißfeste Bolzen-, Fass- und Sternkupplungselemente zur sicheren Drehmomentübertragung in Pumpen und Antrieben.",
        },
        {
          cat: "pu",
          img: "/assets/products/white-background/oil-seal.webp",
          mat: "PU · FKM · NBR",
          title: "NBR- & Polyurethan-Wellendichtringe",
          desc: "Hochverschleißfeste NBR- und Polyurethan-Dicht- sowie Abstreifelemente für rotierende und lineare Hydraulikwellen.",
        },
        {
          cat: "pu",
          img: "/assets/products/white-background/wheel-roller.webp",
          mat: "PU · NBR · EPDM + Stahl / Al",
          title: "PU-Räder & Gummiwalzen-Beschichtung",
          desc: "Hochbelastbare Polyurethanräder mit Metallkern sowie verschleißfeste gummibeschichtete Industriewalzen für Förder- und Schwerlastanlagen.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/rubber-metal.webp",
          mat: "NBR · PU · NR + Stahl / Al",
          title: "Gummi-Metall-Verbundteile",
          desc: "Hochfeste Vulkanisationsverbindungen auf präzisionsgefertigten Stahl- oder Aluminiumkernen.",
        },
        {
          cat: "bellows",
          img: "/assets/products/white-background/extrusion.webp",
          mat: "EPDM · CR · VMQ",
          title: "Extrusionsprofile & Dichtbänder",
          desc: "Kundenspezifische Endlosprofile für Kabinen, Luken, Schaltschränke und Industriegehäuse.",
        },
        {
          cat: "bellows",
          img: "/assets/products/white-background/cable-grommet.webp",
          mat: "EPDM · NBR · CR · VMQ",
          title: "Kabeldurchführungen & Gummischellen",
          desc: "Stufen- und Mehrfach-Kabeldurchführungen sowie robuste Gummikabelschellen für zuverlässigen IP-Schutz in Schaltschränken und Maschinen.",
        },
        {
          cat: "vib",
          img: "/assets/products/white-background/rubber-metal-2.webp",
          mat: "Sonderstahl / Al · Elastomer",
          title: "CNC-Metall-Elastomer-Baugruppen",
          desc: "Einbaufertige Baugruppen aus eigener CNC-Metallbearbeitung und Elastomer-Umspritzung.",
        },
      ],
      elastomersTitle: "Verarbeitete Elastomergruppen",
      elastomers: [
        {
          name: "EPDM",
          temp: "−50 / +150 °C",
          desc: "Hohe Beständigkeit gegen Heißwasser, Dampf, Ozon und Witterung.",
        },
        {
          name: "NBR",
          temp: "−30 / +100 °C",
          desc: "Bewährter Standard für Mineralöle, Kraftstoffe und Hydraulikmedien.",
        },
        {
          name: "FKM (Viton)",
          temp: "−20 / +200 °C",
          desc: "Hohe Temperaturen, Kraftstoffe und aggressive Prozessmedien.",
        },
        {
          name: "VMQ (Silikon)",
          temp: "−60 / +200 °C",
          desc: "Weiter Temperaturbereich, Ozonstabilität und Lebensmittel-/Medizintechnik.",
        },
        {
          name: "FVMQ (Fluorsilikon)",
          temp: "−60 / +200 °C",
          desc: "Hervorragende Beständigkeit gegen Flugkraftstoffe, Öle, Lösungsmittel und Extremtemperaturen.",
        },
        {
          name: "PU (Polyurethan)",
          temp: "−30 / +80 °C",
          desc: "Herausragende Abrieb-, Weiterreiß- und dynamische Druckfestigkeit.",
        },
        {
          name: "NR / CR / SBR",
          temp: "−40 / +95 °C",
          desc: "Schwingungsdämpfung, Stoßaufnahme und Gummi-Metall-Lager.",
        },
      ],
    },
    contactPage: {
      breadcrumb: "Kontakt",
      kicker: "TECHNIK & ANGEBOTSANFRAGE",
      h1Lead: "Sprechen wir über ",
      h1Strong: "Ihr Projekt.",
      lead: "Senden Sie uns Ihre Zeichnung (PDF, STEP, DXF), Betriebsbedingungen oder Musterdaten; unser Ingenieurteam meldet sich mit einer ersten Bewertung und einem Angebot.",
      formKicker: "ANGEBOTS- & KONTAKTFORMULAR",
      formTitle: "Schreiben Sie uns",
      formSub:
        "Angaben zu Temperatur, Medium, Druck, Stückzahl oder Muster beschleunigen die technische Prüfung.",
      lblName: "Vor- und Nachname *",
      phName: "Ihr Vor- und Nachname",
      lblCompany: "Unternehmen *",
      phCompany: "Unternehmen / Organisation",
      lblEmail: "E-Mail *",
      phEmail: "name@unternehmen.de",
      lblPhone: "Telefon",
      phPhone: "+49 ...",
      lblTopic: "Anliegen",
      topics: [
        {
          value: "Angebotsanfrage",
          label: "Angebotsanfrage (Formteil / Serie)",
        },
        {
          value: "Reverse Engineering / Muster",
          label: "Reverse Engineering & Musterfertigung",
        },
        {
          value: "Werkstoffberatung",
          label: "Werkstoff- / Elastomerberatung",
        },
        { value: "Allgemeine Anfrage", label: "Allgemeine Anfrage" },
      ],
      lblMsg: "Projektdetails / Nachricht *",
      phMsg:
        "Bauteilart, Betriebstemperatur, Medium, Stückzahl oder Ihre Fragen...",
      sla: "Rückmeldung am selben Werktag",
      submit: "Anfrage senden",
      directKicker: "DIREKTER KONTAKT",
      directTitle: "Schnell erreichbar",
      chanMob: "MOBIL / WHATSAPP",
      chanPlant: "FESTNETZ",
      chanMail: "E-MAIL (CAD / STEP / PDF)",
      copy: "Kopieren",
      copied: "Kopiert",
      hoursK: "GESCHÄFTSZEITEN",
      hoursV: "Mo – Fr · 08:30 – 18:00 (TRT)",
      asideAriaLabel: "Direkter Kontakt und Standort",
      errReq:
        "Bitte füllen Sie alle Pflichtfelder (*) mit einer gültigen E-Mail-Adresse aus.",
      okMail:
        "Ihr E-Mail-Programm wurde mit einer vorbereiteten Nachricht geöffnet. Alternativ schreiben Sie direkt an info@mnskaucuk.com.",
      okSent:
        "Ihre Anfrage wurde übermittelt. Unser Ingenieurteam meldet sich in Kürze.",
    },
    articleUi: {
      crumbBlog: "Fachbeiträge",
      minutes: "Min. Lesezeit",
      share: "Teilen",
      shareLinkedinAria: "Auf LinkedIn teilen",
      shareMailAria: "Per E-Mail senden",
      shareCopyAria: "Link kopieren",
      copied: "Kopiert",
      moreLead: "Weitere ",
      moreStrong: "Beiträge",
      moreAll: "Alle Beiträge →",
      tagsAriaLabel: "Schlagwörter",
    },
  },
};
