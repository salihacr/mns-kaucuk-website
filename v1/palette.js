/* MNS Kauçuk — Renk paleti seçici (önizleme aracı)
   Paletler sitedeki CSS değişkenlerini değiştirir; seçim tarayıcıda hatırlanır. */
(() => {
  const PALETTES = [
    {
      "id": "corporate",
      "name": "Kurumsal Kimlik",
      "note": "Kılavuz",
      "sw": [
        "#17191C",
        "#BE9842",
        "#5E6268",
        "#F4F4F1"
      ],
      "vars": {
        "--dark": "#17191C",
        "--dark-deep": "#17191C",
        "--dark-panel": "#17191C",
        "--dark-surface": "#17191C",
        "--ink": "#17191C",
        "--dark-rgb": "23, 25, 28",
        "--dark-deep-rgb": "23, 25, 28",
        "--dark-panel-rgb": "23, 25, 28",
        "--white": "#F4F4F1",
        "--paper": "#F4F4F1",
        "--bg-soft": "#F4F4F1",
        "--ink-body": "#17191C",
        "--ink-muted": "#5E6268",
        "--mist": "rgba(244, 244, 241, 0.82)",
        "--fog": "rgba(244, 244, 241, 0.6)",
        "--steel": "#5E6268",
        "--bg-line": "rgba(94, 98, 104, 0.24)",
        "--gold": "#BE9842",
        "--gold-rgb": "190, 152, 66",
        "--gold-hover": "#C8A54E",
        "--gold-text": "#5E6268",
        "--gold-tint": "rgba(190, 152, 66, 0.12)",
        "--gold-line": "rgba(190, 152, 66, 0.45)",
        "--gold-metal": "linear-gradient(115deg, #8A6F3C 0%, #A6894B 20%, #CDB26F 34%, #E0CA8E 44%, #C5A967 54%, #BD9E58 60%, #D7BD79 70%, #A08349 85%, #8B7342 100%)"
      },
      "stops": [
        "#A6894B",
        "#CDB26F",
        "#E0CA8E",
        "#BD9E58",
        "#A08349"
      ]
    },
    {
      "id": "corporate-light",
      "name": "Kurumsal Kimlik · Beyaz",
      "note": "Kılavuz",
      "sw": [
        "#F4F4F1",
        "#17191C",
        "#BE9842",
        "#5E6268"
      ],
      "vars": {
        "--dark": "#17191C",
        "--dark-deep": "#17191C",
        "--dark-panel": "#17191C",
        "--dark-surface": "#17191C",
        "--ink": "#17191C",
        "--dark-rgb": "23, 25, 28",
        "--dark-deep-rgb": "23, 25, 28",
        "--dark-panel-rgb": "23, 25, 28",
        "--white": "#F4F4F1",
        "--paper": "#F4F4F1",
        "--bg-soft": "#F4F4F1",
        "--ink-body": "#17191C",
        "--ink-muted": "#5E6268",
        "--mist": "rgba(244, 244, 241, 0.82)",
        "--fog": "rgba(244, 244, 241, 0.6)",
        "--steel": "#5E6268",
        "--bg-line": "rgba(94, 98, 104, 0.24)",
        "--gold": "#BE9842",
        "--gold-rgb": "190, 152, 66",
        "--gold-hover": "#C8A54E",
        "--gold-text": "#5E6268",
        "--gold-tint": "rgba(190, 152, 66, 0.12)",
        "--gold-line": "rgba(190, 152, 66, 0.45)",
        "--gold-metal": "linear-gradient(115deg, #8A6F3C 0%, #A6894B 20%, #CDB26F 34%, #E0CA8E 44%, #C5A967 54%, #BD9E58 60%, #D7BD79 70%, #A08349 85%, #8B7342 100%)"
      },
      "stops": [
        "#A6894B",
        "#CDB26F",
        "#E0CA8E",
        "#BD9E58",
        "#A08349"
      ]
    },
    {
      "id": "corporate-light-plain",
      "name": "Kurumsal Kimlik · Beyaz Sade",
      "note": "Kılavuz",
      "sw": [
        "#F4F4F1",
        "#17191C",
        "#BE9842",
        "#5E6268"
      ],
      "vars": {
        "--dark": "#17191C",
        "--dark-deep": "#17191C",
        "--dark-panel": "#17191C",
        "--dark-surface": "#17191C",
        "--ink": "#17191C",
        "--dark-rgb": "23, 25, 28",
        "--dark-deep-rgb": "23, 25, 28",
        "--dark-panel-rgb": "23, 25, 28",
        "--white": "#F4F4F1",
        "--paper": "#F4F4F1",
        "--bg-soft": "#F4F4F1",
        "--ink-body": "#17191C",
        "--ink-muted": "#5E6268",
        "--mist": "rgba(244, 244, 241, 0.82)",
        "--fog": "rgba(244, 244, 241, 0.6)",
        "--steel": "#5E6268",
        "--bg-line": "rgba(94, 98, 104, 0.24)",
        "--gold": "#BE9842",
        "--gold-rgb": "190, 152, 66",
        "--gold-hover": "#C8A54E",
        "--gold-text": "#5E6268",
        "--gold-tint": "rgba(190, 152, 66, 0.12)",
        "--gold-line": "rgba(190, 152, 66, 0.45)",
        "--gold-metal": "linear-gradient(115deg, #8A6F3C 0%, #A6894B 20%, #CDB26F 34%, #E0CA8E 44%, #C5A967 54%, #BD9E58 60%, #D7BD79 70%, #A08349 85%, #8B7342 100%)"
      },
      "stops": [
        "#A6894B",
        "#CDB26F",
        "#E0CA8E",
        "#BD9E58",
        "#A08349"
      ]
    },
    {
      "id": "anthracite",
      "name": "Antrasit & Logo Altını",
      "note": "Mevcut",
      "sw": [
        "#12171B",
        "#1A2026",
        "#C19743",
        "#806025",
        "#F3F4F1"
      ],
      "vars": {
        "--dark": "#1A2026",
        "--dark-deep": "#12171B",
        "--dark-panel": "#222931",
        "--steel": "#313B45",
        "--dark-surface": "#1A2026",
        "--ink": "#1A2026",
        "--dark-rgb": "26, 32, 38",
        "--dark-deep-rgb": "18, 23, 27",
        "--dark-panel-rgb": "34, 41, 49",
        "--ink-body": "#3A454C",
        "--ink-muted": "#5F6A70",
        "--fog": "#8F9BA2",
        "--mist": "#C7D0D4",
        "--bg-soft": "#F3F4F1",
        "--bg-line": "#DFE1DC",
        "--gold": "#C19743",
        "--gold-rgb": "193, 151, 67",
        "--gold-hover": "#D4AE5E",
        "--gold-text": "#806025",
        "--gold-tint": "#F8F3E6",
        "--gold-line": "#E3D3AE",
        "--gold-metal": "linear-gradient(115deg, #8A6F3C 0%, #A6894B 20%, #CDB26F 34%, #E0CA8E 44%, #C5A967 54%, #BD9E58 60%, #D7BD79 70%, #A08349 85%, #8B7342 100%)"
      },
      "stops": [
        "#A6894B",
        "#CDB26F",
        "#E0CA8E",
        "#BD9E58",
        "#A08349"
      ]
    },
    {
      "id": "midnight",
      "name": "Midnight & Champagne Gold",
      "note": "",
      "sw": [
        "#172638",
        "#C6A66B",
        "#647586",
        "#101B27",
        "#F1F3F3"
      ],
      "vars": {
        "--dark": "#172638",
        "--dark-deep": "#101B27",
        "--dark-panel": "#243243",
        "--steel": "#374454",
        "--dark-surface": "#172638",
        "--ink": "#172638",
        "--dark-rgb": "23, 38, 56",
        "--dark-deep-rgb": "16, 27, 39",
        "--dark-panel-rgb": "36, 50, 67",
        "--ink-body": "#324253",
        "--ink-muted": "#5C6C7B",
        "--fog": "#8F9CA8",
        "--mist": "#C4CBD1",
        "--bg-soft": "#F1F3F3",
        "--bg-line": "#D8DCDF",
        "--gold": "#C6A66B",
        "--gold-rgb": "198, 166, 107",
        "--gold-hover": "#D1B889",
        "--gold-text": "#796541",
        "--gold-tint": "#F8F4ED",
        "--gold-line": "#E5D7BC",
        "--gold-metal": "linear-gradient(140deg, #988052 0%, #C6A66B 25%, #D9C39C 50%, #C6A66B 75%, #AA8F5C 100%)"
      },
      "stops": [
        "#988052",
        "#C6A66B",
        "#D9C39C",
        "#C6A66B",
        "#AA8F5C"
      ]
    },
    {
      "id": "graphite",
      "name": "Graphite & Antique Gold",
      "note": "",
      "sw": [
        "#25292B",
        "#B08D57",
        "#747C80",
        "#41494D",
        "#F1EEE7"
      ],
      "vars": {
        "--dark": "#25292B",
        "--dark-deep": "#1A1D1E",
        "--dark-panel": "#313537",
        "--steel": "#41494D",
        "--dark-surface": "#25292B",
        "--ink": "#25292B",
        "--dark-rgb": "37, 41, 43",
        "--dark-deep-rgb": "26, 29, 30",
        "--dark-panel-rgb": "49, 53, 55",
        "--ink-body": "#414649",
        "--ink-muted": "#63696D",
        "--fog": "#9A9FA2",
        "--mist": "#CACDCF",
        "--bg-soft": "#F1EEE7",
        "--bg-line": "#DAD9D4",
        "--gold": "#B08D57",
        "--gold-rgb": "176, 141, 87",
        "--gold-hover": "#C0A479",
        "--gold-text": "#79613C",
        "--gold-tint": "#F6F1EB",
        "--gold-line": "#DBCCB3",
        "--gold-metal": "linear-gradient(140deg, #886D43 0%, #B08D57 25%, #CAB38E 50%, #B08D57 75%, #97794B 100%)"
      },
      "stops": [
        "#886D43",
        "#B08D57",
        "#CAB38E",
        "#B08D57",
        "#97794B"
      ]
    }
  ];
  const KEY = 'mns_v1_palette';
  const DEFAULT_ID = 'anthracite';
  const root = document.documentElement;

  const apply = (id) => {
    const p = PALETTES.find((x) => x.id === id) || PALETTES.find((x) => x.id === DEFAULT_ID);
    // Önceki paletin, yeni palette olmayan değişkenlerini temizle
    PALETTES.forEach((q) => Object.keys(q.vars).forEach((k) => { if (!(k in p.vars)) root.style.removeProperty(k); }));
    Object.entries(p.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    root.dataset.palette = p.id;
    const grad = document.getElementById('mnsGoldGrad');
    if (grad) grad.querySelectorAll('stop').forEach((s, i) => s.setAttribute('stop-color', p.stops[i] || p.stops[1]));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', p.vars['--dark-deep']);
    document.querySelectorAll('.pal-opt').forEach((b) => {
      const on = b.dataset.pal === p.id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    return p.id;
  };

  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  // URL'deki ?palette= değeri her şeyin önüne geçer (paylaşılabilir bağlantı)
  const urlPal = new URLSearchParams(window.location.search).get('palette');
  if (urlPal && PALETTES.some((x) => x.id === urlPal)) {
    saved = urlPal;
    try { localStorage.setItem(KEY, urlPal); } catch (_) {}
  }
  // Seçilen paleti adres çubuğuna yaz (sayfa yeniden yüklenmez, geçmişe kayıt eklenmez)
  const syncUrl = (id) => {
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('palette', id);
      window.history.replaceState(window.history.state, '', u.pathname + u.search + u.hash);
    } catch (_) {}
  };
  if (saved && saved !== DEFAULT_ID) apply(saved);

  const build = () => {
    const wrap = document.createElement('div');
    wrap.className = 'pal-fab';
    wrap.innerHTML = `
      <div class="pal-panel" id="palPanel" role="dialog" aria-label="Renk paleti seçimi" hidden>
        <div class="pal-panel__head"><span>Renk Paleti</span><small>Önizleme</small></div>
        <div class="pal-list" role="radiogroup" aria-label="Paletler">
          ${PALETTES.map((p) => `
            <button type="button" class="pal-opt" role="radio" aria-checked="false" data-pal="${p.id}">
              <span class="pal-opt__dots" aria-hidden="true">${p.sw.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
              <span class="pal-opt__name">${p.name}${p.note ? ` <em>${p.note}</em>` : ''}</span>
              <svg class="pal-opt__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
            </button>`).join('')}
        </div>
      </div>
      <button type="button" class="pal-btn" aria-label="Renk paletini değiştir" aria-expanded="false" aria-controls="palPanel">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8h2.1A4.3 4.3 0 0 0 21 10.7C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10.5" cy="7.2" r="1.3"/><circle cx="15" cy="7.4" r="1.3"/></svg>
      </button>`;
    document.body.appendChild(wrap);
    const btn = wrap.querySelector('.pal-btn');
    const panel = wrap.querySelector('.pal-panel');
    const setOpen = (open) => {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      wrap.classList.toggle('is-open', open);
      if (open) (panel.querySelector('.pal-opt.is-active') || panel.querySelector('.pal-opt')).focus();
    };
    btn.addEventListener('click', () => setOpen(panel.hidden));
    panel.addEventListener('click', (e) => {
      const opt = e.target.closest('.pal-opt');
      if (!opt) return;
      const id = apply(opt.dataset.pal);
      try { localStorage.setItem(KEY, id); } catch (_) {}
      syncUrl(id);
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target) && !panel.hidden) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { setOpen(false); btn.focus(); } });
    const active = apply(saved || DEFAULT_ID);
    // Kayıtlı bir seçim varsa ya da URL'deki değer geçersizse adresi aktif palete eşitle
    if (saved || urlPal) syncUrl(active);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
