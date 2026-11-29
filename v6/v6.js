(function(){
'use strict';
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// sticky header shadow
var hdr = document.querySelector('[data-hdr]');
if(hdr){ var onS=function(){hdr.classList.toggle('is-stuck', window.scrollY>40);}; onS(); window.addEventListener('scroll', onS, {passive:true}); }
// mobile nav
var bg = document.querySelector('[data-burger]'), mn = document.getElementById('mnav');
if(bg && mn){
  bg.addEventListener('click', function(){ var o = bg.getAttribute('aria-expanded')==='true'; bg.setAttribute('aria-expanded', String(!o)); mn.hidden = o; });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape' && !mn.hidden){ mn.hidden=true; bg.setAttribute('aria-expanded','false'); bg.focus(); } });
}
// honeycomb
var readout = document.querySelector('[data-readout]');
document.querySelectorAll('[data-hc]').forEach(function(hc){
  var cells = Array.prototype.slice.call(hc.querySelectorAll('.cell'));
  function on(c){
    cells.forEach(function(x){ x.classList.toggle('is-on', x===c); });
    hc.classList.add('is-active');
    if(readout && c){
      readout.querySelector('.readout__no').textContent = c.dataset.no;
      readout.querySelector('.readout__t').innerHTML = '<b></b><span></span>';
      readout.querySelector('.readout__t b').textContent = c.dataset.name;
      readout.querySelector('.readout__t span').textContent = c.dataset.lead;
    }
  }
  function off(){ cells.forEach(function(x){ x.classList.remove('is-on'); }); hc.classList.remove('is-active'); }
  cells.forEach(function(c, i){
    c.addEventListener('pointerenter', function(){ on(c); });
    c.addEventListener('focus', function(){ on(c); });
    c.addEventListener('keydown', function(e){
      var k = e.key, n = null;
      if(k==='ArrowRight' || k==='ArrowDown') n = cells[(i+1)%cells.length];
      if(k==='ArrowLeft' || k==='ArrowUp') n = cells[(i-1+cells.length)%cells.length];
      if(k===' '){ e.preventDefault(); c.click(); }
      if(n){ e.preventDefault(); n.focus(); }
    });
  });
  hc.addEventListener('pointerleave', off);
  hc.addEventListener('focusout', function(e){ if(!hc.contains(e.relatedTarget)) off(); });
  if(!reduce && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ cells.forEach(function(c,j){ c.style.animationDelay=(j*60)+'ms'; c.classList.add('pop'); }); io.disconnect(); } }); }, {threshold:.2});
    io.observe(hc);
  }
});
// product list -> image
var pimg = document.querySelector('[data-pimg]');
document.querySelectorAll('[data-plist] a').forEach(function(a){
  function sw(){ if(!pimg || pimg.dataset.cur===a.dataset.img) return; pimg.style.opacity=.15; var src=a.dataset.img; setTimeout(function(){ pimg.src=src; pimg.dataset.cur=src; pimg.style.opacity=1; }, reduce?0:180);
    document.querySelectorAll('[data-plist] a').forEach(function(x){ x.classList.toggle('is-on', x===a); }); }
  a.addEventListener('pointerenter', sw); a.addEventListener('focus', sw);
});
// reveal
if(!reduce && 'IntersectionObserver' in window){
  var els = document.querySelectorAll('.sh, .unit, .chain li, .prow, .st, .factlist li, .princ li, .pstep, .rt, .refgrid li, .loc');
  var ro = new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); ro.unobserve(x.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){ el.classList.add('rv'); ro.observe(el); });
}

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

mnsQuoteForm(document.querySelector('[data-form]'));
})();
