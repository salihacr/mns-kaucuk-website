/* V10 — Premium Photographic Honeycomb */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header: kaydırma durumu ---------- */
  var hdr = d.querySelector('[data-hdr]');
  function onScroll() { hdr.classList.toggle('is-scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- mega menü ---------- */
  var btns = [].slice.call(d.querySelectorAll('[data-mega-btn]'));
  var openBtn = null, closeT = null;
  function closeMega() {
    if (!openBtn) return;
    openBtn.setAttribute('aria-expanded', 'false');
    d.getElementById(openBtn.getAttribute('aria-controls')).hidden = true;
    openBtn = null;
  }
  function openMega(b) {
    if (openBtn === b) return;
    closeMega();
    b.setAttribute('aria-expanded', 'true');
    d.getElementById(b.getAttribute('aria-controls')).hidden = false;
    openBtn = b;
  }
  var hoverable = window.matchMedia('(hover: hover)').matches;
  btns.forEach(function (b) {
    var panel = d.getElementById(b.getAttribute('aria-controls'));
    b.addEventListener('click', function () { openBtn === b ? closeMega() : openMega(b); });
    if (hoverable) {
      [b, panel].forEach(function (el) {
        el.addEventListener('mouseenter', function () { clearTimeout(closeT); openMega(b); });
        el.addEventListener('mouseleave', function () { closeT = setTimeout(closeMega, 220); });
      });
    }
    panel.addEventListener('click', function (ev) { if (ev.target.closest('a')) closeMega(); });
  });
  d.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && openBtn) { var b = openBtn; closeMega(); b.focus(); }
  });
  d.addEventListener('click', function (ev) { if (openBtn && !ev.target.closest('.bar')) closeMega(); });

  /* mega menü önizleme (liste üzerinde gezinince görsel değişir) */
  d.querySelectorAll('[data-preview-list]').forEach(function (list) {
    var fig = list.parentNode.querySelector('.mega__prev');
    var im = fig.querySelector('[data-prev-img]'), cap = fig.querySelector('[data-prev-cap]');
    function show(a) {
      list.querySelectorAll('a').forEach(function (x) { x.classList.toggle('is-on', x === a); });
      if (im.getAttribute('src') === a.dataset.prev) return;
      im.style.opacity = '0';
      setTimeout(function () {
        im.src = a.dataset.prev; im.style.objectPosition = a.dataset.pos || '50% 50%';
        cap.textContent = a.dataset.cap; im.style.opacity = '1';
      }, reduce ? 0 : 140);
    }
    list.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('mouseenter', function () { show(a); });
      a.addEventListener('focus', function () { show(a); });
    });
  });

  /* ---------- mobil menü ---------- */
  var burger = d.querySelector('[data-burger]'), mnav = d.querySelector('[data-mnav]');
  function setMnav(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mnav.hidden = !open;
    root.style.setProperty('--hdr-h', hdr.querySelector('.bar').getBoundingClientRect().bottom + 'px');
    d.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMnav(mnav.hidden); });
  mnav.addEventListener('click', function (ev) { if (ev.target.closest('a')) setMnav(false); });
  d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !mnav.hidden) { setMnav(false); burger.focus(); } });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1100 && !mnav.hidden) setMnav(false); });

  /* ---------- sektör sekmeleri ---------- */
  var tabs = [].slice.call(d.querySelectorAll('[data-tab]'));
  function select(slug, focus) {
    var found = false;
    tabs.forEach(function (t) {
      var on = t.dataset.tab === slug; if (on) found = true;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      d.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
      if (on && window.innerWidth < 1100) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    });
    return found;
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t.dataset.tab); });
    t.addEventListener('keydown', function (ev) {
      var k = ev.key, n = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === 'Home') n = tabs[0];
      if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { ev.preventDefault(); select(n.dataset.tab, true); }
    });
  });
  /* petek hücreleri, mega menü ve footer bağlantıları ilgili sektörü seçer */
  d.addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-go]');
    if (a) select(a.dataset.go);
  });
  function fromHash() {
    var m = location.hash.match(/^#sektor-(.+)$/);
    if (m && select(m[1])) {
      var el = d.getElementById('sektor-' + m[1]);
      if (el) setTimeout(function () { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 30);
    }
  }
  window.addEventListener('hashchange', fromHash); fromHash();

  /* ---------- açılış animasyonları ---------- */
  var els = [].slice.call(d.querySelectorAll('[data-rv]'));
  if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (el) { el.classList.add('is-in'); }); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }
})();
