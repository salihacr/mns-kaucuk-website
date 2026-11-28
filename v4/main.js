/* ==========================================================================
   MNS KAUÇUK VE MAKİNA — MOMENT CREATIVE EDITION
   Shared Progressive Interactions
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* 1. Sticky Header Scroll State */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  if (menuToggle && mobileDrawer) {
    const toggleDrawer = (force) => {
      const next = typeof force === 'boolean' ? force : !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', next);
      menuToggle.setAttribute('aria-expanded', String(next));
      document.body.style.overflow = next ? 'hidden' : '';
      const label = menuToggle.querySelector('[data-menu-label]');
      if (label) label.textContent = next ? 'Kapat' : 'Menü';
    };

    menuToggle.addEventListener('click', () => toggleDrawer());
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        toggleDrawer(false);
      }
    });
  }

  /* 3. Language Switcher Quiet Feedback */
  const langButtons = document.querySelectorAll('[data-lang]');
  if (langButtons.length) {
    let toast = document.querySelector('.lang-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'lang-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    let toastTimer = null;
    const messages = {
      TR: 'Türkçe (TR) sürümü aktif.',
      EN: 'English (EN) edition — international RFQ inquiries are handled directly at info@mnskaucuk.com.',
      DE: 'Deutsch (DE) — Technische Anfragen bitte direkt an info@mnskaucuk.com senden.'
    };

    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang') || 'TR';
        langButtons.forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
        });
        toast.textContent = messages[lang] || messages.TR;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
      });
    });
  }

  /* 4. Subtle Scroll Reveal */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  /* 5. Interactive 6-Step Process Master-Detail (calisma-sureci.html) */
  const processRoot = document.querySelector('[data-process-root]');
  if (processRoot) {
    const stepItems = Array.from(processRoot.querySelectorAll('[data-step-item]'));
    const panelStepTag = processRoot.querySelector('[data-panel-step-tag]');
    const panelProgress = processRoot.querySelector('[data-panel-progress]');
    const panelTitle = processRoot.querySelector('[data-panel-title]');
    const panelDesc = processRoot.querySelector('[data-panel-desc]');
    const panelInput = processRoot.querySelector('[data-panel-input]');
    const panelInfra = processRoot.querySelector('[data-panel-infra]');
    const panelOutput = processRoot.querySelector('[data-panel-output]');
    const panelGate = processRoot.querySelector('[data-panel-gate]');
    const prevBtn = processRoot.querySelector('[data-panel-prev]');
    const nextBtn = processRoot.querySelector('[data-panel-next]');

    let currentIdx = 0;

    const activateStep = (idx, updateHash) => {
      if (idx < 0 || idx >= stepItems.length) return;
      currentIdx = idx;
      const activeEl = stepItems[idx];

      stepItems.forEach((item, i) => {
        const isCurrent = i === idx;
        item.classList.toggle('is-active', isCurrent);
        const btn = item.querySelector('.process-step__trigger');
        if (btn) btn.setAttribute('aria-expanded', String(isCurrent));
      });

      const d = activeEl.dataset;
      if (panelStepTag) panelStepTag.textContent = `ADIM ${d.stepNum} · ${d.stepPhase}`;
      if (panelProgress) panelProgress.textContent = `${d.stepNum} / 06`;
      if (panelTitle) panelTitle.textContent = d.stepTitle;
      if (panelDesc) panelDesc.textContent = d.stepDesc;
      if (panelInput) panelInput.textContent = d.stepInput;
      if (panelInfra) panelInfra.textContent = d.stepInfra;
      if (panelOutput) panelOutput.textContent = d.stepOutput;
      if (panelGate) panelGate.textContent = d.stepGate;

      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === stepItems.length - 1;

      if (updateHash && activeEl.id) {
        history.replaceState(null, '', `#${activeEl.id}`);
      }
    };

    stepItems.forEach((item, idx) => {
      const trigger = item.querySelector('.process-step__trigger');
      if (trigger) {
        trigger.addEventListener('click', () => activateStep(idx, true));
      }
    });

    if (prevBtn) prevBtn.addEventListener('click', () => activateStep(currentIdx - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => activateStep(currentIdx + 1, true));

    // Check URL hash on load (e.g., #adim-04)
    const hash = window.location.hash.replace('#', '');
    const initialIdx = hash ? stepItems.findIndex((el) => el.id === hash) : 0;
    activateStep(initialIdx >= 0 ? initialIdx : 0, false);
  }

  /* 6. Category Filtering (kabiliyetler.html & blog.html) */
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-filter-btn]');
    const targetName = group.getAttribute('data-filter-group');
    const items = document.querySelectorAll(`[data-filter-item="${targetName}"]`);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-filter-btn');
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        items.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(' ');
          const show = val === 'all' || cats.includes(val);
          item.style.display = show ? '' : 'none';
        });
      });
    });
  });

  /* 7. Accordion FAQ (calisma-sureci.html) */
  document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const icon = btn.querySelector('.faq-item__icon');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });
  });

  /* 8. Blog Editorial Reader Sheet (blog.html) */
  const readerOverlay = document.querySelector('[data-reader-overlay]');
  if (readerOverlay) {
    const readerCategory = readerOverlay.querySelector('[data-reader-category]');
    const readerBody = readerOverlay.querySelector('[data-reader-body]');
    const closeBtn = readerOverlay.querySelector('[data-reader-close]');

    const openArticle = (articleId) => {
      const template = document.querySelector(`template[data-article-template="${articleId}"]`);
      if (!template || !readerBody) return;
      if (readerCategory) {
        readerCategory.textContent = template.getAttribute('data-article-meta') || 'TEKNİK NOT';
      }
      readerBody.innerHTML = '';
      readerBody.appendChild(template.content.cloneNode(true));
      readerOverlay.classList.add('is-open');
      readerOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const sheet = readerOverlay.querySelector('.reader-sheet');
      if (sheet) sheet.scrollTop = 0;
    };

    const closeArticle = () => {
      readerOverlay.classList.remove('is-open');
      readerOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-open-article]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openArticle(btn.getAttribute('data-open-article'));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeArticle);
    readerOverlay.addEventListener('click', (e) => {
      if (e.target === readerOverlay) closeArticle();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && readerOverlay.classList.contains('is-open')) {
        closeArticle();
      }
    });

    // Support direct deep links like blog.html#makale-1
    const hash = window.location.hash.replace('#', '');
    if (hash && document.querySelector(`template[data-article-template="${hash}"]`)) {
      openArticle(hash);
    }
  }

  /* 9. B2B Quote Form & Technical File Dropzone (iletisim.html) */
  const quoteForm = document.querySelector('[data-quote-form]');
  if (quoteForm) {
    const fileInput = quoteForm.querySelector('[data-file-input]');
    const dropzone = quoteForm.querySelector('[data-file-dropzone]');
    const fileListEl = quoteForm.querySelector('[data-file-list]');
    const feedbackEl = quoteForm.querySelector('[data-form-feedback]');
    let attachedFiles = [];

    const formatSize = (bytes) => {
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    const renderFiles = () => {
      if (!fileListEl) return;
      fileListEl.innerHTML = '';
      attachedFiles.forEach((file, index) => {
        const li = document.createElement('li');
        li.className = 'file-list__item';
        const nameSpan = document.createElement('span');
        nameSpan.textContent = `${file.name} (${formatSize(file.size)})`;
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'file-list__remove';
        removeBtn.textContent = 'Kaldır';
        removeBtn.addEventListener('click', () => {
          attachedFiles.splice(index, 1);
          renderFiles();
        });
        li.appendChild(nameSpan);
        li.appendChild(removeBtn);
        fileListEl.appendChild(li);
      });
    };

    const addFiles = (files) => {
      Array.from(files).forEach((f) => {
        if (!attachedFiles.some((existing) => existing.name === f.name && existing.size === f.size)) {
          attachedFiles.push(f);
        }
      });
      renderFiles();
    };

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files.length) {
          addFiles(fileInput.files);
          fileInput.value = '';
        }
      });
    }

    if (dropzone) {
      ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.remove('is-dragover');
        });
      });
      dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer && e.dataTransfer.files.length) {
          addFiles(e.dataTransfer.files);
        }
      });
    }

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!feedbackEl) return;

      const name = (quoteForm.querySelector('#ad-soyad')?.value || '').trim();
      const company = (quoteForm.querySelector('#firma')?.value || '').trim();
      const email = (quoteForm.querySelector('#eposta')?.value || '').trim();
      const phone = (quoteForm.querySelector('#telefon')?.value || '').trim();
      const message = (quoteForm.querySelector('#aciklama')?.value || '').trim();

      if (!name || !company || !email || !phone || !message) {
        feedbackEl.className = 'form-feedback form-feedback--error is-visible';
        feedbackEl.innerHTML =
          '<strong>Eksik Bilgi:</strong> Lütfen zorunlu iletişim ve proje alanlarını doldurun.';
        return;
      }

      const refNo = `MNS-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const fileSummary = attachedFiles.length
        ? `${attachedFiles.length} teknik dosya eklendi (${attachedFiles.map((f) => f.name).join(', ')}).`
        : 'Dosya eklenmedi; dilerseniz teknik resminizi doğrudan info@mnskaucuk.com adresine iletebilirsiniz.';

      feedbackEl.className = 'form-feedback is-visible';
      feedbackEl.innerHTML = `
        <div class="mono" style="font-size:0.75rem;color:#8a660f;letter-spacing:0.08em;margin-bottom:0.35rem;">TALEP KAYDEDİLDİ · REF: ${refNo}</div>
        <p style="margin:0;color:#14181f;font-size:0.9375rem;">Teşekkürler <strong>${name}</strong> (${company}). Proje özetiniz mühendislik ekibimize iletilmek üzere hazırlandı. ${fileSummary}</p>
      `;
      quoteForm.reset();
      attachedFiles = [];
      renderFiles();
    });
  }
})();
