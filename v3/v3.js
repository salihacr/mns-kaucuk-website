(() => {
  'use strict';

  // 1) Sticky Header Scroll Behavior (Aktaş: transparent+topbar -> compact solid white 64px)
  const header = document.getElementById('v7Header');
  const onScroll = () => {
    if (window.scrollY > 60) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2) Full-Bleed Hero Slider (3 slides, arrows, counter 1/3, keyboard, autoplay)
  const slides = Array.from(document.querySelectorAll('.v7-slide'));
  const idxEl = document.getElementById('heroIdx');
  let curSlide = 0;
  let timer = null;

  const showSlide = (n) => {
    curSlide = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === curSlide));
    if (idxEl) idxEl.textContent = String(curSlide + 1);
  };

  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => showSlide(curSlide + 1), 6200);
  };

  document.getElementById('heroPrev')?.addEventListener('click', () => { showSlide(curSlide - 1); resetTimer(); });
  document.getElementById('heroNext')?.addEventListener('click', () => { showSlide(curSlide + 1); resetTimer(); });
  resetTimer();

  // 3) Language Switcher (TR / EN)
  const langWrap = document.getElementById('langWrap');
  const langBtn = document.getElementById('langBtn');
  const langCurrent = document.getElementById('langCurrent');
  const i18n = {
    TR: {
      brand_sub: 'güç · kalite · güven',
      nav_home: 'Anasayfa',
      nav_corp: 'Kurumsal',
      nav_products: 'Ürünler',
      nav_catalog: 'Katalog',
      nav_contact: 'İletişim',
      btn_search: 'Ürün Arama',
      btn_all_products: 'Tüm Ürünleri Gör',
      btn_more: 'Daha Fazla',
      hero_t1: 'Her Uygulamada Maksimum Dayanım',
      hero_s1: 'Kendi CNC kalıphanemiz, 4 hidrolik pres hattımız ve Mitutoyo CMM doğrulamamızla zorlu sanayi koşullarına özel elastomer çözümleri.',
      hero_t2: 'Mühendislikte Hassasiyet, Üretimde Güven',
      hero_s2: '1380×1200 mm tablaya uzanan pres altyapısı ve 8 farklı elastomer grubuyla prototipten seri üretime kesintisiz kalite.',
      hero_t3: 'Kritik Sektörlerde Güvenilir Performans',
      hero_s3: 'Havacılık, savunma, denizcilik, otomotiv ve enerji sektörlerinde 40 yılı aşkın saha deneyimiyle yanınızdayız.'
    },
    EN: {
      brand_sub: 'power · quality · trust',
      nav_home: 'Home',
      nav_corp: 'Corporate',
      nav_products: 'Products',
      nav_catalog: 'Catalog',
      nav_contact: 'Contact',
      btn_search: 'Product Search',
      btn_all_products: 'View All Products',
      btn_more: 'Read More',
      hero_t1: 'Maximum Durability in Every Application',
      hero_s1: 'Custom elastomer engineering with in-house CNC mold shop, 4 hydraulic presses, and Mitutoyo CMM verification.',
      hero_t2: 'Precision in Engineering, Trust in Production',
      hero_s2: 'From low-volume prototypes to series runs across 8 elastomer families and platen sizes up to 1380×1200 mm.',
      hero_t3: 'Reliable Performance Across Critical Sectors',
      hero_s3: 'Over 40 years of industrial heritage serving aerospace, defence, marine shipyards, automotive, and energy.'
    }
  };

  langBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = langWrap.classList.toggle('is-open');
    langBtn.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-set-lang');
      langCurrent.textContent = lang;
      document.documentElement.lang = lang.toLowerCase();
      document.querySelectorAll('[data-set-lang]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const dict = i18n[lang];
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const k = el.getAttribute('data-i18n');
        if (dict[k]) el.textContent = dict[k];
      });
      langWrap.classList.remove('is-open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', () => {
    langWrap?.classList.remove('is-open');
    langBtn?.setAttribute('aria-expanded', 'false');
  });

  // 4) Mobile Menu Drawer & Accordion
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileToggle?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-mob-acc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.nextElementSibling;
      const open = sub.classList.toggle('is-open');
      btn.querySelector('span').textContent = open ? '−' : '+';
    });
  });
  document.querySelectorAll('[data-close-drawer]').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer?.classList.remove('is-open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // 5) Product & Elastomer Search / Catalog Modal
  const PRODUCTS = [
    { id: 'vana', cat: 'sizdirmazlik', name: 'Kelebek Vana Contası', img: '../assets/opt/p-oring-960.webp', desc: 'DN40–DN1200 arası proses ve denizcilik vanaları için yüksek sıkıştırma geri kazanımlı contalar.', spec: 'EPDM · NBR · FKM | Shore 65–75A' },
    { id: 'takoz', cat: 'titresim', name: 'Konik Takoz & Titreşim Takozları', img: '../assets/opt/p-vibration-960.webp', desc: 'İş makinaları, jeneratör ve gemi motorları için eksenel ve radyal şok emici metal-kauçuk takozlar.', spec: 'NR · CR · SBR | Yüksek Yük' },
    { id: 'diyafram', cat: 'hidrolik', name: 'Kort Bezli & Silikon Diyafram', img: '../assets/opt/p-bellows-960.webp', desc: 'Havacılık, regülatör ve valf sistemleri için Nomex veya polyester kort bez takviyeli diyaframlar.', spec: 'VMQ · FKM | -60 °C / +230 °C' },
    { id: 'kaplin', cat: 'titresim', name: 'Pimli Kaplin & Burç', img: '../assets/white-background/p2-rubber-metal-white.webp', desc: 'Pompa, kompresör ve ağır tahrik gruplarında tork aktarımını koruyan kaplin lastikleri ve burçlar.', spec: 'NBR · PU · NR | Shore 75–92A' },
    { id: 'kece', cat: 'hidrolik', name: 'Poliüretan Keçe & O-Ring', img: '../assets/opt/p-oil-seal-960.webp', desc: 'Yüksek basınçlı hidrolik silindirler için yırtılma ve ekstrüzyon dirençli döküm poliüretan keçeler.', spec: 'PU · FKM · NBR | 65 ShA – 75 ShD' },
    { id: 'koruk', cat: 'sizdirmazlik', name: 'Körük & Koruma Elemanları', img: '../assets/white-background/p2-bellows-white.webp', desc: 'Hareketli milleri toz, su ve agresif ortamdan koruyan çok boğumlu elastomer körükler.', spec: 'EPDM · CR · VMQ | Çok Boğumlu' },
    { id: 'metal', cat: 'titresim', name: 'Metal-Kauçuk Yapıştırma', img: '../assets/opt/p-rubber-metal-960.webp', desc: 'Çelik, paslanmaz veya alüminyum insertlerin kumlama + çift kat primer sonrası tek parça vulkanizasyonu.', spec: 'Çelik / Al + Elastomer | Bünyede CNC' },
    { id: 'ozel', cat: 'sizdirmazlik', name: 'Özel Proje & Tersine Mühendislik', img: '../assets/opt/elastomer-960.webp', desc: 'Teknik resmi olmayan numunelerin Mitutoyo CMM ile taranıp çelik kalıba dönüştürülmesi.', spec: '8 Elastomer Grubu | Mitutoyo CMM' }
  ];

  const modal = document.getElementById('searchModal');
  const modalList = document.getElementById('modalProductList');
  const searchInput = document.getElementById('modalSearchInput');
  let activeChip = 'all';

  const renderModalProducts = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const catOk = activeChip === 'all' || p.cat === activeChip;
      const textOk = !q || `${p.name} ${p.desc} ${p.spec} ${p.id}`.toLowerCase().includes(q);
      return catOk && textOk;
    });
    modalList.innerHTML = filtered.length
      ? filtered.map((p) => `
          <article class="v7-modal-card">
            <img src="${p.img}" alt="${p.name}">
            <div>
              <h4>${p.name}</h4>
              <p>${p.desc}</p>
              <small>${p.spec}</small>
            </div>
          </article>
        `).join('')
      : '<p style="grid-column:1/-1;text-align:center;padding:24px 0;">Aramanızla eşleşen ürün bulunamadı. Özel proje talebiniz için iletişim formundan bize ulaşabilirsiniz.</p>';
  };

  const openModal = (presetQuery = '') => {
    if (searchInput) searchInput.value = presetQuery;
    activeChip = 'all';
    document.querySelectorAll('.v7-chip').forEach((c) => c.classList.toggle('is-active', c.dataset.chip === 'all'));
    renderModalProducts();
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput?.focus(), 60);
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.getElementById('openSearchModal')?.addEventListener('click', () => openModal(''));
  document.getElementById('openCatalogModal')?.addEventListener('click', () => openModal(''));
  document.getElementById('closeSearchModal')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  document.querySelectorAll('[data-open-search]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      mobileDrawer?.classList.remove('is-open');
      openModal(el.getAttribute('data-open-search') || '');
    });
  });

  searchInput?.addEventListener('input', renderModalProducts);
  document.querySelectorAll('.v7-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeChip = chip.dataset.chip;
      document.querySelectorAll('.v7-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      renderModalProducts();
    });
  });

  // 6) Quote Application Form Validation
  const form = document.getElementById('v7QuoteForm');
  const formMsg = document.getElementById('v7FormMsg');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const requiredIds = ['fName', 'fCompany', 'fSector', 'fCity', 'fPhone', 'fEmail', 'fScope'];
    const missing = requiredIds.filter((id) => !document.getElementById(id).value.trim());
    if (missing.length) {
      formMsg.className = 'v7-form-msg is-err';
      formMsg.textContent = 'Lütfen yıldız (*) ile işaretli zorunlu alanların tamamını eksiksiz doldurunuz.';
      document.getElementById(missing[0]).focus();
      return;
    }
    const refNo = 'MNS-' + Math.floor(1000 + Math.random() * 9000);
    formMsg.className = 'v7-form-msg is-ok';
    formMsg.textContent = `Talebiniz alındı (${refNo}). Mühendislik ekibimiz belirttiğiniz iletişim bilgileri üzerinden dönüş yapacaktır.`;
    form.reset();
  });
})();
