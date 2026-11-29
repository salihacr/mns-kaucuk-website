(() => {
  'use strict';

  // 1) Hero Motion Reel & Pause/Play Control
  const hero = document.getElementById('v9Hero');
  const frames = Array.from(document.querySelectorAll('.v9-hero__frame'));
  const pauseBtn = document.getElementById('v9PauseBtn');
  const pauseText = document.getElementById('v9PauseText');
  const pauseIcon = document.getElementById('v9PauseIcon');
  let frameIdx = 0;
  let paused = false;

  setInterval(() => {
    if (paused) return;
    frameIdx = (frameIdx + 1) % frames.length;
    frames.forEach((f, i) => f.classList.toggle('is-active', i === frameIdx));
  }, 5500);

  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    hero.classList.toggle('is-paused', paused);
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseText.textContent = paused ? 'Oynat' : 'Duraklat';
    pauseIcon.textContent = paused ? '▶' : '❚❚';
  });

  // 2) Floating Contact Pill shrinks to Circle on Scroll + Subtle Parallax Card Slide
  const floatContact = document.getElementById('v9FloatContact');
  const parallaxCard = document.getElementById('v9ParallaxCard');
  const sustainSec = document.getElementById('disiplin');

  window.addEventListener('scroll', () => {
    if (floatContact) {
      floatContact.classList.toggle('is-compact', window.scrollY > 520);
    }
    if (parallaxCard && sustainSec && window.innerWidth > 820) {
      const r = sustainSec.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight * 0.5 - r.top) / 600));
      parallaxCard.style.transform = `translateY(${Math.round(progress * -32)}px)`;
    } else if (parallaxCard) {
      parallaxCard.style.transform = '';
    }
  }, { passive: true });

  // 3) Floating Dark Rounded Mega Menu (Exact Hutchinson Architecture)
  const MEGA = {
    industries: {
      title: 'Sektörler',
      desc: 'MNS Kauçuk, en zorlu endüstriyel ortamlarda güvenlik, sızdırmazlık ve uzun servis ömrü sağlayan özel elastomer çözümleri üretir.',
      cta: 'Sektörlerimizi keşfedin',
      href: '#sektorler',
      links: [
        ['Havacılık', 'havacilik'],
        ['Savunma Sanayi', 'savunma'],
        ['Denizcilik & Tersane', 'denizcilik'],
        ['Otomotiv', 'otomotiv'],
        ['Enerji & Proses', 'enerji'],
        ['İş Makinaları', 'ismakinalari'],
        ['Endüstriyel Makina & Raylı Sistemler', 'endustriyel']
      ]
    },
    capabilities: {
      title: 'Üretim & Kalite',
      desc: 'Gebze 1.200 m² tesisimizde CNC kalıphane, 4 hidrolik pres hattı ve Mitutoyo CMM metroloji laboratuvarı tek çatı altında çalışır.',
      cta: 'Altyapımızı inceleyin',
      href: '#notlar',
      links: [
        ['01 · Bünyede CNC Kalıphane (5 Tezgâh & EDM)', 'unit-cnc'],
        ['02 · Hidrolik Vulkanizasyon Pres Hattı (1380×1200 mm)', 'unit-pres'],
        ['03 · Mitutoyo CMM (MCOSMOS) & Shoremetre', 'unit-cmm'],
        ['8 Elastomer Malzeme Matrisi (-60/+230 °C)', 'materials'],
        ['8 Ürün Grubu Kataloğu', 'all-products']
      ]
    },
    cases: {
      title: 'Proje Örnekleri',
      desc: 'Havacılık ayak takımlarından Türk Loydu doğrulamalı tersane usturmaçalarına sahada kanıtlanmış mühendislik uygulamalarımız.',
      cta: 'Projeleri inceleyin',
      href: '#projeler',
      links: [
        ['FAF Havacılık — Ayak Takımı Silikon Aksamları', 'case-faf'],
        ['ABC Avrasya · Türk Loydu — Usturmaça & Varagele', 'case-abc'],
        ['DN40–DN1200 Kelebek Vana Contaları', 'case-vana'],
        ['22 Kurumsal İş Ortağımız', 'references']
      ]
    },
    group: {
      title: 'Kurumsal',
      desc: '40 yılı aşkın sanayi birikimi, 17 kişilik uzman ekip, Tuzla Merkez Ofis ve Gebze Üretim Tesisiyle uzun soluklu iş ortaklığı.',
      cta: 'Yaklaşımımızı keşfedin',
      href: '#disiplin',
      links: [
        ['4 Mühendislik İlkemiz & Kurucu Profili', 'principles'],
        ['Tuzla Merkez Ofis & Gebze Tesisi', 'contact'],
        ['22 Kurumsal Referans', 'references']
      ]
    },
    sites: {
      title: 'Birimlerimiz & Lokasyon',
      desc: 'Tuzla Gemi Yan Sanayi Sitesi’ndeki merkez ofisimiz ve Gebze Hasköy’deki 1.200 m² üretim tesisimizle doğrudan hizmet veriyoruz.',
      cta: 'Teklif & İletişim',
      href: '#iletisim',
      links: [
        ['Merkez Ofis — Tuzla / İstanbul (F-Blok No:32)', 'contact'],
        ['Üretim Tesisi — Gebze / Kocaeli (Hasköy)', 'contact'],
        ['CNC Kalıphane & EDM Birimi', 'unit-cnc'],
        ['Mitutoyo CMM Metroloji Laboratuvarı', 'unit-cmm']
      ]
    }
  };

  const megaEl = document.getElementById('v9Mega');
  const megaBody = document.getElementById('v9MegaBody');
  const headerShell = document.getElementById('v9HeaderShell');
  let activeMega = null;
  let lastHoverAt = 0;

  const closeMega = () => {
    activeMega = null;
    megaEl.classList.remove('is-open');
    document.querySelectorAll('[data-v9-mega]').forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-expanded', 'false');
    });
  };

  const openMega = (key, btn, fromHover = false) => {
    const m = MEGA[key];
    if (!m) return;
    activeMega = key;
    if (fromHover) lastHoverAt = Date.now();
    megaBody.innerHTML = `
      <div class="v9-mega__intro">
        <h3><span class="v9-tri"></span><span>${m.title}</span></h3>
        <p>${m.desc}</p>
        <a class="v9-pill-btn v9-pill-btn--white" href="${m.href}" data-close-mega>${m.cta}</a>
      </div>
      <ul class="v9-mega__links">
        ${m.links.map(([label, target]) => `<li><a href="#top" data-dossier="${target}">${label}</a></li>`).join('')}
      </ul>`;
    megaEl.classList.add('is-open');
    document.querySelectorAll('[data-v9-mega]').forEach((b) => {
      const isMe = b === btn;
      b.classList.toggle('is-active', isMe);
      b.setAttribute('aria-expanded', String(isMe));
    });
    megaBody.querySelectorAll('[data-close-mega]').forEach((a) => a.addEventListener('click', closeMega));
    bindDossiers(megaBody);
  };

  document.querySelectorAll('[data-v9-mega]').forEach((btn) => {
    const key = btn.getAttribute('data-v9-mega');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeMega === key && Date.now() - lastHoverAt > 450) closeMega();
      else openMega(key, btn, false);
    });
    btn.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1140) openMega(key, btn, true);
    });
  });

  headerShell?.addEventListener('mouseleave', closeMega);

  // 4) Language Toggle
  const langWrap = document.getElementById('v9LangWrap');
  const langBtn = document.getElementById('v9LangBtn');
  const langCode = document.getElementById('v9LangCode');
  const I18N = {
    TR: {
      nav_ind: 'Sektörler', nav_cap: 'Üretim & Kalite', nav_cases: 'Projeler', nav_notes: 'Kabiliyetler', nav_group: 'Kurumsal',
      float_contact: 'İletişim',
      hero_h1: 'Kritik Mühendislikte Elastomer Gücü',
      hero_p: 'En zorlu sanayi koşulları için malzeme bilimi ve hassas kalıp mühendisliği. 40 yılı aşkın deneyimle müşterilerimizin projelerini gerçeğe dönüştürüyoruz.',
      sec_ind: 'Sektörler'
    },
    EN: {
      nav_ind: 'Industries', nav_cap: 'Production & Quality', nav_cases: 'Use Cases', nav_notes: 'Capabilities', nav_group: 'Company',
      float_contact: 'Contact',
      hero_h1: 'Engineering the Critical in Elastomers',
      hero_p: 'Materials science and in-house mold engineering for the most demanding industries. Backed by 40+ years of industrial expertise.',
      sec_ind: 'Industries'
    }
  };
  langBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const o = langWrap.classList.toggle('is-open');
    langBtn.setAttribute('aria-expanded', String(o));
  });
  document.querySelectorAll('[data-v9-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      const l = b.getAttribute('data-v9-lang');
      langCode.textContent = l;
      document.documentElement.lang = l.toLowerCase();
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const k = el.getAttribute('data-i18n');
        if (I18N[l][k]) el.textContent = I18N[l][k];
      });
      langWrap.classList.remove('is-open');
    });
  });

  // 5) Mobile Drawer & Footer Sitemap Accordions
  const mobToggle = document.getElementById('v9MobToggle');
  const mobDrawer = document.getElementById('v9MobDrawer');
  mobToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    const o = mobDrawer.classList.toggle('is-open');
    mobToggle.setAttribute('aria-expanded', String(o));
  });
  document.querySelectorAll('[data-v9-close]').forEach((a) => {
    a.addEventListener('click', () => {
      mobDrawer.classList.remove('is-open');
      mobToggle.setAttribute('aria-expanded', 'false');
    });
  });
  document.querySelectorAll('[data-ft-acc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.nextElementSibling;
      const o = sub.classList.toggle('is-open');
      btn.lastElementChild.textContent = o ? '−' : '+';
    });
  });

  document.addEventListener('click', () => {
    closeMega();
    langWrap?.classList.remove('is-open');
    mobDrawer?.classList.remove('is-open');
  });

  // 6) Interactive Dossier & Contact Modals
  const DOSSIERS = {
    havacilik: { t: 'Havacılık Sektörü', b: '<p><strong>Odak:</strong> Geniş sıcaklık aralığında kararlı VMQ silikon aksamlar, yakıt/akışkan dayanımlı FKM sızdırmazlık ve kort bez takviyeli diyaframlar.</p><p><strong>Doğrulama:</strong> Bünyede CNC çelik kalıp + Mitutoyo CMM (MCOSMOS) ilk parça (FAI) raporu.</p><p><strong>Referanslar:</strong> TAAC Havacılık Teknolojileri, FAF Havacılık.</p>' },
    savunma: { t: 'Savunma Sanayi', b: '<p><strong>Odak:</strong> Zorlu iklim, yakıt ve titreşim koşullarına dayanıklı kapak contaları, metal-kauçuk şok izolatörleri ve FKM / CR çözümler.</p><p><strong>Güvence:</strong> Teknik veriler ve projeye özel çelik kalıplar gizlilik disipliniyle yönetilir.</p><p><strong>Referanslar:</strong> Altınay, TAAC Havacılık Teknolojileri.</p>' },
    denizcilik: { t: 'Denizcilik & Tersane', b: '<p><strong>Odak:</strong> Tuzla ve Yalova tersaneleri için usturmaçalar, varagele arabaları, DN40–DN1200 kelebek vana contaları ve tuzlu suya dayanıklı EPDM / Neopren parçalar.</p><p><strong>Kapasite:</strong> 1380×1200 mm tabla ve 1000 mm stroklu ağır pres hattı; Türk Loydu ortak teknik doğrulama deneyimi.</p><p><strong>Referanslar:</strong> Sefine, Sedef, Anadolu Shipyard, Tersan, ABC Avrasya.</p>' },
    otomotiv: { t: 'Otomotiv Yan Sanayi', b: '<p><strong>Odak:</strong> Süspansiyon ve mafsal burçları, toz/su koruma körükleri, kumlama ve primer kontrollü metal-kauçuk yapıştırma.</p><p><strong>Referanslar:</strong> Toyotetsu, Kale Balata.</p>' },
    enerji: { t: 'Enerji & Proses', b: '<p><strong>Odak:</strong> Sıcak su, buhar, kimyasallar ve basınç çevrimleri için DN40–DN1200 kelebek vana contaları, regülatör diyaframları ve FKM/EPDM sızdırmazlık elemanları.</p><p><strong>Referanslar:</strong> Aygaz, EAE Elektrik, Sarkuysan.</p>' },
    ismakinalari: { t: 'İş Makinaları', b: '<p><strong>Odak:</strong> Yüksek basınçlı döküm poliüretan keçeler, ağır şasi konik takozları, mafsal burçları ve çok boğumlu koruma körükleri.</p><p><strong>Referanslar:</strong> Thyssenkrupp, Astim.</p>' },
    endustriyel: { t: 'Endüstriyel Makina & Raylı Sistemler', b: '<p><strong>Odak:</strong> Kesintisiz çalışan üretim hatları için pimli kaplin lastikleri, kort bezli proses diyaframları ve Mitutoyo CMM tersine mühendislikle hızlı yedek parça.</p><p><strong>Referanslar:</strong> Mauser Packaging, Ülker, Sima Alüminyum, Sarıtaş, Hasçelik, Netlog, Trelleborg.</p>' },
    'case-faf': { t: 'FAF Havacılık — Ayak Takımı Silikon Aksamları', b: '<p>Dar geometrik toleranslar, geniş çalışma sıcaklığı ve partiler arası tutarlılık gereksinimi için çelik kalıplar bünyedeki CNC işleme merkezlerinde yüksek yüzey kalitesiyle işlendi. VMQ silikon parçalar Mitutoyo CMM ve kalibreli Shoremetre ile doğrulanarak teslim edildi.</p>' },
    'case-abc': { t: 'ABC Avrasya · Türk Loydu — Usturmaça & Varagele', b: '<p>Yüksek darbe yükü, sürekli deniz suyu teması ve UV koşullarında çalışan büyük ebatlı elastomer ve metal-kauçuk grupları; 1380×1200 mm tabla ve 1000 mm stroklu ağır pres hattında Türk Loydu ortak kontrolüyle üretildi.</p>' },
    'case-vana': { t: 'DN40–DN1200 Kelebek Vana Contaları', b: '<p>Enerji ve denizcilik vanaları için yüksek sıkıştırma geri kazanımlı EPDM, NBR ve FKM dudak geometrileri; Shore 65–75A sertlik bandında parti kontrollü seri üretim.</p>' },
    'unit-cnc': { t: '01 · Bünyede CNC Kalıphane', b: '<p>Hartford CNC İşleme Merkezi, Finetech BMV-1270-H3L, Priminer V11L, SMEC CNC Torna ve Tel Erezyon (EDM) tezgâhlarıyla çelik kalıplar ve metal insertler tamamen bünyemizde işlenir.</p>' },
    'unit-pres': { t: '02 · Hidrolik Pres Hattı & Döküm PU', b: '<p>300×300 mm’den 1380×1200 mm tablaya ve 1000 mm stroka uzanan 4 hidrolik vulkanizasyon presi ile aylık 7–10 ton esnek üretim kapasitesi.</p>' },
    'unit-cmm': { t: '03 · Mitutoyo CMM & Metroloji Laboratuvarı', b: '<p>Mitutoyo CMM (MCOSMOS) ile tersine mühendislik taraması, kalıp boşluk doğrulaması ve ilk parça (FAI) ölçüm raporu; kalibreli Shoremetre ile her partide sertlik kontrolü.</p>' },
    'all-products': { t: '8 Ürün Grubu Kataloğu', b: '<ul style="padding-left:18px;line-height:1.8;"><li><strong>01. Kelebek Vana Contası:</strong> DN40–DN1200, EPDM/NBR/FKM, Shore 65–75A</li><li><strong>02. Konik Takoz:</strong> NR/CR/SBR ağır şasi titreşim sönümleme</li><li><strong>03. Kort Bezli &amp; Silikon Diyafram:</strong> VMQ/FKM, -60 °C / +230 °C</li><li><strong>04. Pimli Kaplin &amp; Burç:</strong> NBR/PU/NR, Shore 75–92A</li><li><strong>05. Poliüretan Keçe &amp; O-Ring:</strong> Yüksek basınç &amp; aşınma direnci</li><li><strong>06. Körük &amp; Koruma Elemanları:</strong> EPDM/CR/VMQ çok boğumlu</li><li><strong>07. Metal-Kauçuk Yapıştırma:</strong> Kumlama + çift kat primer + CNC insert</li><li><strong>08. Özel Proje &amp; Tersine Mühendislik:</strong> Numuneden CMM tarama + çelik kalıp</li></ul>' },
    materials: { t: '8 Endüstriyel Elastomer Grubu', b: '<ul style="padding-left:18px;line-height:1.8;"><li><strong>EPDM:</strong> -45 / +150 °C · 40–85 ShA · Ozon, UV, sıcak su, buhar</li><li><strong>NBR (Nitril):</strong> -30 / +120 °C · 40–90 ShA · Mineral yağ, hidrolik sıvı, yakıt</li><li><strong>NR (Doğal):</strong> -50 / +85 °C · 35–85 ShA · Yüksek elastikiyet, dinamik yorulma</li><li><strong>SBR:</strong> -40 / +100 °C · 45–85 ShA · Aşınma ve darbe tamponları</li><li><strong>Silikon (VMQ):</strong> -60 / +230 °C · 30–80 ShA · Havacılık ve yüksek ısı</li><li><strong>Viton® (FKM):</strong> -20 / +220 °C · 60–90 ShA · Agresif kimyasallar &amp; vakum</li><li><strong>Neopren (CR):</strong> -35 / +110 °C · 45–85 ShA · Deniz suyu ve alev geciktirici</li><li><strong>Poliüretan (PU):</strong> -30 / +95 °C · 65 ShA – 75 ShD · Yüksek kesilme/aşınma direnci</li></ul>' },
    principles: { t: '4 Mühendislik İlkemiz & Kurumsal Yapı', b: '<p><strong>Birikim:</strong> 40+ Yıl · <strong>Alan:</strong> 1.200 m² (Gebze) · <strong>Ekip:</strong> 17 Uzman</p><ol style="padding-left:18px;line-height:1.8;"><li>Çalışma koşulunu anlamadan kalıp kesmeyiz.</li><li>Kalıp mülkiyeti ve gizlilik esastır.</li><li>Mitutoyo CMM ve Shoremetre ile ölçülmeden sevk edilmez.</li><li>Tek sipariş değil, uzun soluklu iş ortaklığı kurarız.</li></ol>' },
    references: { t: '22 Kurumsal Referansımız', b: '<p style="line-height:1.8;">TAAC Havacılık Teknolojileri · Altınay · Thyssenkrupp · Trelleborg · Aygaz · Toyotetsu · Hasçelik · Mauser Packaging Solutions · Sefine Shipyard · Sedef Shipyard · Anadolu Shipyard · Tersan · Sarkuysan · EAE Elektrik · Ülker · Kale Balata · Netlog Lojistik · Sima Alüminyum · Sarıtaş · Astim · FAF Havacılık · ABC Avrasya</p>' },
    contact: {
      t: 'İletişim & Proje Teklif Formu',
      b: `<p style="margin-top:0;font-size:14.5px;"><strong>Tuzla Merkez:</strong> Evliya Çelebi Mh. Tuzla Gemi Yan. San. Sit. F-Blok No:32 · <strong>Gebze Tesis:</strong> Hasköy Sanayi Sitesi<br><strong>Tel:</strong> +90 541 148 28 41 · +90 262 263 02 78 · <strong>E-posta:</strong> info@mnskaucuk.com</p>
      <form id="v9ContactForm" novalidate>
        <div class="v9-modal-field"><label>Ad Soyad *</label><input id="v9n" required placeholder="Adınız Soyadınız"></div>
        <div class="v9-modal-field"><label>Firma Adı *</label><input id="v9c" required placeholder="Firma Adınız"></div>
        <div class="v9-modal-field"><label>E-posta veya Telefon *</label><input id="v9e" required placeholder="ad@firma.com / +90 5XX..."></div>
        <div class="v9-modal-field"><label>Proje Özeti *</label><textarea id="v9m" rows="3" required placeholder="Ürün tipi, elastomer tercihi, çalışma koşulları"></textarea></div>
        <button type="submit" class="v9-pill-btn" style="width:100%;">Teklif Talebini Gönder</button>
        <div id="v9FormMsg" style="margin-top:12px;font-size:14px;font-weight:600;"></div>
      </form>`
    }
  };

  const modalBg = document.getElementById('v9ModalBg');
  const modalTitle = document.getElementById('v9ModalTitle');
  const modalBody = document.getElementById('v9ModalBody');

  const openDossier = (key) => {
    const d = DOSSIERS[key] || DOSSIERS['all-products'];
    modalTitle.textContent = d.t;
    modalBody.innerHTML = d.b;
    modalBg.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeMega();
    const f = document.getElementById('v9ContactForm');
    if (f) {
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('v9FormMsg');
        if (!document.getElementById('v9n').value.trim() || !document.getElementById('v9c').value.trim() || !document.getElementById('v9e').value.trim() || !document.getElementById('v9m').value.trim()) {
          msg.style.color = '#A61C1C';
          msg.textContent = 'Lütfen zorunlu alanları doldurunuz.';
          return;
        }
        msg.style.color = '#1B5E20';
        msg.textContent = `Talebiniz alındı (MNS-${Math.floor(1000 + Math.random() * 9000)}). Mühendislik ekibimiz en kısa sürede dönüş yapacaktır.`;
        f.reset();
      });
    }
  };

  const closeModal = () => {
    modalBg.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const bindDossiers = (root = document) => {
    root.querySelectorAll('[data-dossier]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openDossier(el.getAttribute('data-dossier'));
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDossier(el.getAttribute('data-dossier'));
        }
      });
    });
  };
  bindDossiers(document);

  document.querySelectorAll('[data-v9-contact]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openDossier('contact');
    });
  });

  document.getElementById('v9OpenSearch')?.addEventListener('click', () => openDossier('all-products'));
  document.getElementById('v9ModalClose')?.addEventListener('click', closeModal);
  modalBg?.addEventListener('click', (e) => { if (e.target === modalBg) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeMega(); } });
})();
