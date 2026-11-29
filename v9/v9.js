
function mnsQuoteForm(form, onDone){
  if(!form) return;
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    var bad = null;
    form.querySelectorAll('[required]').forEach(function(f){
      var ok = f.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()) : (f.type==='checkbox' ? f.checked : f.value.trim() !== '');
      f.setAttribute('aria-invalid', ok ? 'false' : 'true');
      var holder = f.closest('[data-field]');
      if(holder) holder.classList.toggle('is-invalid', !ok);
      if(!ok && !bad) bad = f;
    });
    var status = form.querySelector('[data-status]');
    if(bad){
      if(status){ status.textContent = 'Lütfen işaretli alanları tamamlayın.'; status.dataset.state='error'; }
      bad.focus();
      return;
    }
    var lines = [];
    form.querySelectorAll('input,select,textarea').forEach(function(f){
      if(!f.name || f.type==='file' || f.type==='checkbox') return;
      if(f.type==='radio' && !f.checked) return;
      var lab = f.dataset.label || f.name;
      if(f.value.trim()) lines.push(lab + ': ' + f.value.trim());
    });
    var files = form.querySelector('input[type=file]');
    if(files && files.files.length){
      lines.push('Eklenecek dosyalar: ' + Array.prototype.map.call(files.files, function(x){return x.name;}).join(', ') + ' (lütfen e-postaya ekleyin)');
    }
    var subject = 'Teklif talebi — ' + (form.querySelector('[name=firma]') ? form.querySelector('[name=firma]').value.trim() : 'Web');
    var href = 'mailto:info@mnskaucuk.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    if(status){ status.textContent = 'Talebiniz hazırlandı. E-posta uygulamanız açılıyor; dosyalarınızı ekleyip gönderebilirsiniz.'; status.dataset.state='ok'; }
    if(onDone) onDone();
    window.location.href = href;
  });
}

/* V12 — Precision Engineering Honeycomb */
(function () {
  'use strict';
  var d = document, W = window, root = d.documentElement;
  root.classList.add('js');
  var reduce = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };

  var hdr = $('[data-hdr]');
  function onScroll() { hdr.classList.toggle('is-scrolled', W.scrollY > 10); }
  W.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- mega menü ---------- */
  var btns = $$('[data-mega-btn]'), open = null, t = null, hover = W.matchMedia('(hover: hover)').matches;
  function close() { if (!open) return; open.setAttribute('aria-expanded', 'false'); d.getElementById(open.getAttribute('aria-controls')).hidden = true; open = null; }
  function show(b) { if (open === b) return; close(); b.setAttribute('aria-expanded', 'true'); d.getElementById(b.getAttribute('aria-controls')).hidden = false; open = b; }
  btns.forEach(function (b) {
    var p = d.getElementById(b.getAttribute('aria-controls'));
    b.addEventListener('click', function () { open === b ? close() : show(b); });
    if (hover) [b, p].forEach(function (el) {
      el.addEventListener('mouseenter', function () { clearTimeout(t); show(b); });
      el.addEventListener('mouseleave', function () { t = setTimeout(close, 220); });
    });
    p.addEventListener('click', function (ev) { if (ev.target.closest('a')) close(); });
  });
  d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && open) { var b = open; close(); b.focus(); } });
  d.addEventListener('click', function (ev) { if (open && !ev.target.closest('.hdr')) close(); });

  /* ---------- mobil menü ---------- */
  var burger = $('[data-burger]'), mnav = $('[data-mnav]');
  function setM(o) { burger.setAttribute('aria-expanded', o ? 'true' : 'false'); mnav.hidden = !o; d.body.style.overflow = o ? 'hidden' : ''; }
  burger.addEventListener('click', function () { setM(mnav.hidden); });
  mnav.addEventListener('click', function (ev) { if (ev.target.closest('a')) setM(false); });
  d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !mnav.hidden) { setM(false); burger.focus(); } });
  W.addEventListener('resize', function () { if (W.innerWidth >= 1100 && !mnav.hidden) setM(false); });

  /* ---------- ekosistem: sektör → malzeme ilişkisi ---------- */
  var eco = $('[data-eco]');
  var scells = $$('.cell--s[role=tab]'), mcells = $$('.eco--m .cell--s'), chips = $$('.mchips li');
  function select(slug, focus) {
    var sc = scells.filter(function (c) { return c.dataset.s === slug; })[0];
    if (!sc) return;
    var mats = sc.dataset.mats.split(' ');
    scells.forEach(function (c) {
      var on = c === sc;
      c.setAttribute('aria-selected', on ? 'true' : 'false'); c.tabIndex = on ? 0 : -1;
      if (on && focus) c.focus();
    });
    mcells.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.s === slug ? 'true' : 'false'); });
    eco.classList.add('has-sel');
    $$('.cell--m', eco).forEach(function (m) { m.classList.toggle('is-hl', mats.indexOf(m.dataset.m) > -1); });
    chips.forEach(function (m) { m.classList.toggle('is-hl', mats.indexOf(m.dataset.m) > -1); });
    $$('.links [data-s]', eco).forEach(function (l) { l.classList.toggle('is-on', l.dataset.s === slug); });
    $$('[data-sp]').forEach(function (p) { p.hidden = p.dataset.sp !== slug; });
  }
  scells.forEach(function (c, i) {
    c.addEventListener('click', function () { select(c.dataset.s); });
    c.addEventListener('keydown', function (ev) {
      var n = null, k = ev.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') n = scells[(i + 1) % scells.length];
      if (k === 'ArrowLeft' || k === 'ArrowUp') n = scells[(i - 1 + scells.length) % scells.length];
      if (k === 'Home') n = scells[0];
      if (k === 'End') n = scells[scells.length - 1];
      if (n) { ev.preventDefault(); select(n.dataset.s, true); }
    });
  });
  mcells.forEach(function (c) { c.addEventListener('click', function () { select(c.dataset.s); }); });
  d.addEventListener('click', function (ev) { var a = ev.target.closest('[data-go]'); if (a) select(a.dataset.go); });
  select(scells[0].dataset.s);

  /* ---------- malzeme satırları (dokunmatik için tıkla-aç) ---------- */
  $$('.mr').forEach(function (r) {
    r.addEventListener('click', function () {
      var was = r.classList.contains('is-open');
      $$('.mr').forEach(function (x) { x.classList.remove('is-open'); });
      if (!was) r.classList.add('is-open');
    });
  });

  /* ---------- ürün listesi ---------- */
  var prs = $$('.pr');
  function pick(slug, scroll) {
    prs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === slug ? 'true' : 'false'); });
    $$('[data-pv]').forEach(function (v) { v.hidden = v.dataset.pv !== slug; });
    if (scroll && W.innerWidth < 1100) { var v = $('[data-pv="' + slug + '"]'); if (v) v.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
  }
  prs.forEach(function (b) {
    b.addEventListener('click', function () { pick(b.dataset.p, true); });
    if (hover) b.addEventListener('mouseenter', function () { pick(b.dataset.p, false); });
  });
  function fromHash() { var m = location.hash.match(/^#urun-(.+)$/); if (m) pick(m[1], false); }
  W.addEventListener('hashchange', fromHash); fromHash();

  /* ---------- teklif formu (mailto) ---------- */
  if (typeof mnsQuoteForm === 'function') mnsQuoteForm($('[data-form]'));

  /* ---------- açılış ---------- */
  var rv = $$('[data-rv]');
  if (!('IntersectionObserver' in W) || reduce) rv.forEach(function (el) { el.classList.add('is-in'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    rv.forEach(function (el) { io.observe(el); });
  }
})();
