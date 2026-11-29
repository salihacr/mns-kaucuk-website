/* V11 — Cinematic Honeycomb */
(function () {
  'use strict';
  var d = document, root = d.documentElement, W = window;
  root.classList.add('js');
  var reduce = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };

  /* ---------- header ---------- */
  var hdr = $('[data-hdr]');
  function onScroll() { hdr.classList.toggle('is-solid', W.scrollY > 40); }
  W.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- hero hazır ---------- */
  var hero = $('[data-hero]');
  requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('is-ready'); }); });

  /* ---------- sahne (arka plan) yükleme ---------- */
  function load(layer) {
    var im = layer.querySelector('img');
    if (im && im.dataset.src && !im.getAttribute('src')) {
      im.srcset = im.dataset.srcset; im.src = im.dataset.src;
    }
    return im;
  }
  function ready(im, cb) {
    if (!im || (im.complete && im.naturalWidth)) return cb();
    var done = false, fin = function () { if (!done) { done = true; cb(); } };
    im.addEventListener('load', fin, { once: true }); im.addEventListener('error', fin, { once: true });
    setTimeout(fin, 1400);
  }
  W.addEventListener('load', function () {
    setTimeout(function () { $$('.bg').forEach(load); }, 2200);
  });

  /* ---------- altıgen iris geçişi ---------- */
  function hexPoly(cx, cy, r) {
    var p = [];
    for (var i = 0; i < 6; i++) {
      var a = (Math.PI / 180) * (60 * i - 90);
      p.push((cx + r * Math.cos(a)).toFixed(1) + 'px ' + (cy + r * Math.sin(a)).toFixed(1) + 'px');
    }
    return 'polygon(' + p.join(',') + ')';
  }
  var busy = false, queued = null, current = 'brand';
  function swapBg(slug, origin) {
    if (slug === current) return;
    if (busy) { queued = [slug, origin]; return; }
    var next = $('.bg[data-bg="' + slug + '"]'), prev = $('.bg.is-on');
    var im = load(next);
    busy = true;
    ready(im, function () {
      var hr = hero.getBoundingClientRect();
      var cx = hr.width * 0.7, cy = hr.height * 0.5, r0 = 40;
      if (origin) { var o = origin.getBoundingClientRect(); cx = o.left - hr.left + o.width / 2; cy = o.top - hr.top + o.height / 2; r0 = o.height / 2; }
      var far = Math.hypot(Math.max(cx, hr.width - cx), Math.max(cy, hr.height - cy)) * 1.18;
      function finish() {
        next.classList.add('is-on'); next.classList.remove('is-top');
        next.style.clipPath = ''; next.style.transition = '';
        if (prev && prev !== next) prev.classList.remove('is-on');
        current = slug; busy = false;
        if (queued) { var q = queued; queued = null; swapBg(q[0], q[1]); }
      }
      if (reduce) { finish(); return; }
      next.style.transition = 'none';
      next.style.clipPath = hexPoly(cx, cy, r0);
      next.classList.add('is-top');
      next.getBoundingClientRect();
      next.style.transition = 'clip-path 1.05s cubic-bezier(.7,0,.2,1)';
      next.style.clipPath = hexPoly(cx, cy, far);
      var t = setTimeout(finish, 1200);
      next.addEventListener('transitionend', function te(ev) {
        if (ev.propertyName !== 'clip-path') return;
        next.removeEventListener('transitionend', te); clearTimeout(t); finish();
      });
    });
  }

  /* ---------- petek = sektör navigasyonu ---------- */
  var cells = $$('.cell[data-s]'), mcells = $$('.mcell[data-s]');
  var panel = $('[data-panel-out]');
  function select(slug, origin, focus) {
    cells.concat(mcells).forEach(function (c) {
      var on = c.dataset.s === slug;
      if (c.classList.contains('cell')) { c.setAttribute('aria-selected', on ? 'true' : 'false'); c.tabIndex = on ? 0 : -1; if (on && focus) c.focus(); }
      else c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var tpl = $('template[data-panel="' + slug + '"]');
    if (tpl) {
      panel.innerHTML = tpl.innerHTML;
      panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap');
    }
    swapBg(slug, origin);
  }
  cells.forEach(function (c, i) {
    c.addEventListener('click', function () { select(c.dataset.s, c); });
    c.addEventListener('mouseenter', function () { load($('.bg[data-bg="' + c.dataset.s + '"]')); });
    c.addEventListener('keydown', function (ev) {
      var n = null, k = ev.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') n = cells[(i + 1) % cells.length];
      if (k === 'ArrowLeft' || k === 'ArrowUp') n = cells[(i - 1 + cells.length) % cells.length];
      if (k === 'Home') n = cells[0];
      if (k === 'End') n = cells[cells.length - 1];
      if (n) { ev.preventDefault(); select(n.dataset.s, n, true); }
    });
  });
  mcells.forEach(function (c) {
    c.addEventListener('click', function () {
      select(c.dataset.s, null);
      c.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- mega menü ---------- */
  var btns = $$('[data-mega-btn]'), openBtn = null, closeT = null;
  var hover = W.matchMedia('(hover: hover)').matches;
  function closeMega() {
    if (!openBtn) return;
    openBtn.setAttribute('aria-expanded', 'false');
    d.getElementById(openBtn.getAttribute('aria-controls')).hidden = true;
    openBtn = null; hdr.classList.remove('is-open');
  }
  function openMega(b) {
    if (openBtn === b) return;
    closeMega();
    b.setAttribute('aria-expanded', 'true');
    d.getElementById(b.getAttribute('aria-controls')).hidden = false;
    openBtn = b; hdr.classList.add('is-open');
  }
  btns.forEach(function (b) {
    var p = d.getElementById(b.getAttribute('aria-controls'));
    b.addEventListener('click', function () { openBtn === b ? closeMega() : openMega(b); });
    if (hover) [b, p].forEach(function (el) {
      el.addEventListener('mouseenter', function () { clearTimeout(closeT); openMega(b); });
      el.addEventListener('mouseleave', function () { closeT = setTimeout(closeMega, 240); });
    });
    p.addEventListener('click', function (ev) { if (ev.target.closest('a')) closeMega(); });
  });
  d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && openBtn) { var b = openBtn; closeMega(); b.focus(); } });
  d.addEventListener('click', function (ev) { if (openBtn && !ev.target.closest('.hdr')) closeMega(); });
  $$('[data-prev-list]').forEach(function (list) {
    var im = list.closest('.mega__in').querySelector('[data-prev-img]');
    $$('a', list).forEach(function (a) {
      function show() {
        $$('a', list).forEach(function (x) { x.classList.toggle('is-on', x === a); });
        if (im.getAttribute('src') === a.dataset.prev) return;
        im.style.opacity = '0';
        setTimeout(function () { im.src = a.dataset.prev; im.style.objectPosition = a.dataset.pos; im.style.opacity = '1'; }, reduce ? 0 : 150);
      }
      a.addEventListener('mouseenter', show); a.addEventListener('focus', show);
    });
  });

  /* ---------- mobil menü ---------- */
  var burger = $('[data-burger]'), mnav = $('[data-mnav]');
  function setM(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false'); mnav.hidden = !open;
    hdr.classList.toggle('is-open', open); d.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setM(mnav.hidden); });
  mnav.addEventListener('click', function (ev) { if (ev.target.closest('a')) setM(false); });
  d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !mnav.hidden) { setM(false); burger.focus(); } });
  W.addEventListener('resize', function () { if (W.innerWidth >= 1100 && !mnav.hidden) setM(false); });

  /* ---------- üretim sahnesi: altıgen pencere açılır ---------- */
  var scene = $('[data-scene]'), mask = $('[data-sc-mask]'), bar = $('[data-sc-bar]');
  var units = $$('[data-sc-u]'), imgs = $$('[data-sc-img]'), lastU = -1, ticking = false;
  function sceneTick() {
    ticking = false;
    if (!scene || getComputedStyle($('.sc__stick')).display === 'none') return;
    var r = scene.getBoundingClientRect(), vh = W.innerHeight, vw = W.innerWidth;
    var p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
    var e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    var g = Math.min(1, e * 1.6);
    var r0 = vh * 0.36, r1 = Math.hypot(vw, vh) * 0.62;
    var cx = vw * (0.66 - 0.16 * g), cy = vh * 0.5;
    mask.style.clipPath = hexPoly(cx, cy, r0 + (r1 - r0) * g);
    bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    var u = p < 0.36 ? 0 : p < 0.7 ? 1 : 2;
    if (u !== lastU) {
      lastU = u;
      units.forEach(function (x, i) { x.classList.toggle('is-on', i === u); });
      imgs.forEach(function (x, i) { x.classList.toggle('is-on', i === u); });
    }
  }
  if (scene && !reduce) {
    W.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(sceneTick); } }, { passive: true });
    W.addEventListener('resize', sceneTick); sceneTick();
  }

  /* ---------- ürün şeridi ---------- */
  var rail = $('[data-rail]'), rb = $('[data-rail-bar]'), prevB = $('[data-rail-prev]'), nextB = $('[data-rail-next]');
  function railUpd() {
    var max = rail.scrollWidth - rail.clientWidth, f = rail.clientWidth / rail.scrollWidth;
    rb.style.width = (f * 100).toFixed(2) + '%';
    rb.style.transform = 'translateX(' + (max > 0 ? (rail.scrollLeft / max) * (1 / f - 1) * 100 : 0).toFixed(2) + '%)';
    prevB.disabled = rail.scrollLeft < 4; nextB.disabled = rail.scrollLeft > max - 4;
  }
  function step(dir) {
    var it = $('.pf', rail); var w = it.getBoundingClientRect().width + parseFloat(getComputedStyle(it.parentNode).columnGap || 24);
    rail.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' });
  }
  if (rail) {
    rail.addEventListener('scroll', railUpd, { passive: true }); W.addEventListener('resize', railUpd); railUpd();
    prevB.addEventListener('click', function () { step(-1); }); nextB.addEventListener('click', function () { step(1); });
  }

  /* ---------- sektör sahnesi (yapışkan altıgen) ---------- */
  var sbs = $$('[data-sb]'), ss = $$('[data-ss]'), sm = $$('[data-sm]');
  if ('IntersectionObserver' in W && sbs.length) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = +en.target.dataset.sb;
        ss.forEach(function (x, j) { x.classList.toggle('is-on', i === j); });
        sm.forEach(function (x, j) { x.classList.toggle('is-on', i === j); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sbs.forEach(function (b) { io2.observe(b); });
  }

  /* ---------- sayaçlar ---------- */
  function countUp(el) {
    var raw = el.dataset.count, m = raw.match(/^([\d.]+)(\+?)$/);
    if (!m || reduce) return;
    var target = parseInt(m[1].replace(/\./g, ''), 10), suf = m[2], t0 = null;
    function fmt(n) { return n.toLocaleString('tr-TR') + suf; }
    function tick(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / 1400), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
      el.textContent = fmt(v);
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- açılış ---------- */
  var rv = $$('[data-rv]');
  if (!('IntersectionObserver' in W) || reduce) rv.forEach(function (el) { el.classList.add('is-in'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in'); io.unobserve(en.target);
        $$('[data-count]', en.target).forEach(countUp);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    rv.forEach(function (el) { io.observe(el); });
  }
})();
