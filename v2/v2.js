(function () {
      const STEPS = [
  ["ADIM 01 / 06", "Teknik Resim / Numune İnceleme", "Çalışma sıcaklığı, akışkan teması, tolerans ve üretilebilirlik gereksinimleri mühendislik ekibimizce incelenir; fizibilite ve termin planı oluşturulur.", "Teknik fizibilite raporu", "Teknik kapsam ve termin onayı"],
  ["ADIM 02 / 06", "Tersine Mühendislik", "Teknik resmi bulunmayan fiziksel numuneden Mitutoyo CMM ile hassas ölçü alınır ve üretime hazır 3D CAD geometrisi oluşturulur.", "3D CAD ve ölçüm modeli", "Ölçü ve geometri onayı"],
  ["ADIM 03 / 06", "Kalıp Tasarımı", "Elastomer çekme payı, ayrım hattı, çapak kontrolü ve seri üretim verimliliğine uygun çelik kalıp mühendisliği tamamlanır.", "Kalıp tasarım dosyası", "Ayrım hattı ve göz sayısı onayı"],
  ["ADIM 04 / 06", "CNC Kalıp İmalatı", "Bünyemizdeki CNC işleme merkezleri, CNC torna ve tel erezyon (EDM) tezgâhlarında çelik kalıplar yüksek yüzey kalitesiyle işlenir.", "Kalıp ölçüm kaydı", "Kalıp boşluğu ön ölçü kontrolü"],
  ["ADIM 05 / 06", "Malzeme & Pres Üretimi", "Uygun elastomer reçetesi seçilir, metal insertler kumlama ve çift kat primerle hazırlanır, hidrolik pres hattında vulkanizasyon gerçekleştirilir.", "İlk numune ve proses kaydı", "İlk numune ve seri başlangıç onayı"],
  ["ADIM 06 / 06", "CMM Kontrol & Raporlu Teslim", "Mitutoyo CMM (MCOSMOS) boyutsal doğrulama, kalibreli Shore sertlik testi ve parti izlenebilirlik kaydıyla raporlu sevkiyat yapılır.", "CMM + Shore ölçüm raporu", "Son kalite ve sevk onayı"]
];
      const btns = Array.from(document.querySelectorAll('.acc-btn'));
      const svNo = document.getElementById('svNo');
      const svTitle = document.getElementById('svTitle');
      const svDesc = document.getElementById('svDesc');
      const svOut = document.getElementById('svOut');
      const svGate = document.getElementById('svGate');
      const svCard = document.getElementById('svCard');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

      function show(idx, focus) {
        const i = (idx + STEPS.length) % STEPS.length;
        btns.forEach((b, k) => { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1; });
        [svNo.textContent, svTitle.textContent, svDesc.textContent, svOut.textContent, svGate.textContent] = STEPS[i];
        if (window.gsap && !reduced.matches) {
          window.gsap.fromTo(svCard, { autoAlpha: 0.45, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.22, ease: 'power2.out', overwrite: true });
        }
        if (focus) btns[i].focus();
      }
      btns.forEach((b, i) => {
        b.addEventListener('click', () => show(i, false));
        b.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); show(i + 1, true); }
          if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1, true); }
        });
      });

      window.addEventListener('DOMContentLoaded', () => {
        if (!window.gsap) return;
        const mm = window.gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          window.gsap.from('#heroCard', { y: 18, autoAlpha: 0, duration: 0.75, ease: 'power3.out' });
        });
      });

      document.querySelectorAll('.lang-pill button').forEach((b) => {
        b.addEventListener('click', () => {
          document.querySelectorAll('.lang-pill button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
          b.setAttribute('aria-pressed', 'true');
        });
      });
      const menuBtn = document.getElementById('menuBtn');
      const navBar = document.getElementById('navBar');
      const ribbon = document.querySelector('.top-ribbon');
      const header = document.querySelector('.site-header');
      const updateHeroHeaderHeight = () => document.documentElement.style.setProperty('--hero-header-height', `${ribbon.offsetHeight + header.offsetHeight}px`);
      window.addEventListener('resize', updateHeroHeaderHeight);
      if ('ResizeObserver' in window) {
        const headerObserver = new ResizeObserver(updateHeroHeaderHeight);
        headerObserver.observe(ribbon);
        headerObserver.observe(header);
      }
      updateHeroHeaderHeight();
      menuBtn.addEventListener('click', () => {
        const open = navBar.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => {
        navBar.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }));
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navBar.classList.contains('open')) {
          navBar.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.focus();
        }
      });
    })();
  
;
  (() => {
    const footer = document.querySelector('.mns-footer');
    const header = document.querySelector('.site-header');
    const cta = document.querySelector('.cta-red-band, .cta-bar, .cta-navy, .prefooter');
    if (!footer || !cta) return;
    const update = () => {
      document.documentElement.style.setProperty('--mns-footer-height', `${footer.offsetHeight}px`);
      document.documentElement.style.setProperty('--mns-header-height', `${header ? header.offsetHeight : 80}px`);
    };
    window.addEventListener('resize', update);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(update);
      observer.observe(footer);
      if (header) observer.observe(header);
    }
    update();
  })();
