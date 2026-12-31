/**
 * LayerZero3D — Interactive Technical Reference (Anycubic Kobra X)
 * Pure Vanilla JS (ES6+), Zero Build Step
 */

(() => {
  'use strict';

  const APP_VERSION = 'v0.8.5';
  const STORAGE_KEY = 'layerzero3d_checklists_v1';

  /* ========================================================================
     1. Version Sync & Toast Helper
     ======================================================================== */
  let toastTimer = null;

  function syncVersionBadges() {
    document.querySelectorAll('[data-app-version]').forEach((el) => {
      el.textContent = APP_VERSION;
    });
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  /* ========================================================================
     2. Mobile Sidebar Drawer
     ======================================================================== */
  function initSidebarDrawer() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const closeBtn = document.getElementById('sidebar-close');

    if (!sidebar || !backdrop || !toggleBtn) return;

    function openDrawer() {
      sidebar.classList.add('is-open');
      backdrop.classList.add('is-visible');
      toggleBtn.setAttribute('aria-expanded', 'true');
      backdrop.setAttribute('aria-hidden', 'false');
    }

    function closeDrawer() {
      sidebar.classList.remove('is-open');
      backdrop.classList.remove('is-visible');
      toggleBtn.setAttribute('aria-expanded', 'false');
      backdrop.setAttribute('aria-hidden', 'true');
    }

    toggleBtn.addEventListener('click', () => {
      if (sidebar.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    sidebar.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 960) {
          closeDrawer();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ========================================================================
     3. Active Section Scroll-Spy
     ======================================================================== */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll('.guide-section[data-section-id], .subsection-block[data-section-id]'));
    const navLinks = Array.from(document.querySelectorAll('.sidebar-nav .nav-link[data-section]'));
    if (!sections.length || !navLinks.length) return;

    function setActive(id) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length > 0) {
            setActive(visible[0].target.dataset.sectionId);
          }
        },
        {
          rootMargin: '-18% 0px -65% 0px',
          threshold: 0.01
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setActive(link.dataset.section));
    });
  }

  /* ========================================================================
     4. Instant Search & Quick Filter Chips
     ======================================================================== */
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function initSearch() {
    const input = document.getElementById('search-input');
    const clearBtn = document.getElementById('search-clear');
    const statusEl = document.getElementById('search-status');
    const emptyEl = document.getElementById('search-empty');
    const emptyTermEl = document.getElementById('search-empty-term');
    const resetBtn = document.getElementById('search-reset-btn');
    const kbdHint = document.querySelector('.search-kbd');

    if (!input) return;

    const sections = Array.from(document.querySelectorAll('.guide-section'));
    const items = Array.from(document.querySelectorAll('.searchable-item'));

    // Precompute searchable text index for instant filtering
    const indexedItems = items.map((el) => ({
      el,
      haystack: normalizeText(`${el.dataset.keywords || ''} ${el.textContent || ''}`)
    }));

    function applyFilter(rawQuery) {
      const query = normalizeText(rawQuery);
      const terms = query ? query.split(/\s+/).filter(Boolean) : [];

      if (clearBtn) clearBtn.hidden = terms.length === 0;
      if (kbdHint) kbdHint.style.display = terms.length === 0 ? '' : 'none';

      let matchCount = 0;

      indexedItems.forEach(({ el, haystack }) => {
        const isMatch = terms.length === 0 || terms.every((t) => haystack.includes(t));
        el.classList.toggle('is-filtered-out', !isMatch);
        if (isMatch) matchCount += 1;
      });

      // Hide sections and subsections with zero visible items
      sections.forEach((section) => {
        const visibleInSec = section.querySelectorAll('.searchable-item:not(.is-filtered-out)').length;
        section.classList.toggle('is-filtered-out', terms.length > 0 && visibleInSec === 0);
      });
      document.querySelectorAll('.subsection-block').forEach((sub) => {
        const visibleInSub = sub.querySelectorAll('.searchable-item:not(.is-filtered-out)').length;
        sub.classList.toggle('is-filtered-out', terms.length > 0 && visibleInSub === 0);
      });

      if (statusEl) {
        if (terms.length > 0) {
          statusEl.hidden = false;
          statusEl.textContent = matchCount === 1 ? '1 risultato' : `${matchCount} risultati`;
        } else {
          statusEl.hidden = true;
        }
      }

      if (emptyEl) {
        const showEmpty = terms.length > 0 && matchCount === 0;
        emptyEl.hidden = !showEmpty;
        if (showEmpty && emptyTermEl) {
          emptyTermEl.textContent = `"${rawQuery.trim()}"`;
        }
      }
    }

    input.addEventListener('input', (e) => applyFilter(e.target.value));

    function resetSearch() {
      input.value = '';
      applyFilter('');
      input.focus();
    }

    if (clearBtn) clearBtn.addEventListener('click', resetSearch);
    if (resetBtn) resetBtn.addEventListener('click', resetSearch);

    // Quick filter chips
    document.querySelectorAll('[data-quick-search]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const term = chip.dataset.quickSearch || '';
        input.value = term;
        applyFilter(term);
        input.focus();
      });
    });

    // Keyboard shortcuts: "/" or Ctrl/Cmd+K focuses search, Esc clears when focused
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const isInputFocused = tag === 'INPUT' || tag === 'TEXTAREA';

      if ((e.key === '/' && !isInputFocused) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        input.focus();
        input.select();
      } else if (e.key === 'Escape' && document.activeElement === input && input.value) {
        input.value = '';
        applyFilter('');
      }
    });
  }

  /* ========================================================================
     5. Copy Value Buttons (Clipboard API + Fallback)
     ======================================================================== */
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  function initCopyButtons() {
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('.copy-btn[data-copy]');
      if (!btn) return;

      const value = btn.dataset.copy;
      if (!value) return;

      try {
        await copyToClipboard(value);
        const label = btn.querySelector('.copy-label');
        const originalText = label ? label.textContent : '';

        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copiato';
        showToast(`Copiato: ${value}`);

        setTimeout(() => {
          btn.classList.remove('is-copied');
          if (label && originalText) label.textContent = originalText;
        }, 1500);
      } catch (err) {
        showToast('Impossibile copiare negli appunti');
      }
    });
  }

  /* ========================================================================
     6. Interactive Checklists (Persisted in localStorage)
     ======================================================================== */
  function loadChecklistState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveChecklistState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private browsing errors
    }
  }

  function initChecklists() {
    const checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"][data-check-id]'));
    if (!checkboxes.length) return;

    const state = loadChecklistState();

    function updateCounters() {
      const groups = new Set();
      checkboxes.forEach((cb) => {
        const list = cb.closest('[data-checklist-group]');
        if (list) groups.add(list.dataset.checklistGroup);
      });

      groups.forEach((group) => {
        const groupBoxes = Array.from(
          document.querySelectorAll(`[data-checklist-group="${group}"] input[type="checkbox"]`)
        );
        const done = groupBoxes.filter((c) => c.checked).length;
        const counter = document.querySelector(`[data-checklist-counter="${group}"]`);
        if (counter) {
          counter.textContent = `${done} / ${groupBoxes.length} completati`;
        }
      });

      // Global sidebar progress
      const total = checkboxes.length;
      const checkedTotal = checkboxes.filter((c) => c.checked).length;
      const pct = total > 0 ? Math.round((checkedTotal / total) * 100) : 0;

      const summaryEl = document.getElementById('sidebar-check-summary');
      const barEl = document.getElementById('sidebar-check-bar');
      if (summaryEl) summaryEl.textContent = `${checkedTotal}/${total}`;
      if (barEl) barEl.style.width = `${pct}%`;
    }

    checkboxes.forEach((cb) => {
      const id = cb.dataset.checkId;
      cb.checked = Boolean(state[id]);
      const label = cb.closest('.check-item');
      if (label) label.classList.toggle('is-checked', cb.checked);

      cb.addEventListener('change', () => {
        state[id] = cb.checked;
        if (label) label.classList.toggle('is-checked', cb.checked);
        saveChecklistState(state);
        updateCounters();
      });
    });

    document.querySelectorAll('[data-checklist-reset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.checklistReset;
        const groupBoxes = document.querySelectorAll(
          `[data-checklist-group="${group}"] input[type="checkbox"][data-check-id]`
        );
        groupBoxes.forEach((cb) => {
          cb.checked = false;
          state[cb.dataset.checkId] = false;
          const label = cb.closest('.check-item');
          if (label) label.classList.remove('is-checked');
        });
        saveChecklistState(state);
        updateCounters();
        showToast('Checklist reimpostata');
      });
    });

    updateCounters();
  }

  /* ========================================================================
     7. Tinkercad ISO Screw Turns Calculator
     ======================================================================== */
  function initTurnsCalculator() {
    const lengthInput = document.getElementById('calc-length');
    const pitchInput = document.getElementById('calc-pitch');
    const outputEl = document.getElementById('calc-turns-out');
    const copyBtn = document.getElementById('calc-copy-btn');

    if (!lengthInput || !pitchInput || !outputEl) return;

    function recalc() {
      const len = parseFloat(lengthInput.value);
      const pitch = parseFloat(pitchInput.value);

      if (!Number.isFinite(len) || !Number.isFinite(pitch) || len <= 0 || pitch <= 0) {
        outputEl.textContent = '—';
        if (copyBtn) copyBtn.dataset.copy = '';
        return;
      }

      const turns = Math.round((len / pitch) * 100) / 100;
      outputEl.textContent = turns.toLocaleString('it-IT', { maximumFractionDigits: 2 });
      if (copyBtn) copyBtn.dataset.copy = String(turns);
    }

    lengthInput.addEventListener('input', recalc);
    pitchInput.addEventListener('input', recalc);
    recalc();
  }

  /* ========================================================================
     8. Lightbox Modal for Technical Illustrations
     ======================================================================== */
  function initLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close-btn');

    if (!modal || !imgEl) return;

    let lastTrigger = null;

    function openLightbox(trigger) {
      const src = trigger.dataset.lightboxSrc;
      if (!src) return;
      const title = trigger.dataset.lightboxTitle || '';
      const thumbImg = trigger.querySelector('img');

      lastTrigger = trigger;
      imgEl.src = src;
      imgEl.alt = thumbImg ? thumbImg.alt : title;
      if (captionEl) captionEl.textContent = title;
      modal.hidden = false;
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (modal.hidden) return;
      modal.hidden = true;
      imgEl.src = '';
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.lightbox-trigger');
      if (trigger) {
        openLightbox(trigger);
        return;
      }
      if (e.target.closest('[data-lightbox-close]')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeLightbox();
      }
    });
  }

  /* ========================================================================
     9. Service Worker, Auto-Update Detection & PWA Install Prompt
     ======================================================================== */
  let swRegistration = null;

  function showUpdateBanner(newVersion = '') {
    const banner = document.getElementById('update-banner');
    const textEl = document.getElementById('update-banner-text');
    const reloadBtn = document.getElementById('update-reload-btn');
    const dismissBtn = document.getElementById('update-dismiss-btn');
    if (!banner) return;

    if (textEl) {
      textEl.textContent = newVersion
        ? `Nuova versione disponibile (${newVersion})`
        : 'Nuova versione disponibile';
    }
    banner.hidden = false;

    if (reloadBtn && !reloadBtn.dataset.bound) {
      reloadBtn.dataset.bound = '1';
      reloadBtn.addEventListener('click', async () => {
        reloadBtn.disabled = true;
        reloadBtn.textContent = 'Aggiornamento...';
        try {
          if (swRegistration) {
            await swRegistration.update();
          }
          if ('caches' in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
          }
        } catch {
          // Proceed with reload even if cache cleanup fails
        }
        window.location.reload();
      });
    }

    if (dismissBtn && !dismissBtn.dataset.bound) {
      dismissBtn.dataset.bound = '1';
      dismissBtn.addEventListener('click', () => {
        banner.hidden = true;
      });
    }
  }

  async function checkRemoteVersion() {
    if (window.location.protocol === 'file:' || !navigator.onLine) return;
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.version && data.version !== APP_VERSION) {
        showUpdateBanner(data.version);
      }
    } catch {
      // Offline or transient network error
    }
  }

  function registerServiceWorker() {
    if (window.location.protocol === 'file:') return;

    // 1. Direct version.json check (works even after Ctrl+Shift+R when SW controller is null)
    checkRemoteVersion();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkRemoteVersion();
      }
    });
    window.addEventListener('focus', checkRemoteVersion);
    setInterval(checkRemoteVersion, 2 * 60 * 1000);

    if (!('serviceWorker' in navigator)) return;

    const hadController = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController) {
        checkRemoteVersion();
        showUpdateBanner();
      }
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { scope: './', updateViaCache: 'none' })
        .then((reg) => {
          swRegistration = reg;

          if (reg.waiting && hadController) {
            showUpdateBanner();
          }

          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && hadController) {
                showUpdateBanner();
              }
            });
          });

          const checkSw = () => {
            reg.update().catch((err) => {
              console.warn('LayerZero3D SW update check failed:', err);
            });
          };

          checkSw();
          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') checkSw();
          });
          setInterval(checkSw, 5 * 60 * 1000);
        })
        .catch((err) => {
          console.warn('LayerZero3D SW registration failed:', err);
        });
    });
  }

  function initPwaInstall() {
    const sidebarBtn = document.getElementById('install-pwa-btn');
    const topbarBtn = document.getElementById('install-pwa-topbar');
    const buttons = [sidebarBtn, topbarBtn].filter(Boolean);
    if (!buttons.length) return;

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (isStandalone) return;

    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    let deferredPrompt = null;

    function setButtonsVisible(visible) {
      buttons.forEach((btn) => {
        btn.hidden = !visible;
      });
    }

    // Show sidebar install button with fallback guidance even before prompt fires
    if (sidebarBtn) sidebarBtn.hidden = false;
    if (isIos && topbarBtn) topbarBtn.hidden = false;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      setButtonsVisible(true);
    });

    async function handleInstallClick() {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          setButtonsVisible(false);
          showToast('LayerZero3D installata!');
        }
        deferredPrompt = null;
        return;
      }

      if (isIos) {
        showToast('Su iOS: apri in Safari, tocca Condividi → Aggiungi alla Home');
      } else {
        showToast('Apri menu browser (⋮) → Installa app (no incognito)');
      }
    }

    buttons.forEach((btn) => btn.addEventListener('click', handleInstallClick));

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      setButtonsVisible(false);
      showToast('App LayerZero3D aggiunta alla schermata Home');
    });
  }

  /* ========================================================================
     Init
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    syncVersionBadges();
    initSidebarDrawer();
    initScrollSpy();
    initSearch();
    initCopyButtons();
    initChecklists();
    initTurnsCalculator();
    initLightbox();
    initPwaInstall();
    registerServiceWorker();

    document.querySelectorAll('[data-download-bundle]').forEach((el) => {
      el.addEventListener('click', () => {
        showToast('Download profilo Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer avviato');
      });
    });
  });
})();
