(function () {
  const I18N = {
    tr: {
      title: "MNS Kauçuk — v1 Kurumsal Sanayi · Bal Peteği Hero",
      combCells: ["Havacılık", "Savunma Sanayi", "Denizcilik & Gemi İnşa", "Otomotiv", "Enerji & Proses", "Ağır Sanayi"],
      combCertName: "Sertifikalar",
      certModalK: "UAC INTERNATIONAL CERTIFICATION · APAC / NAC",
      certModalTitle: "ISO Yönetim Sistemi Sertifikalarımız",
      certModalScope: "Kapsam: Kauçuk Malzeme Üretimi ve Talaşlı İmalat · Geçerlilik: 08.05.2026 – 07.05.2027",
      skip: "Ana içeriğe atla",
      nav: ["Ürün Portföyü", "Çalışma Süreci", "Sektörler", "Referanslar", "Makaleler"],
      navCta: "Teklif Alın",
      heroEyebrow: "KAUÇUK · POLİÜRETAN · KALIP · TALAŞLI İMALAT",
      heroH1Top: "Kalıptan Seri Üretime.",
      heroH1Sub: "Özel Elastomerde Çözüm Ortağınız.",
      heroLead: "Numuneden seri üretime; kendi CNC kalıphanemiz ve Mitutoyo CMM ölçümüyle havacılık, savunma ve ağır sanayi için özel kauçuk ve poliüretan parçalar.",
      heroCta1: "Projeniz İçin Teklif Alın",
      heroCta2: "Çalışma Sürecimiz",
      heroMeta: [
        ["8 Ürün Ailesi", "Kalıptan seri üretime"],
        ["6 Stratejik Sektör", "Havacılıktan denizciliğe"],
        ["Mitutoyo CMM", "ISO 9001 · 14001 · 45001"]
      ],
      prodH2: "Ürün <strong>Portföyü</strong>",
      prodSub: "Sekiz ana ürün ailesinde, bünyemizde işlenen çelik kalıplar ve sekiz elastomer malzeme grubuyla numuneden seri üretime özel imalat.",
      products: [
        ["Kelebek Vana Contası", "DN40–DN1200 arası proses ve denizcilik vanaları için yüksek sıkıştırma geri kazanımlı EPDM, NBR ve FKM contalar."],
        ["Konik Takoz", "İş makinaları, jeneratörler ve gemi motorları için eksenel ve radyal şok emici vulkanize metal-kauçuk takozlar."],
        ["Kort Bezli & Silikon Diyafram", "Havacılık, regülatör ve endüstriyel valf sistemleri için Nomex veya polyester kort bez takviyeli diyaframlar."],
        ["Pimli Kaplin & Burç", "Pompa, kompresör ve ağır tahrik gruplarında tork aktarımını koruyan aşınmaya dayanıklı kaplin lastikleri ve burçlar."],
        ["Poliüretan Keçe & O-Ring", "Yüksek basınçlı hidrolik silindirler için yırtılma direnci yüksek döküm poliüretan keçeler ve özel O-ringler."],
        ["Körük & Koruma Elemanları", "Hareketli milleri toz, su ve agresif ortamdan koruyan çok boğumlu elastomer körükler ve mafsal burçları."],
        ["Metal-Kauçuk Yapıştırma", "Çelik, paslanmaz veya alüminyum insertlerin kumlama ve çift kat primer sonrası elastomerle tek parça vulkanizasyonu."],
        ["Özel Proje & Tersine Mühendislik", "Katalogda olmayan parçalar için mevcut numunenizden CMM taramasıyla kalıp tasarımı, ilk parça onayı ve seri imalat."]
      ],
      prodCardCta: "Projeniz İçin Teklif Alın",
      matTitle: "8 Elastomer Malzeme Grubu",
      procH2: "Çalışma <strong>Süreci</strong>",
      procSub: "Her özel elastomer projesi, CNC kalıphanemizden Mitutoyo CMM ölçüm laboratuvarımıza kadar altı kontrollü adım ve onay noktasıyla ilerler.",
      stepOutLabel: "Adım çıktısı",
      stepGateLabel: "Onay noktası",
      steps: [
        ["ADIM 01 / 06", "Teknik Resim / Numune İnceleme", "Kapsam & termin onayı", "Çalışma sıcaklığı, akışkan teması, tolerans ve üretilebilirlik gereksinimleri mühendislik ekibimizce incelenir; fizibilite ve termin planı oluşturulur.", "Teknik fizibilite raporu", "Teknik kapsam ve termin onayı"],
        ["ADIM 02 / 06", "Tersine Mühendislik", "Ölçü & geometri onayı", "Teknik resmi bulunmayan fiziksel numuneden Mitutoyo CMM ile hassas ölçü alınır ve üretime hazır 3D CAD geometrisi oluşturulur.", "3D CAD ve ölçüm modeli", "Ölçü ve geometri onayı"],
        ["ADIM 03 / 06", "Kalıp Tasarımı", "Ayrım hattı onayı", "Elastomer çekme payı, ayrım hattı, çapak kontrolü ve seri üretim verimliliğine uygun çelik kalıp mühendisliği tamamlanır.", "Kalıp tasarım dosyası", "Ayrım hattı ve göz sayısı onayı"],
        ["ADIM 04 / 06", "CNC Kalıp İmalatı", "Kalıp boşluğu kontrolü", "Bünyemizdeki CNC işleme merkezleri, CNC torna ve tel erezyon (EDM) tezgâhlarında çelik kalıplar yüksek yüzey kalitesiyle işlenir.", "Kalıp ölçüm kaydı", "Kalıp boşluğu ön ölçü kontrolü"],
        ["ADIM 05 / 06", "Malzeme & Pres Üretimi", "İlk numune onayı", "Uygun elastomer reçetesi seçilir, metal insertler kumlama ve çift kat primerle hazırlanır, hidrolik pres hattında vulkanizasyon gerçekleştirilir.", "İlk numune ve proses kaydı", "İlk numune ve seri başlangıç onayı"],
        ["ADIM 06 / 06", "CMM Kontrol & Raporlu Teslim", "Son kalite & sevk onayı", "Mitutoyo CMM (MCOSMOS) boyutsal doğrulama, kalibreli Shore sertlik testi ve parti izlenebilirlik kaydıyla raporlu sevkiyat yapılır.", "CMM + Shore ölçüm raporu", "Son kalite ve sevk onayı"]
      ],
      secH2: "Altı Stratejik <strong>Sektör</strong>",
      secSub: "Her sektörün sıcaklık, yük, akışkan ve doğrulama gereksinimine göre elastomer reçetesi ve kalıp kararı veriyoruz.",
      sectors: [
        ["Havacılık", "Geniş sıcaklık aralığında kararlı VMQ silikon aksamlar, dar toleranslı diyaframlar ve CMM doğrulamalı ilk parça teslimatı."],
        ["Savunma Sanayi", "Zorlu iklim, yakıt ve titreşim koşullarına dayanıklı kapak contaları, şok izolatörleri ve gizlilik odaklı kalıp yönetimi."],
        ["Denizcilik & Gemi İnşa", "Tuzla ve Yalova tersaneleri için usturmaça, varagele arabası ve deniz suyuna dayanıklı EPDM/neopren sızdırmazlık elemanları."],
        ["Otomotiv", "Süspansiyon burçları, koruma körükleri ve kumlama-primer kontrollü metal-kauçuk birleşimlerde tekrarlanabilir seri üretim."],
        ["Enerji & Proses", "DN40–DN1200 kelebek vana contaları, sıcak su/buhar ve kimyasal proses hatları için FKM, EPDM ve VMQ çözümler."],
        ["Ağır Sanayi", "Yüksek basınçlı döküm poliüretan hidrolik keçeler, ağır şasi konik takozları ve toz/çamur korumalı çok boğumlu körükler."]
      ],
      refH2: "<strong>Referanslar</strong> ve İş Ortaklıkları",
      refSub: "Havacılıktan tersanelere Türkiye’nin önde gelen sanayi kuruluşları için özel elastomer ve kalıp tedarik ortağı.",
      blogH2: "Makaleler ve <strong>Teknik Notlar</strong>",
      blogSub: "Malzeme seçimi, tersine mühendislik, kalıp toleransı ve ölçüm doğrulaması üzerine sahadan teknik paylaşımlar.",
      articles: [
        ["MALZEME SEÇİMİ · TEKNİK NOT 01", "Elastomer seçiminde çalışma koşulu nasıl okunur?", "Sıcaklık çevrimi, akışkan teması, basınç ve dinamik yük verilerini birlikte değerlendirerek EPDM, NBR, FKM, VMQ ve PU arasında doğru polimeri seçme rehberi."],
        ["METROLOJİ & CAD · TEKNİK NOT 02", "Tersine mühendislikte CMM ile ölçülebilirlik", "Teknik resmi bulunmayan veya aşınmış bir numuneden Mitutoyo CMM taramasıyla 3D CAD geometrisine ve ilk parça onayına giden doğrulama adımları."],
        ["KALIP & PROSES · TEKNİK NOT 03", "Kalıp tasarımı ve seri üretim arasında tolerans yönetimi", "Elastomer çekme payı hesabı, ayrım hattı konumu, çapak kontrolü ve hidrolik pres parametrelerinin tekrarlanabilir parça kalitesine etkisi."]
      ],
      blogLink: "Teknik bilgi isteyin →",
      ctaEyebrow: "İLETİŞİM",
      ctaK: { mobile: "Mobil", plant: "Tesis · Gebze", mail: "E-posta" },
      ctaH2: "Projenizi Hayata Geçirelim.",
      ctaDesc: "Teknik resminizi (PDF, STEP, DXF) veya fiziksel numunenizi çalışma koşullarıyla paylaşın; mühendislik ekibimiz ön değerlendirme ve teklif çalışmasını başlatsın.",
      ctaBtn: "Projeniz İçin Teklif Alın",
      ftIntro: "Kauçuk, poliüretan, CNC kalıp ve talaşlı imalat alanlarında tek çatı altında mühendislik çözümleri.",
      ftQuick: "Hızlı bağlantılar",
      ftContact: "İletişim",
      ftCopy: "© 2026 MNS Kauçuk ve Makina · Tüm hakları saklıdır.",
      ftBack: "Tasarım seçimine dön"
    },
    en: {
      title: "MNS Rubber & Machinery — Custom Elastomer & Honeycomb Hero",
      combCells: ["Aerospace", "Defense", "Marine & Shipbuilding", "Automotive", "Energy & Process", "Heavy Industry"],
      combCertName: "Certificates",
      certModalK: "UAC INTERNATIONAL CERTIFICATION · APAC / NAC",
      certModalTitle: "ISO Management System Certificates",
      certModalScope: "Scope: Rubber Material Production and Machining · Valid: 08.05.2026 – 07.05.2027",
      skip: "Skip to main content",
      nav: ["Product Portfolio", "Engineering Process", "Sectors", "References", "Articles"],
      navCta: "Request Quote",
      heroEyebrow: "RUBBER · POLYURETHANE · TOOLING · CNC MACHINING",
      heroH1Top: "From Tooling to Series.",
      heroH1Sub: "Your Partner in Custom Elastomers.",
      heroLead: "From sample to series production: custom rubber and polyurethane parts for aerospace, defense and heavy industry, backed by our in-house CNC mold shop and Mitutoyo CMM metrology.",
      heroCta1: "Request a Project Quote",
      heroCta2: "Our Engineering Process",
      heroMeta: [
        ["8 Product Families", "From tooling to series"],
        ["6 Strategic Sectors", "Aerospace to marine"],
        ["Mitutoyo CMM", "ISO 9001 · 14001 · 45001"]
      ],
      prodH2: "Product <strong>Portfolio</strong>",
      prodSub: "Custom manufacturing from prototype to series across eight product families with in-house machined steel molds and eight elastomer compound groups.",
      products: [
        ["Butterfly Valve Liners", "High compression-set recovery EPDM, NBR, and FKM liners for DN40–DN1200 process and marine valves."],
        ["Conical Mounts", "Axial and radial shock-absorbing rubber-to-metal bonded mounts for generators, marine engines, and heavy equipment."],
        ["Fabric & Silicone Diaphragms", "Nomex or polyester fabric-reinforced diaphragms for aerospace, pressure regulators, and industrial valve assemblies."],
        ["Pin Couplings & Bushings", "Wear-resistant flexible coupling inserts and bushings protecting torque transmission in pumps and heavy drives."],
        ["Polyurethane Seals & O-Rings", "High tear-strength cast polyurethane hydraulic seals and custom O-rings for high-pressure cylinders."],
        ["Bellows & Protective Boots", "Multi-convolution elastomer bellows and joint boots shielding moving shafts from dust, water, and aggressive media."],
        ["Rubber-to-Metal Bonding", "Single-piece vulcanization of grit-blasted and dual-primed steel, stainless, or aluminum inserts with elastomers."],
        ["Custom Projects & Reverse Eng.", "CMM scanning from your physical sample, steel mold design, first-article inspection, and repeatable series production."]
      ],
      prodCardCta: "Request a Project Quote",
      matTitle: "8 Elastomer Compound Families",
      procH2: "Engineering <strong>Process</strong>",
      procSub: "Every custom elastomer project progresses through six controlled gates from our CNC toolroom to our Mitutoyo CMM inspection lab.",
      stepOutLabel: "Deliverable",
      stepGateLabel: "Approval gate",
      steps: [
        ["STEP 01 / 06", "Drawing / Sample Review", "Scope & lead-time gate", "Our engineering team reviews operating temperature, media exposure, tolerances, and manufacturability to build a feasibility and lead-time plan.", "Technical feasibility report", "Technical scope & lead-time approval"],
        ["STEP 02 / 06", "Reverse Engineering", "Geometry approval", "Physical samples without drawings are accurately scanned on our Mitutoyo CMM to generate production-ready 3D CAD geometry.", "3D CAD & scan model", "Dimensional & geometry approval"],
        ["STEP 03 / 06", "Mold Engineering", "Parting-line approval", "Steel mold engineering is completed accounting for elastomer shrinkage, parting line, flash control, and series efficiency.", "Mold design package", "Parting-line & cavity approval"],
        ["STEP 04 / 06", "CNC Mold Manufacturing", "Cavity verification", "Steel molds are machined to tight surface finishes on our in-house CNC machining centers, CNC lathes, and wire EDM equipment.", "Tooling inspection log", "Pre-production cavity verification"],
        ["STEP 05 / 06", "Compounding & Press Molding", "First-article approval", "The target elastomer compound is selected, metal inserts are grit-blasted and dual-primed, and parts are vulcanized on our hydraulic presses.", "First article & cure log", "First-article & series release"],
        ["STEP 06 / 06", "CMM Inspection & Delivery", "Final quality release", "Batch-traceable shipments are delivered with Mitutoyo CMM (MCOSMOS) dimensional reports and calibrated Shore hardness verification.", "CMM + Shore test report", "Final quality & dispatch release"]
      ],
      secH2: "Six Strategic <strong>Sectors</strong>",
      secSub: "We tailor elastomer compounds and tooling decisions to each sector's temperature, load, fluid, and verification demands.",
      sectors: [
        ["Aerospace", "Wide-temperature VMQ silicone assemblies, tight-tolerance diaphragms, and CMM-verified first-article deliveries."],
        ["Defense Industry", "Hatch seals, shock isolators, and confidential tooling management engineered for harsh climates, fuels, and vibration."],
        ["Marine & Shipbuilding", "Fenders, trolley wheels, and seawater-resistant EPDM/neoprene sealing elements for Tuzla and Yalova shipyards."],
        ["Automotive", "Repeatable series production for suspension bushings, protective boots, and grit-blasted rubber-to-metal assemblies."],
        ["Energy & Process", "DN40–DN1200 butterfly valve liners and FKM, EPDM, and VMQ seals for hot water, steam, and chemical process lines."],
        ["Heavy Industry", "High-pressure cast polyurethane hydraulic seals, heavy chassis conical mounts, and dust/mud-shielded bellows."]
      ],
      refH2: "<strong>References</strong> & Industrial Partners",
      refSub: "Custom elastomer and tooling partner for leading aerospace, defense, shipyard, automotive, and industrial manufacturers.",
      blogH2: "Articles & <strong>Technical Notes</strong>",
      blogSub: "Field engineering insights on compound selection, reverse engineering, mold tolerances, and dimensional metrology.",
      articles: [
        ["COMPOUND SELECTION · NOTE 01", "Reading operating conditions for elastomer selection", "A practical guide to evaluating temperature cycles, fluid contact, pressure, and dynamic loads when choosing between EPDM, NBR, FKM, VMQ, and PU."],
        ["METROLOGY & CAD · NOTE 02", "Measurable reverse engineering with Mitutoyo CMM", "Validation steps from a worn or undocumented physical sample to 3D CAD geometry, cavity verification, and first-article approval."],
        ["TOOLING & PROCESS · NOTE 03", "Managing tolerances between mold design and series runs", "How shrinkage calculation, parting-line placement, flash control, and press parameters govern repeatable part quality."]
      ],
      blogLink: "Request technical brief →",
      ctaEyebrow: "CONTACT",
      ctaK: { mobile: "Mobile", plant: "Plant · Gebze", mail: "Email" },
      ctaH2: "Let's Build Your Project.",
      ctaDesc: "Share your technical drawing (PDF, STEP, DXF) or physical sample along with operating conditions; our engineers will prepare an evaluation and quotation.",
      ctaBtn: "Request a Project Quote",
      ftIntro: "Single-roof engineering solutions for custom rubber, polyurethane, CNC mold making, and precision machining.",
      ftQuick: "Quick links",
      ftContact: "Contact",
      ftCopy: "© 2026 MNS Rubber & Machinery · All rights reserved.",
      ftBack: "Back to design gallery"
    },
    de: {
      title: "MNS Kautschuk & Maschinenbau — Spezial-Elastomere & Waben-Hero",
      combCells: ["Luftfahrt", "Verteidigung", "Schiffbau & Marine", "Automobil", "Energie & Prozess", "Schwerindustrie"],
      combCertName: "Zertifikate",
      certModalK: "UAC INTERNATIONAL CERTIFICATION · APAC / NAC",
      certModalTitle: "ISO-Managementsystemzertifikate",
      certModalScope: "Geltungsbereich: Kautschukproduktion & Zerspanung · Gültig: 08.05.2026 – 07.05.2027",
      skip: "Zum Hauptinhalt springen",
      nav: ["Produktportfolio", "Prozess", "Branchen", "Referenzen", "Fachbeiträge"],
      navCta: "Angebot anfordern",
      heroEyebrow: "KAUTSCHUK · POLYURETHAN · FORMENBAU · CNC-FERTIGUNG",
      heroH1Top: "Vom Werkzeug zur Serie.",
      heroH1Sub: "Ihr Partner für Spezial-Elastomere.",
      heroLead: "Vom Muster zur Serie: kundenspezifische Kautschuk- und Polyurethanteile für Luftfahrt, Verteidigung und Schwerindustrie – mit eigenem CNC-Formenbau und Mitutoyo-CMM-Messtechnik.",
      heroCta1: "Projektangebot anfordern",
      heroCta2: "Unser Fertigungsprozess",
      heroMeta: [
        ["8 Produktfamilien", "Vom Werkzeug zur Serie"],
        ["6 Schlüsselbranchen", "Luftfahrt bis Schiffbau"],
        ["Mitutoyo CMM", "ISO 9001 · 14001 · 45001"]
      ],
      prodH2: "Produkt<strong>portfolio</strong>",
      prodSub: "Sonderfertigung vom Prototyp bis zur Serie in acht Produktfamilien mit eigengefertigten Stahlformen und acht Elastomergruppen.",
      products: [
        ["Absperrklappen-Manschetten", "EPDM-, NBR- und FKM-Dichtungen mit hoher Rückstellkraft für Prozess- und Schiffsarmaturen von DN40 bis DN1200."],
        ["Konuslager & Schwingungsdämpfer", "Axial und radial schockabsorbierende Gummi-Metall-Verbindungen für Generatoren, Schiffsmotoren und Maschinen."],
        ["Gewebe- & Silikonmembranen", "Nomex- oder polyesterverstärkte Membranen für Luftfahrt, Druckregler und industrielle Ventilsysteme."],
        ["Bolzenkupplungen & Buchsen", "Verschleißfeste Kupplungselemente und Buchsen zur sicheren Drehmomentübertragung in Pumpen und Antrieben."],
        ["Polyurethan-Dichtungen & O-Ringe", "Weiterreißfeste gegossene Polyurethan-Hydraulikdichtungen und Sonder-O-Ringe für Hochdruckzylinder."],
        ["Faltenbälge & Schutzelemente", "Mehrwellige Elastomer-Faltenbälge zum Schutz beweglicher Wellen vor Staub, Wasser und aggressiven Medien."],
        ["Gummi-Metall-Verbindungen", "Einstückige Vulkanisation gestrahlter und zweifach grundierter Stahl-, Edelstahl- oder Aluminium-Einlegeteile."],
        ["Sonderprojekte & Reverse Eng.", "CMM-Vermessung Ihres Musters, Stahlformkonstruktion, Erstmusterprüfung und wiederholbare Serienfertigung."]
      ],
      prodCardCta: "Projektangebot anfordern",
      matTitle: "8 Elastomer-Werkstoffgruppen",
      procH2: "Fertigungs<strong>prozess</strong>",
      procSub: "Jedes Sonderprojekt durchläuft sechs definierte Prüfstufen – vom eigenen CNC-Formenbau bis zum Mitutoyo-CMM-Messlabor.",
      stepOutLabel: "Ergebnis",
      stepGateLabel: "Freigabepunkt",
      steps: [
        ["SCHRITT 01 / 06", "Zeichnungs- & Musterprüfung", "Umfang & Termin", "Unser Engineering prüft Einsatztemperatur, Medienkontakt, Toleranzen und Herstellbarkeit für einen fundierten Projektplan.", "Technischer Machbarkeitsbericht", "Technische Umfangs- & Terminfreigabe"],
        ["SCHRITT 02 / 06", "Reverse Engineering", "Geometriefreigabe", "Muster ohne Zeichnung werden per Mitutoyo CMM präzise erfasst und in fertigungsreife 3D-CAD-Daten überführt.", "3D-CAD- & Messmodell", "Maß- & Geometriefreigabe"],
        ["SCHRITT 03 / 06", "Werkzeugkonstruktion", "Trennnahtfreigabe", "Stahlform-Engineering unter Berücksichtigung von Schwindung, Trennebene, Gratkontrolle und Serieneffizienz.", "Werkzeug-Konstruktionsdaten", "Trennnaht- & Kavitätenfreigabe"],
        ["SCHRITT 04 / 06", "CNC-Formenbau", "Kavitätenprüfung", "Hochpräzise Fertigung der Stahlformen auf eigenen CNC-Bearbeitungszentren, CNC-Drehmaschinen und Drahterodieranlagen.", "Werkzeug-Messprotokoll", "Vorabprüfung der Formkavität"],
        ["SCHRITT 05 / 06", "Mischung & Pressfertigung", "Erstmusterfreigabe", "Auswahl der Elastomermischung, Strahlen & Primern der Metallteile sowie Vulkanisation auf hydraulischen Pressen.", "Erstmuster- & Prozessprotokoll", "Erstmuster- & Serienfreigabe"],
        ["SCHRITT 06 / 06", "CMM-Prüfung & Auslieferung", "Endfreigabe", "Chargenrückverfolgbare Lieferung inklusive Mitutoyo-CMM-Messbericht (MCOSMOS) und kalibrierter Shore-Härteprüfung.", "CMM- & Shore-Prüfbericht", "Endkontrolle & Versandfreigabe"]
      ],
      secH2: "Sechs Schlüssel<strong>branchen</strong>",
      secSub: "Wir stimmen Elastomerrezeptur und Werkzeugkonzept exakt auf Temperatur, Last, Medium und Prüfanforderung jeder Branche ab.",
      sectors: [
        ["Luftfahrt", "Temperaturstabile VMQ-Silikonbauteile, eng tolerierte Membranen und CMM-geprüfte Erstmusterlieferungen."],
        ["Verteidigungsindustrie", "Klappendichtungen, Schockisolatoren und vertrauliches Werkzeugmanagement für extreme Klima- und Einsatzbedingungen."],
        ["Schiffbau & Marine", "Fender, Laufrollen und meerwasserbeständige EPDM-/Neopren-Dichtungen für Werften in Tuzla und Yalova."],
        ["Automobilindustrie", "Wiederholbare Serienfertigung für Fahrwerksbuchsen, Schutzbälge und gestrahlte Gummi-Metall-Baugruppen."],
        ["Energie & Prozesstechnik", "DN40–DN1200 Klappenmanschetten sowie FKM-, EPDM- und VMQ-Lösungen für Heißwasser, Dampf und Chemieanlagen."],
        ["Schwerindustrie", "Hochdruck-Polyurethan-Hydraulikdichtungen, schwere Konuslager und staubgeschützte Mehrwellen-Faltenbälge."]
      ],
      refH2: "<strong>Referenzen</strong> & Industriepartner",
      refSub: "Lösungspartner für Spezial-Elastomere und Formenbau für führende Unternehmen aus Luftfahrt, Werften, Automotive und Industrie.",
      blogH2: "Fachbeiträge & <strong>Technik-Notizen</strong>",
      blogSub: "Praxisnahe Einblicke zu Werkstoffwahl, Reverse Engineering, Formtoleranzen und Koordinatenmesstechnik.",
      articles: [
        ["WERKSTOFFWAHL · NOTIZ 01", "Einsatzbedingungen für die Elastomerwahl richtig bewerten", "Leitfaden zur gemeinsamen Bewertung von Temperaturzyklen, Medienkontakt, Druck und dynamischer Last für EPDM, NBR, FKM, VMQ und PU."],
        ["MESSTECHNIK & CAD · NOTIZ 02", "Messbares Reverse Engineering mit Mitutoyo CMM", "Prüfschritte vom verschlissenen Muster bis zur 3D-CAD-Geometrie, Kavitätenkontrolle und Erstmusterfreigabe."],
        ["WERKZEUG & PROZESS · NOTIZ 03", "Toleranzmanagement zwischen Formenbau und Serie", "Wie Schwindungsberechnung, Trennebene, Gratkontrolle und Pressparameter die reproduzierbare Bauteilqualität bestimmen."]
      ],
      blogLink: "Fachinformation anfordern →",
      ctaEyebrow: "KONTAKT",
      ctaK: { mobile: "Mobil", plant: "Werk · Gebze", mail: "E-Mail" },
      ctaH2: "Realisieren Sie Ihr Projekt.",
      ctaDesc: "Senden Sie uns Ihre technische Zeichnung (PDF, STEP, DXF) oder ein physisches Muster mit den Einsatzbedingungen – unser Engineering erstellt zeitnah eine Bewertung und ein Angebot.",
      ctaBtn: "Projektangebot anfordern",
      ftIntro: "Engineering-Lösungen aus einer Hand für Kautschuk, Polyurethan, CNC-Formenbau und Zerspanung.",
      ftQuick: "Schnellzugriff",
      ftContact: "Kontakt",
      ftCopy: "© 2026 MNS Kautschuk & Maschinenbau · Alle Rechte vorbehalten.",
      ftBack: "Zurück zur Designauswahl"
    }
  };

  let curLang = 'tr';
  let curStep = 0;

  const tabs = Array.from(document.querySelectorAll('.p-tab'));
  const pCard = document.getElementById('pCard');
  const firstStep = pCard.querySelector('.proc-step');
  const panels = tabs.map((tab, i) => {
    const panel = i === 0 ? firstStep : firstStep.cloneNode(true);
    if (i > 0) pCard.appendChild(panel);
    panel.inert = i !== 0;
    tab.id = `process-tab-${i + 1}`;
    tab.setAttribute('aria-controls', pCard.id);
    return panel;
  });

  function renderSteps(data) {
    panels.forEach((panel, i) => {
      const [, title, , description, output, gate] = data.steps[i];
      panel.querySelector('h3').textContent = title;
      panel.querySelector('p').textContent = description;
      panel.querySelector('.g-box span').textContent = data.stepOutLabel;
      panel.querySelector('.g-box strong').textContent = output;
      panel.querySelector('.g-box.ok span').textContent = data.stepGateLabel;
      panel.querySelector('.g-box.ok strong').textContent = gate;
    });
  }

  renderSteps(I18N[curLang]);
  pCard.setAttribute('aria-labelledby', tabs[curStep].id);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function pick(idx, focus, animate = true) {
    const steps = I18N[curLang].steps;
    curStep = (idx + steps.length) % steps.length;
    tabs.forEach((t, k) => {
      t.setAttribute('aria-selected', k === curStep ? 'true' : 'false');
      t.tabIndex = k === curStep ? 0 : -1;
    });
    panels.forEach((panel, k) => { panel.inert = k !== curStep; });
    pCard.setAttribute('aria-labelledby', tabs[curStep].id);
    if (animate && window.gsap && !reduced.matches) {
      window.gsap.fromTo(panels[curStep], { opacity: 0.45 }, { opacity: 1, duration: 0.22, overwrite: true });
    }
    if (focus) tabs[curStep].focus();
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i, false));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick(i + 1, true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick(i - 1, true); }
    });
  });

  function applyLang(lang) {
    if (!I18N[lang]) return;
    curLang = lang;
    const d = I18N[lang];
    document.documentElement.lang = lang;
    document.title = d.title;

    const skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = d.skip;

    document.querySelectorAll('#navLinks a').forEach((a, i) => { if (d.nav[i]) a.textContent = d.nav[i]; });
    const navCta = document.getElementById('navCta');
    if (navCta) navCta.textContent = d.navCta;

    const eyebrow = document.querySelector('.hero-eyebrow');
    if (eyebrow) eyebrow.textContent = d.heroEyebrow;
    const heroH1 = document.getElementById('hero-h1');
    if (heroH1) heroH1.innerHTML = `${d.heroH1Top} <strong>${d.heroH1Sub}</strong>`;
    const heroLead = document.querySelector('.hero-lead');
    if (heroLead) heroLead.textContent = d.heroLead;
    const heroBtns = document.querySelectorAll('.hero-links a');
    if (heroBtns[0]) heroBtns[0].textContent = d.heroCta1;
    if (heroBtns[1]) heroBtns[1].textContent = d.heroCta2;

    document.querySelectorAll('.factory-meta > div').forEach((div, i) => {
      if (d.heroMeta[i]) div.innerHTML = `<strong>${d.heroMeta[i][0]}</strong>${d.heroMeta[i][1]}`;
    });

    const capH2 = document.getElementById('cap-h2');
    if (capH2) capH2.innerHTML = d.prodH2;
    const prodP = document.querySelector('#urunler .sec-p');
    if (prodP) prodP.textContent = d.prodSub;
    document.querySelectorAll('#urunler .cap-card').forEach((card, i) => {
      if (!d.products[i]) return;
      const h3 = card.querySelector('h3');
      const p = card.querySelector('p');
      if (h3) h3.textContent = d.products[i][0];
      if (p) p.textContent = d.products[i][1];
    });
    const cardCta = document.querySelector('#urunler .ac-link');
    if (cardCta) cardCta.innerHTML = `${d.prodCardCta} <span aria-hidden="true">→</span>`;
    const AC_STEPS = {
      tr: ['Numune / Teknik Resim', 'CMM Tarama & CAD', 'Kalıp & Seri İmalat'],
      en: ['Sample / Drawing', 'CMM Scan & CAD', 'Tooling & Series'],
      de: ['Muster / Zeichnung', 'CMM-Scan & CAD', 'Werkzeug & Serie']
    };
    document.querySelectorAll('#urunler .ac-steps li').forEach((li, i) => {
      const t = (AC_STEPS[lang] || AC_STEPS.tr)[i];
      if (t) li.innerHTML = `<span>${String(i + 1).padStart(2, '0')}</span>${t}`;
    });
    const matTitle = document.querySelector('.mat-strip h3');
    if (matTitle) matTitle.textContent = d.matTitle;

    const procH2 = document.getElementById('proc-h2');
    if (procH2) procH2.innerHTML = d.procH2;
    const procP = document.querySelector('#surec .sec-p');
    if (procP) procP.textContent = d.procSub;
    tabs.forEach((t, i) => {
      const s = d.steps[i];
      if (!s) return;
      const name = t.querySelector('.p-name');
      const mini = t.querySelector('.p-gate-mini');
      if (name) name.textContent = s[1];
      if (mini) mini.textContent = s[2];
    });
    renderSteps(d);
    pick(curStep, false, false);

    const secH2 = document.getElementById('sec-h2');
    if (secH2) secH2.innerHTML = d.secH2;
    const secP = document.querySelector('#sektorler .sec-p');
    if (secP) secP.textContent = d.secSub;
    document.querySelectorAll('#sektorler .sec-card').forEach((card, i) => {
      if (!d.sectors[i]) return;
      const h3 = card.querySelector('h3');
      const p = card.querySelector('p');
      if (h3) h3.textContent = d.sectors[i][0];
      if (p) p.textContent = d.sectors[i][1];
    });

    const refH2 = document.getElementById('ref-h2');
    if (refH2) refH2.innerHTML = d.refH2;
    const refP = document.querySelector('#referanslar .sec-p');
    if (refP) refP.textContent = d.refSub;

    const blogH2 = document.getElementById('blog-h2');
    if (blogH2) blogH2.innerHTML = d.blogH2;
    const blogP = document.querySelector('#makaleler .sec-p');
    if (blogP) blogP.textContent = d.blogSub;
    document.querySelectorAll('#makaleler .blog-card').forEach((card, i) => {
      if (!d.articles[i]) return;
      const meta = card.querySelector('.blog-meta');
      const h3 = card.querySelector('h3');
      const p = card.querySelector('p');
      const a = card.querySelector('a');
      if (meta) meta.textContent = d.articles[i][0];
      if (h3) h3.textContent = d.articles[i][1];
      if (p) p.textContent = d.articles[i][2];
      if (a) a.textContent = d.blogLink;
    });

    const ctaEyebrow = document.querySelector('.cta-eyebrow');
    if (ctaEyebrow) ctaEyebrow.textContent = d.ctaEyebrow;
    const ctaH2 = document.getElementById('cta-h2');
    if (ctaH2) ctaH2.textContent = d.ctaH2;
    const ctaP = document.querySelector('#iletisim .cta-flex p');
    if (ctaP) ctaP.textContent = d.ctaDesc;
    const ctaBtn = document.querySelector('#iletisim .btn-gold-lg');
    if (ctaBtn) ctaBtn.textContent = d.ctaBtn;
    document.querySelectorAll('#iletisim [data-cta-k]').forEach((el) => { if (d.ctaK) el.textContent = d.ctaK[el.dataset.ctaK]; });

    const ftIntro = document.querySelector('.mns-footer__intro');
    if (ftIntro) ftIntro.textContent = d.ftIntro;
    const ftHeadings = document.querySelectorAll('.mns-footer h3');
    if (ftHeadings[0]) ftHeadings[0].textContent = d.ftQuick;
    if (ftHeadings[1]) ftHeadings[1].textContent = d.ftContact;
    document.querySelectorAll('.mns-footer__links a').forEach((a, i) => { if (d.nav[i]) a.textContent = d.nav[i]; });
    const ftCopy = document.querySelector('.mns-footer__bottom span');
    if (ftCopy) ftCopy.textContent = d.ftCopy;
    const ftBack = document.querySelector('.mns-footer__bottom a');
    if (ftBack) ftBack.textContent = d.ftBack;

    document.querySelectorAll('.cell[data-s] .cell__name').forEach((el, i) => {
      if (d.combCells && d.combCells[i]) el.textContent = d.combCells[i];
    });
    const certName = document.getElementById('combCertName');
    if (certName && d.combCertName) certName.textContent = d.combCertName;
    const certK = document.getElementById('certModalK');
    if (certK && d.certModalK) certK.textContent = d.certModalK;
    const certTitle = document.getElementById('certModalTitle');
    if (certTitle && d.certModalTitle) certTitle.textContent = d.certModalTitle;
    const certScope = document.getElementById('certModalScope');
    if (certScope && d.certModalScope) certScope.textContent = d.certModalScope;

    const langCode = document.getElementById('langCode');
    if (langCode) langCode.textContent = lang.toUpperCase();
    document.querySelectorAll('.lang-opt').forEach((opt) => {
      const active = opt.dataset.lang === lang;
      opt.classList.toggle('is-active', active);
      opt.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    try { localStorage.setItem('mns_v1_lang', lang); } catch (_) {}
  }

  // Honeycomb sector selection + smooth hero background crossfade
  const combCells = Array.from(document.querySelectorAll('.cell[data-s]'));
  const heroBgs = Array.from(document.querySelectorAll('.hero__bg .bg[data-bg]'));
  const selectCombCell = (slug, focus) => {
    combCells.forEach((c) => {
      const on = c.dataset.s === slug;
      c.setAttribute('aria-selected', on ? 'true' : 'false');
      c.tabIndex = on ? 0 : -1;
      if (on && focus) c.focus();
    });
    if (heroBgs.length) {
      const target = heroBgs.find((bg) => bg.dataset.bg === slug);
      if (target) {
        heroBgs.forEach((bg) => bg.classList.toggle('is-on', bg === target));
      }
    }
  };
  combCells.forEach((c, i) => {
    c.addEventListener('click', () => selectCombCell(c.dataset.s, false));
    c.addEventListener('keydown', (ev) => {
      let n = null;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') n = combCells[(i + 1) % combCells.length];
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') n = combCells[(i - 1 + combCells.length) % combCells.length];
      if (ev.key === 'Home') n = combCells[0];
      if (ev.key === 'End') n = combCells[combCells.length - 1];
      if (n) { ev.preventDefault(); selectCombCell(n.dataset.s, true); }
    });
  });

  // Hero otomatik geçiş: sektör görselleri sırayla, yavaş ve yumuşak geçişle; ilgili petek hücresi seçili olur
  (() => {
    const heroEl = document.querySelector('.hero');
    const bgWrap = document.querySelector('.hero__bg');
    const comb = document.querySelector('.comb');
    if (!heroEl || !combCells.length || !heroBgs.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const INTERVAL = 2500;      // her sektör ekranda ~2.5 sn
    const FIRST_DELAY = 4500;   // açılışta önce genel atölye görseli
    const RESUME_AFTER = 15000; // kullanıcı seçim yaparsa 15 sn bekle
    let i = -1, timer = null, hovering = false, inView = true, pausedUntil = 0;
    const next = () => {
      i = (i + 1) % combCells.length;
      selectCombCell(combCells[i].dataset.s, false);
    };
    const canRun = () => !hovering && inView && !document.hidden && Date.now() >= pausedUntil;
    const schedule = (delay) => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (canRun()) { next(); schedule(INTERVAL); } else schedule(1000); }, delay);
    };
    const userPicked = (cell) => {
      i = combCells.indexOf(cell);
      pausedUntil = Date.now() + RESUME_AFTER;
      bgWrap?.classList.add('is-fast');
      setTimeout(() => bgWrap?.classList.remove('is-fast'), 700);
      schedule(RESUME_AFTER);
    };
    combCells.forEach((c) => {
      c.addEventListener('click', () => userPicked(c));
      c.addEventListener('keydown', (ev) => ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(ev.key) && setTimeout(() => {
        const sel = combCells.find((x) => x.getAttribute('aria-selected') === 'true');
        if (sel) userPicked(sel);
      }, 0));
    });
    comb?.addEventListener('mouseenter', () => { hovering = true; });
    comb?.addEventListener('mouseleave', () => { hovering = false; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => { inView = entries[0].isIntersecting; }, { threshold: 0.25 }).observe(heroEl);
    }
    schedule(FIRST_DELAY);
  })();

  // Professional Language Dropdown
  const langDd = document.getElementById('langDd');
  const langBtn = document.getElementById('langBtn');
  const setLangOpen = (open) => {
    if (!langDd || !langBtn) return;
    langDd.classList.toggle('is-open', open);
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  langBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setLangOpen(!langDd.classList.contains('is-open'));
  });
  document.querySelectorAll('.lang-opt').forEach((opt) => {
    opt.addEventListener('click', () => {
      applyLang(opt.dataset.lang);
      setLangOpen(false);
    });
  });
  document.addEventListener('click', (e) => {
    if (langDd && !langDd.contains(e.target)) setLangOpen(false);
  });

  try {
    const saved = localStorage.getItem('mns_v1_lang');
    if (saved && I18N[saved] && saved !== 'tr') applyLang(saved);
  } catch (_) {}

  window.addEventListener('DOMContentLoaded', () => {
    if (!window.gsap || !document.getElementById('heroPulse')) return;
    const mm = window.gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      window.gsap.fromTo('#heroPulse', { xPercent: -100 }, { xPercent: 285, duration: 3.2, repeat: -1, ease: 'power1.inOut' });
    });
  });

  // Precision flush-align .brand-sub letter-spacing to exact .brand-title width
  const fitBrandSubs = () => {
    document.querySelectorAll('.brand-text').forEach((box) => {
      const title = box.querySelector('.brand-title');
      const sub = box.querySelector('.brand-sub');
      if (!title || !sub) return;
      sub.style.letterSpacing = '0px';
      sub.style.marginRight = '0px';
      const titleW = title.getBoundingClientRect().width - 3.5;
      const subW = sub.getBoundingClientRect().width;
      const gaps = Math.max(1, sub.textContent.trim().length - 1);
      const ls = (titleW - subW) / gaps;
      if (ls > 0 && ls < 16) {
        sub.style.letterSpacing = `${ls.toFixed(3)}px`;
        sub.style.marginRight = `-${ls.toFixed(3)}px`;
      }
    });
  };
  fitBrandSubs();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBrandSubs);
  window.addEventListener('load', fitBrandSubs);
  window.addEventListener('resize', fitBrandSubs);

  // Swiss-Industrial Product Gallery Lightbox
  const PROD_MEDIA = [
    { img: '../assets/products/white-background/oring.webp', mat: 'EPDM · NBR · FKM' },
    { img: '../assets/products/white-background/vibration.webp', mat: 'NR · CR · SBR' },
    { img: '../assets/products/white-background/bellows.webp', mat: 'VMQ · FKM' },
    { img: '../assets/products/white-background/rubber-metal.webp', mat: 'NBR · PU · NR' },
    { img: '../assets/products/white-background/oil-seal.webp', mat: 'PU · FKM · NBR' },
    { img: '../assets/products/white-background/extrusion.webp', mat: 'EPDM · CR · VMQ' },
    { img: '../assets/products/white-background/rubber-metal-2.webp', mat: 'Çelik / Al · Elastomer' }
  ];
  const PM_UI = {
    tr: { matLbl: 'ELASTOMER GRUBU', procLbl: 'ÜRETİM KAPSAMI', proc: 'Numune / CAD · CNC Kalıp · CMM Onayı' },
    en: { matLbl: 'ELASTOMER FAMILY', procLbl: 'MANUFACTURING SCOPE', proc: 'Sample / CAD · CNC Tooling · CMM Verified' },
    de: { matLbl: 'ELASTOMERGRUPPE', procLbl: 'FERTIGUNGSUMFANG', proc: 'Muster / CAD · CNC-Formenbau · CMM-Prüfung' }
  };
  const prodModal = document.getElementById('prodModal');
  const pmImg = document.getElementById('pmImg');
  const pmTitle = document.getElementById('pmTitle');
  const pmDesc = document.getElementById('pmDesc');
  const pmMatLbl = document.getElementById('pmMatLbl');
  const pmMat = document.getElementById('pmMat');
  const pmProcLbl = document.getElementById('pmProcLbl');
  const pmProc = document.getElementById('pmProc');
  const pmThumbs = document.getElementById('pmThumbs');
  const pmPrev = document.getElementById('pmPrev');
  const pmNext = document.getElementById('pmNext');
  const pmClose = document.getElementById('pmClose');
  let pmIdx = 0;
  let lastProdTrigger = null;

  const renderProdModal = (idx) => {
    pmIdx = (idx + PROD_MEDIA.length) % PROD_MEDIA.length;
    const item = PROD_MEDIA[pmIdx];
    const d = I18N[curLang] || I18N.tr;
    const ui = PM_UI[curLang] || PM_UI.tr;
    const [title, desc] = d.products[pmIdx] || ['', ''];
    if (pmImg) { pmImg.src = item.img; pmImg.alt = title; }
    if (pmTitle) pmTitle.textContent = title;
    if (pmDesc) pmDesc.textContent = desc;
    if (pmMatLbl) pmMatLbl.textContent = ui.matLbl;
    if (pmMat) pmMat.textContent = item.mat;
    if (pmProcLbl) pmProcLbl.textContent = ui.procLbl;
    if (pmProc) pmProc.textContent = ui.proc;
    if (pmThumbs) {
      pmThumbs.querySelectorAll('.pm-thumb').forEach((btn, i) => {
        btn.setAttribute('aria-selected', i === pmIdx ? 'true' : 'false');
        btn.setAttribute('aria-label', (d.products[i] || [''])[0]);
      });
    }
  };

  if (pmThumbs) {
    PROD_MEDIA.forEach((m, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pm-thumb';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', 'false');
      b.innerHTML = `<img src="${m.img}" alt="" loading="lazy" />`;
      b.addEventListener('click', () => renderProdModal(i));
      pmThumbs.appendChild(b);
    });
  }

  const setProdModal = (open, idx, trigger) => {
    if (!prodModal) return;
    if (open) {
      lastProdTrigger = trigger || lastProdTrigger;
      renderProdModal(typeof idx === 'number' ? idx : pmIdx);
      prodModal.hidden = false;
      document.body.style.overflow = 'hidden';
      pmClose?.focus();
    } else {
      prodModal.hidden = true;
      document.body.style.overflow = '';
      lastProdTrigger?.focus();
    }
  };

  document.querySelectorAll('.cap-card--item[data-prod]').forEach((card) => {
    const idx = Number(card.dataset.prod);
    card.addEventListener('click', () => setProdModal(true, idx, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setProdModal(true, idx, card);
      }
    });
  });
  pmPrev?.addEventListener('click', () => renderProdModal(pmIdx - 1));
  pmNext?.addEventListener('click', () => renderProdModal(pmIdx + 1));
  pmClose?.addEventListener('click', () => setProdModal(false));
  prodModal?.addEventListener('click', (e) => { if (e.target === prodModal) setProdModal(false); });

  const menuBtn = document.getElementById('menuBtn');
  const navBar = document.getElementById('navBar');
  const header = document.querySelector('.site-header');
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 0);
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);
  updateHeader();
  const setNav = (open) => {
    navBar.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
  };
  menuBtn.addEventListener('click', () => setNav(!navBar.classList.contains('open')));
  document.querySelectorAll('#navLinks a, #navCta').forEach(a => a.addEventListener('click', () => setNav(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 820 && navBar.classList.contains('open')) setNav(false); });
  document.addEventListener('keydown', e => {
    if (prodModal && !prodModal.hidden) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); renderProdModal(pmIdx - 1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); renderProdModal(pmIdx + 1); return; }
    }
    if (e.key === 'Escape') {
      if (prodModal && !prodModal.hidden) setProdModal(false);
      if (langDd?.classList.contains('is-open')) {
        setLangOpen(false);
        langBtn?.focus();
      }
      if (navBar.classList.contains('open')) {
        setNav(false);
        menuBtn.focus();
      }
    }
  });
})();

;
(() => {
  const footer = document.querySelector('.mns-footer');
  const header = document.querySelector('.site-header');
  const cta = document.querySelector('.cta-band, .cta-bar, .cta-navy, .prefooter');
  if (!footer || !cta) return;
  const update = () => {
    document.documentElement.style.setProperty('--mns-footer-height', `${footer.offsetHeight}px`);
    const ribbon = header ? header.querySelector('.top-ribbon') : null;
    const ribbonH = ribbon && !header.classList.contains('is-scrolled') ? ribbon.offsetHeight : 0;
    document.documentElement.style.setProperty('--mns-header-height', `${header ? header.offsetHeight - ribbonH : 82}px`);
  };
  window.addEventListener('resize', update);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(update);
    observer.observe(footer);
    if (header) observer.observe(header);
  }
  update();
})();

;
// Odak halkası yalnızca Tab ile gezinirken görünsün; fare, ok tuşları ve Esc sonrası gizli kalsın
(() => {
  const root = document.documentElement;
  // Sadece Tab: ok tuşları sayfa kaydırma ve pencere içi geçişlerde de kullanıldığı için halkayı tetiklemesin
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab') root.classList.add('kb-nav'); }, true);
  document.addEventListener('pointerdown', () => root.classList.remove('kb-nav'), true);
})();

;
// Sektör kartları → ayrıntı penceresi (büyük görsel + açıklama)
(() => {
  const cards = Array.from(document.querySelectorAll('#sektorler .sec-card'));
  if (!cards.length) return;
  const bg = document.createElement('div');
  bg.className = 'sm-bg';
  bg.hidden = true;
  bg.innerHTML = `
    <div class="sm-box" role="dialog" aria-modal="true" aria-labelledby="smTitle">
      <div class="sm-media">
        <img id="smImg" alt="">
        <span class="sm-count" id="smCount"></span>
        <button type="button" class="sm-close" id="smClose" aria-label="Kapat">×</button>
        <div class="sm-title"><h2 id="smTitle"></h2></div>
      </div>
      <div class="sm-body">
        <p id="smDesc"></p>
        <div class="sm-actions">
          <button type="button" class="sm-arrow" id="smPrev" aria-label="Önceki sektör">←</button>
          <button type="button" class="sm-arrow" id="smNext" aria-label="Sonraki sektör">→</button>
          <a href="#iletisim" class="btn-gold" id="smCta"></a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(bg);
  const $ = (id) => bg.querySelector('#' + id);
  let idx = 0, lastCard = null;
  const imgOf = (card) => {
    const ph = card.querySelector('.corp-ph');
    const m = ph && getComputedStyle(ph).backgroundImage.match(/url\(["']?(.*?)["']?\)/);
    return m ? m[1].replace(/-960\.webp$/, '-1920.webp') : '';
  };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fill = () => {
    const card = cards[idx];
    $('smImg').src = imgOf(card);
    $('smImg').alt = card.querySelector('.corp-ph')?.getAttribute('aria-label') || '';
    $('smTitle').textContent = card.querySelector('h3')?.textContent || '';
    $('smDesc').textContent = card.querySelector('p')?.textContent || '';
    $('smCount').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    $('smCta').textContent = document.getElementById('navCta')?.textContent || 'Teklif Alın';
  };
  let swapT = 0;
  const show = (i, animate) => {
    idx = (i + cards.length) % cards.length;
    if (!animate || reduceMotion) { fill(); return; }
    // sektörler arası geçiş: içerik yumuşakça kaybolup yenisi belirir
    bg.classList.add('is-swapping');
    clearTimeout(swapT);
    swapT = setTimeout(() => {
      fill();
      const img = $('smImg');
      const done = () => bg.classList.remove('is-swapping');
      if (img.complete) requestAnimationFrame(done); else { img.onload = done; img.onerror = done; setTimeout(done, 600); }
    }, 220);
  };
  let closeT = 0;
  const open = (i, card) => {
    clearTimeout(closeT);
    lastCard = card; show(i, false); bg.hidden = false;
    document.body.style.overflow = 'hidden';
    void bg.offsetWidth; // geçişin başlaması için yeniden çizim
    bg.classList.add('is-open');
    $('smClose').focus({ preventScroll: true });
  };
  const close = () => {
    bg.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastCard) lastCard.focus({ preventScroll: true });
    closeT = setTimeout(() => { bg.hidden = true; }, reduceMotion ? 0 : 380);
  };
  cards.forEach((card, i) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', () => open(i, card));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i, card); } });
  });
  $('smClose').addEventListener('click', close);
  $('smPrev').addEventListener('click', () => show(idx - 1, true));
  $('smNext').addEventListener('click', () => show(idx + 1, true));
  $('smCta').addEventListener('click', close);
  bg.addEventListener('click', (e) => { if (e.target === bg) close(); });
  document.addEventListener('keydown', (e) => {
    if (bg.hidden || !bg.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1, true);
    else if (e.key === 'ArrowRight') show(idx + 1, true);
  });
})();

;
// Mobil: hero aksiyonları + alt iletişim çubuğu (metinler dil ile senkron, çubuk hero'dan sonra görünür)
(() => {
  const TXT = {
    tr: { quote: 'Teklif Alın', call: 'Hemen Ara', barCall: 'Ara', barMail: 'E-posta', barQuote: 'Teklif Al' },
    en: { quote: 'Get a Quote', call: 'Call Now', barCall: 'Call', barMail: 'Email', barQuote: 'Get a Quote' },
    de: { quote: 'Angebot anfordern', call: 'Jetzt anrufen', barCall: 'Anrufen', barMail: 'E-Mail', barQuote: 'Angebot' }
  };
  const root = document.documentElement;
  const paint = () => {
    const t = TXT[root.lang] || TXT.tr;
    document.querySelectorAll('[data-mx]').forEach((el) => { if (t[el.dataset.mx]) el.textContent = t[el.dataset.mx]; });
  };
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['lang'] });
  paint();

  const bar = document.querySelector('.m-bar');
  const hero = document.querySelector('.hero');
  const contact = document.getElementById('iletisim');
  if (!bar || !hero || !('IntersectionObserver' in window)) return;
  let heroVisible = true, contactVisible = false;
  const update = () => {
    const on = !heroVisible && !contactVisible && !document.body.classList.contains('nav-open');
    bar.classList.toggle('is-visible', on);
    document.body.classList.toggle('mbar-on', on);
  };
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }, { threshold: 0.15 }).observe(hero);
  if (contact) new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; update(); }, { threshold: 0.2 }).observe(contact);
  new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();

;
// Mobil: yatay vitrinlere nokta göstergesi + çalışma sürecine ileri/geri butonları
(() => {
  const mq = window.matchMedia('(max-width: 820px)');

  // --- Vitrin göstergesi ---
  const setupDots = (track, theme) => {
    if (!track) return;
    const items = Array.from(track.children);
    if (items.length < 2) return;
    const dots = document.createElement('div');
    dots.className = 'car-dots' + (theme ? ` car-dots--${theme}` : '');
    dots.setAttribute('aria-hidden', 'true');
    items.forEach((item) => {
      const d = document.createElement('button');
      d.type = 'button'; d.tabIndex = -1;
      d.addEventListener('click', () => {
        track.scrollTo({ left: track.scrollLeft + item.getBoundingClientRect().left - track.getBoundingClientRect().left - 20, behavior: 'smooth' });
      });
      dots.appendChild(d);
    });
    track.after(dots);
    let raf = 0;
    const update = () => {
      raf = 0;
      const start = track.getBoundingClientRect().left + 20;
      let best = 0, bestDist = Infinity;
      items.forEach((it, i) => {
        const dist = Math.abs(it.getBoundingClientRect().left - start);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      // sona gelindiyse son noktayı seç
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = items.length - 1;
      dots.querySelectorAll('button').forEach((b, i) => b.classList.toggle('is-active', i === best));
    };
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  };
  setupDots(document.querySelector('#urunler .cap-grid'));
  setupDots(document.querySelector('#sektorler .sec-grid'), 'dark');

  // --- Çalışma süreci ileri/geri ---
  const tabs = Array.from(document.querySelectorAll('.p-tab'));
  const card = document.getElementById('pCard');
  if (!tabs.length || !card) return;
  const nav = document.createElement('div');
  nav.className = 'proc-nav';
  nav.innerHTML = `
    <button type="button" class="proc-nav__btn" data-dir="-1" aria-label="Önceki adım"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>
    <span class="proc-nav__count mono" aria-live="polite"></span>
    <button type="button" class="proc-nav__btn proc-nav__btn--next" data-dir="1" aria-label="Sonraki adım"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`;
  card.after(nav);
  const cur = () => Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
  const paint = () => {
    const i = cur();
    nav.querySelector('.proc-nav__count').textContent = `${String(i + 1).padStart(2, '0')} / ${String(tabs.length).padStart(2, '0')}`;
    nav.querySelector('[data-dir="-1"]').disabled = i === 0;
    nav.querySelector('[data-dir="1"]').disabled = i === tabs.length - 1;
  };
  nav.addEventListener('click', (e) => {
    const b = e.target.closest('.proc-nav__btn');
    if (!b || b.disabled) return;
    const n = cur() + Number(b.dataset.dir);
    if (tabs[n]) tabs[n].click();
  });
  new MutationObserver(paint).observe(tabs[0].parentElement, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
  paint();
})();

// --- Logo alt yazısı "MNS KAUÇUK" yazı logosuyla aynı yerde başlayıp bitsin ---
// Harf aralığı sabit (0.02em); yazı boyutu, yazı logosunun genişliğine göre ölçeklenir.
(() => {
  const LS = 0.02; // em (CSS'teki .brand-sub letter-spacing ile aynı)
  const fit = () => {
    document.querySelectorAll('.brand-text').forEach((box) => {
      const title = box.querySelector('.brand-title');
      const sub = box.querySelector('.brand-sub');
      if (!title || !sub) return;
      sub.style.fontSize = '';
      sub.style.marginRight = '';
      const titleW = title.getBoundingClientRect().width;
      const fs = parseFloat(getComputedStyle(sub).fontSize);
      const subW = sub.getBoundingClientRect().width - LS * fs; // sondaki harf aralığı görünmez
      if (!titleW || !subW || !fs) return;
      const nfs = fs * titleW / subW;
      sub.style.fontSize = `${nfs}px`;
      sub.style.marginRight = `${-LS * nfs}px`;
    });
  };
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener('load', fit);
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 100); });
})();
