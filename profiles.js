/**
 * LayerZero3D — Gestione Import / Export Profili (Bundle Master, Processo, Filamenti)
 * Pure Vanilla JS (ES6+), Zero Build Step, localStorage persistence
 */

(() => {
  'use strict';

  const SCHEMA_ID = 'layerzero3d-profile';
  const SCHEMA_VERSION = '1.0';
  const STORAGE_KEY = 'layerzero3d_profiles_v1';
  const APP_VERSION = 'v0.6.1';

  /* ========================================================================
     Default Seeded Profiles (Anycubic Kobra X · 0.4 mm · PEI Ruvido)
     ======================================================================== */
  function nowIso() {
    return new Date().toISOString();
  }

  function createDefaultStore() {
    const ts = nowIso();
    return {
      processProfiles: [
        {
          id: 'proc-petg-tree-top',
          name: 'PETG Supporti Tree TOP',
          description: 'Preset collaudato per supporti ad albero con distacco pulito in PETG.',
          slicer: 'Anycubic Slicer Next',
          nozzleMm: 0.4,
          layerHeightMm: 0.2,
          bottomShellLayers: 4,
          infillPattern: 'Gyroid',
          infillDensityPct: 20,
          supportType: 'Tree',
          supportThresholdDeg: 30,
          supportTopZMm: 0.24,
          supportTopInterfaceLayers: 3,
          supportInterfacePattern: 'Rectilinear',
          supportInterfaceSpacingMm: 0.2,
          supportXyDistanceMm: 0.8,
          brimType: 'Outer brim only',
          brimWidthMm: 6,
          brimGapMm: 0.1,
          brimFlow: 1.0,
          updatedAt: ts
        },
        {
          id: 'proc-anti-warping',
          name: 'Anti-Warping Base Ampia',
          description: 'Riduce ritiro termico su pezzi larghi: 3 layer inferiori, Giroide e brim 8 mm.',
          slicer: 'Anycubic Slicer Next',
          nozzleMm: 0.4,
          layerHeightMm: 0.2,
          bottomShellLayers: 3,
          infillPattern: 'Gyroid',
          infillDensityPct: 20,
          supportType: 'None',
          supportThresholdDeg: 30,
          supportTopZMm: 0.24,
          supportTopInterfaceLayers: 3,
          supportInterfacePattern: 'Rectilinear',
          supportInterfaceSpacingMm: 0.2,
          supportXyDistanceMm: 0.8,
          brimType: 'Outer brim only',
          brimWidthMm: 8,
          brimGapMm: 0.1,
          brimFlow: 1.0,
          updatedAt: ts
        },
        {
          id: 'proc-precisione-016',
          name: 'Meccanica Precisione 0.16',
          description: 'Per incastri, asole, tolleranze strette e filettature ISO.',
          slicer: 'Anycubic Slicer Next',
          nozzleMm: 0.4,
          layerHeightMm: 0.16,
          bottomShellLayers: 4,
          infillPattern: 'Gyroid',
          infillDensityPct: 25,
          supportType: 'Tree',
          supportThresholdDeg: 30,
          supportTopZMm: 0.24,
          supportTopInterfaceLayers: 3,
          supportInterfacePattern: 'Rectilinear',
          supportInterfaceSpacingMm: 0.2,
          supportXyDistanceMm: 0.8,
          brimType: 'Outer brim only',
          brimWidthMm: 6,
          brimGapMm: 0.1,
          brimFlow: 1.0,
          updatedAt: ts
        }
      ],
      filamentProfiles: [
        {
          id: 'fil-esun-petg-plus',
          name: 'eSUN PETG+ (Preferito)',
          brand: 'eSUN',
          material: 'PETG+',
          nozzleFirstC: 245,
          nozzleOtherC: 240,
          bedFirstC: 80,
          bedOtherC: 75,
          flowRatio: 0.98,
          maxVolumetricSpeed: 16,
          fanOffLayers: 3,
          fanMinPct: 15,
          fanMinTimeS: 30,
          fanMaxPct: 45,
          fanMaxTimeS: 12,
          dryingTempC: 65,
          dryingHours: 6,
          notes: 'Finitura satinata/semi-opaca, stringing minimo, ottima tenuta meccanica.',
          updatedAt: ts
        },
        {
          id: 'fil-esun-petg-hs',
          name: 'eSUN PETG Basic (High-Speed)',
          brand: 'eSUN',
          material: 'PETG',
          nozzleFirstC: 250,
          nozzleOtherC: 245,
          bedFirstC: 80,
          bedOtherC: 75,
          flowRatio: 0.98,
          maxVolumetricSpeed: 16,
          fanOffLayers: 3,
          fanMinPct: 15,
          fanMinTimeS: 30,
          fanMaxPct: 50,
          fanMaxTimeS: 12,
          dryingTempC: 65,
          dryingHours: 6,
          notes: 'Base Anycubic High Speed PETG; fino a 18 mm³/s alzando ugello a 250 °C.',
          updatedAt: ts
        },
        {
          id: 'fil-sunlu-pla-plus-v2',
          name: 'SUNLU PLA+ v.2',
          brand: 'SUNLU',
          material: 'PLA+',
          nozzleFirstC: 215,
          nozzleOtherC: 210,
          bedFirstC: 65,
          bedOtherC: 60,
          flowRatio: 0.98,
          maxVolumetricSpeed: 18,
          fanOffLayers: 1,
          fanMinPct: 100,
          fanMinTimeS: 30,
          fanMaxPct: 100,
          fanMaxTimeS: 12,
          dryingTempC: 50,
          dryingHours: 4,
          notes: 'Umidità ambientale ideale < 40% (ottimale ~35%).',
          updatedAt: ts
        }
      ]
    };
  }

  /* ========================================================================
     Storage & Helpers
     ======================================================================== */
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultStore();
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        Array.isArray(parsed.processProfiles) &&
        Array.isArray(parsed.filamentProfiles)
      ) {
        return parsed;
      }
    } catch {
      // Fallback to defaults if corrupted
    }
    return createDefaultStore();
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch {
      return false;
    }
  }

  function slugify(str) {
    return (str || 'profilo')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'profilo';
  }

  function generateId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function notify(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(notify._timer);
    notify._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function downloadJson(filename, payload) {
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copyText(text) {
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

  /* ========================================================================
     Payload Builders & Validators
     ======================================================================== */
  function buildBundlePayload(store) {
    return {
      schema: SCHEMA_ID,
      schemaVersion: SCHEMA_VERSION,
      type: 'bundle',
      appVersion: APP_VERSION,
      exportedAt: nowIso(),
      processProfiles: store.processProfiles,
      filamentProfiles: store.filamentProfiles
    };
  }

  function buildProcessPayload(profiles) {
    const list = Array.isArray(profiles) ? profiles : [profiles];
    return {
      schema: SCHEMA_ID,
      schemaVersion: SCHEMA_VERSION,
      type: 'process',
      appVersion: APP_VERSION,
      exportedAt: nowIso(),
      ...(list.length === 1 ? { profile: list[0] } : { profiles: list })
    };
  }

  function buildFilamentPayload(profiles) {
    const list = Array.isArray(profiles) ? profiles : [profiles];
    return {
      schema: SCHEMA_ID,
      schemaVersion: SCHEMA_VERSION,
      type: 'filament',
      appVersion: APP_VERSION,
      exportedAt: nowIso(),
      ...(list.length === 1 ? { profile: list[0] } : { profiles: list })
    };
  }

  function sanitizeProcessProfile(raw) {
    if (!raw || typeof raw !== 'object' || !String(raw.name || '').trim()) {
      return null;
    }
    return {
      id: String(raw.id || generateId('proc')),
      name: String(raw.name).trim(),
      description: String(raw.description || '').trim(),
      slicer: String(raw.slicer || 'Anycubic Slicer Next').trim(),
      nozzleMm: Number.isFinite(Number(raw.nozzleMm)) ? Number(raw.nozzleMm) : 0.4,
      layerHeightMm: Number.isFinite(Number(raw.layerHeightMm)) ? Number(raw.layerHeightMm) : 0.2,
      bottomShellLayers: Number.isFinite(Number(raw.bottomShellLayers)) ? Number(raw.bottomShellLayers) : 4,
      infillPattern: String(raw.infillPattern || 'Gyroid').trim(),
      infillDensityPct: Number.isFinite(Number(raw.infillDensityPct)) ? Number(raw.infillDensityPct) : 20,
      supportType: String(raw.supportType || 'Tree').trim(),
      supportThresholdDeg: Number.isFinite(Number(raw.supportThresholdDeg)) ? Number(raw.supportThresholdDeg) : 30,
      supportTopZMm: Number.isFinite(Number(raw.supportTopZMm)) ? Number(raw.supportTopZMm) : 0.24,
      supportTopInterfaceLayers: Number.isFinite(Number(raw.supportTopInterfaceLayers)) ? Number(raw.supportTopInterfaceLayers) : 3,
      supportInterfacePattern: String(raw.supportInterfacePattern || 'Rectilinear').trim(),
      supportInterfaceSpacingMm: Number.isFinite(Number(raw.supportInterfaceSpacingMm)) ? Number(raw.supportInterfaceSpacingMm) : 0.2,
      supportXyDistanceMm: Number.isFinite(Number(raw.supportXyDistanceMm)) ? Number(raw.supportXyDistanceMm) : 0.8,
      brimType: String(raw.brimType || 'Outer brim only').trim(),
      brimWidthMm: Number.isFinite(Number(raw.brimWidthMm)) ? Number(raw.brimWidthMm) : 6,
      brimGapMm: Number.isFinite(Number(raw.brimGapMm)) ? Number(raw.brimGapMm) : 0.1,
      brimFlow: Number.isFinite(Number(raw.brimFlow)) ? Number(raw.brimFlow) : 1.0,
      updatedAt: String(raw.updatedAt || nowIso())
    };
  }

  function sanitizeFilamentProfile(raw) {
    if (!raw || typeof raw !== 'object' || !String(raw.name || '').trim()) {
      return null;
    }
    return {
      id: String(raw.id || generateId('fil')),
      name: String(raw.name).trim(),
      brand: String(raw.brand || '').trim(),
      material: String(raw.material || 'PETG').trim(),
      nozzleFirstC: Number.isFinite(Number(raw.nozzleFirstC)) ? Number(raw.nozzleFirstC) : 245,
      nozzleOtherC: Number.isFinite(Number(raw.nozzleOtherC)) ? Number(raw.nozzleOtherC) : 240,
      bedFirstC: Number.isFinite(Number(raw.bedFirstC)) ? Number(raw.bedFirstC) : 80,
      bedOtherC: Number.isFinite(Number(raw.bedOtherC)) ? Number(raw.bedOtherC) : 75,
      flowRatio: Number.isFinite(Number(raw.flowRatio)) ? Number(raw.flowRatio) : 0.98,
      maxVolumetricSpeed: Number.isFinite(Number(raw.maxVolumetricSpeed)) ? Number(raw.maxVolumetricSpeed) : 16,
      fanOffLayers: Number.isFinite(Number(raw.fanOffLayers)) ? Number(raw.fanOffLayers) : 3,
      fanMinPct: Number.isFinite(Number(raw.fanMinPct)) ? Number(raw.fanMinPct) : 15,
      fanMinTimeS: Number.isFinite(Number(raw.fanMinTimeS)) ? Number(raw.fanMinTimeS) : 30,
      fanMaxPct: Number.isFinite(Number(raw.fanMaxPct)) ? Number(raw.fanMaxPct) : 45,
      fanMaxTimeS: Number.isFinite(Number(raw.fanMaxTimeS)) ? Number(raw.fanMaxTimeS) : 12,
      dryingTempC: Number.isFinite(Number(raw.dryingTempC)) ? Number(raw.dryingTempC) : 65,
      dryingHours: Number.isFinite(Number(raw.dryingHours)) ? Number(raw.dryingHours) : 6,
      notes: String(raw.notes || '').trim(),
      updatedAt: String(raw.updatedAt || nowIso())
    };
  }

  function mergeProfilesById(existing, incoming) {
    const map = new Map(existing.map((item) => [item.id, item]));
    let added = 0;
    let updated = 0;

    incoming.forEach((item) => {
      if (map.has(item.id)) {
        map.set(item.id, item);
        updated += 1;
      } else {
        map.set(item.id, item);
        added += 1;
      }
    });

    return { list: Array.from(map.values()), added, updated };
  }

  /* ========================================================================
     UI Controller
     ======================================================================== */
  function initProfilesManager() {
    const root = document.getElementById('profili-io');
    if (!root) return;

    let store = loadStore();

    // DOM elements
    const statusBox = document.getElementById('profile-status');
    const bundleCountEl = document.getElementById('bundle-counts');
    const processListEl = document.getElementById('process-profiles-list');
    const filamentListEl = document.getElementById('filament-profiles-list');
    const bundleModeEl = document.getElementById('bundle-import-mode');

    const inputBundle = document.getElementById('import-bundle-input');
    const inputProcess = document.getElementById('import-process-input');
    const inputFilament = document.getElementById('import-filament-input');

    // Modal Editor elements
    const modal = document.getElementById('profile-modal');
    const modalTitle = document.getElementById('profile-modal-title');
    const modalForm = document.getElementById('profile-modal-form');
    const modalFields = document.getElementById('profile-modal-fields');
    let activeEditContext = null; // { kind: 'process'|'filament', id: string|null }

    function showStatus(kind, message) {
      if (!statusBox) return;
      statusBox.hidden = false;
      statusBox.className = `profile-status profile-status-${kind}`;
      statusBox.textContent = message;
    }

    function clearStatus() {
      if (!statusBox) return;
      statusBox.hidden = true;
      statusBox.textContent = '';
    }

    function renderCounts() {
      if (!bundleCountEl) return;
      const pCount = store.processProfiles.length;
      const fCount = store.filamentProfiles.length;
      bundleCountEl.textContent = `${pCount} processi · ${fCount} filamenti`;
    }

    function renderProcessList() {
      if (!processListEl) return;
      if (!store.processProfiles.length) {
        processListEl.innerHTML = `<div class="profile-empty">Nessun profilo di processo salvato. Crea un nuovo profilo o importa un file JSON.</div>`;
        return;
      }

      processListEl.innerHTML = store.processProfiles
        .map((p) => `
          <div class="profile-item" data-kind="process" data-id="${escapeHtml(p.id)}">
            <div class="profile-item-main">
              <div class="profile-item-title">${escapeHtml(p.name)}</div>
              <div class="profile-item-meta">
                Layer <code>${p.layerHeightMm}</code> · Bottom <code>${p.bottomShellLayers}</code> · ${escapeHtml(p.infillPattern)} <code>${p.infillDensityPct}%</code> · Supporto <code>${escapeHtml(p.supportType)}</code> (Z <code>${p.supportTopZMm}</code>) · Brim <code>${p.brimWidthMm} mm</code>
              </div>
              ${p.description ? `<div class="profile-item-desc">${escapeHtml(p.description)}</div>` : ''}
            </div>
            <div class="profile-item-actions">
              <button type="button" class="btn-mini" data-action="export-one" data-kind="process" data-id="${escapeHtml(p.id)}">Esporta JSON</button>
              <button type="button" class="btn-mini" data-action="copy-json" data-kind="process" data-id="${escapeHtml(p.id)}">Copia</button>
              <button type="button" class="btn-mini" data-action="edit" data-kind="process" data-id="${escapeHtml(p.id)}">Modifica</button>
              <button type="button" class="btn-mini btn-mini-danger" data-action="delete" data-kind="process" data-id="${escapeHtml(p.id)}">Elimina</button>
            </div>
          </div>
        `)
        .join('');
    }

    function renderFilamentList() {
      if (!filamentListEl) return;
      if (!store.filamentProfiles.length) {
        filamentListEl.innerHTML = `<div class="profile-empty">Nessun profilo filamento salvato. Crea un nuovo profilo o importa un file JSON.</div>`;
        return;
      }

      filamentListEl.innerHTML = store.filamentProfiles
        .map((f) => `
          <div class="profile-item" data-kind="filament" data-id="${escapeHtml(f.id)}">
            <div class="profile-item-main">
              <div class="profile-item-title">
                ${escapeHtml(f.name)}
                <span class="badge badge-neutral" style="margin-left:6px;">${escapeHtml(f.material)}</span>
              </div>
              <div class="profile-item-meta">
                Nozzle <code>${f.nozzleFirstC}/${f.nozzleOtherC} °C</code> · PEI <code>${f.bedFirstC}/${f.bedOtherC} °C</code> · Flow <code>${f.flowRatio}</code> · Max <code>${f.maxVolumetricSpeed} mm³/s</code> · Fan <code>${f.fanMinPct}-${f.fanMaxPct}%</code>
              </div>
              ${f.notes ? `<div class="profile-item-desc">${escapeHtml(f.notes)}</div>` : ''}
            </div>
            <div class="profile-item-actions">
              <button type="button" class="btn-mini" data-action="export-one" data-kind="filament" data-id="${escapeHtml(f.id)}">Esporta JSON</button>
              <button type="button" class="btn-mini" data-action="copy-json" data-kind="filament" data-id="${escapeHtml(f.id)}">Copia</button>
              <button type="button" class="btn-mini" data-action="edit" data-kind="filament" data-id="${escapeHtml(f.id)}">Modifica</button>
              <button type="button" class="btn-mini btn-mini-danger" data-action="delete" data-kind="filament" data-id="${escapeHtml(f.id)}">Elimina</button>
            </div>
          </div>
        `)
        .join('');
    }

    function renderAll() {
      renderCounts();
      renderProcessList();
      renderFilamentList();
    }

    /* --------------------------------------------------------------------
       Import Handlers (with strict type & JSON validation)
       -------------------------------------------------------------------- */
    async function readJsonFile(file) {
      if (!file) throw new Error('Nessun file selezionato.');
      const text = await file.text();
      try {
        return JSON.parse(text);
      } catch {
        throw new Error(`Il file "${file.name}" non contiene JSON valido.`);
      }
    }

    async function handleImport(expectedType, file) {
      showStatus('info', `Lettura e validazione di "${file.name}"...`);

      try {
        const data = await readJsonFile(file);
        const detectedType = data && data.type ? String(data.type).toLowerCase() : null;

        if (detectedType && detectedType !== expectedType) {
          const labels = {
            bundle: 'Bundle Master',
            process: 'Profilo di Processo',
            filament: 'Profilo Filamento'
          };
          throw new Error(
            `Tipo file non corrispondente: hai caricato un "${labels[detectedType] || detectedType}", ma questo pulsante importa "${labels[expectedType]}". Usa il pannello corretto.`
          );
        }

        if (expectedType === 'bundle') {
          const rawProc = Array.isArray(data.processProfiles) ? data.processProfiles : [];
          const rawFil = Array.isArray(data.filamentProfiles) ? data.filamentProfiles : [];
          const cleanProc = rawProc.map(sanitizeProcessProfile).filter(Boolean);
          const cleanFil = rawFil.map(sanitizeFilamentProfile).filter(Boolean);

          if (!cleanProc.length && !cleanFil.length) {
            throw new Error('Bundle Master vuoto o non valido: attesi array "processProfiles" e/o "filamentProfiles".');
          }

          const mode = bundleModeEl ? bundleModeEl.value : 'merge';
          if (mode === 'replace') {
            store = { processProfiles: cleanProc, filamentProfiles: cleanFil };
            saveStore(store);
            renderAll();
            showStatus('success', `Bundle Master sostituito: ${cleanProc.length} processi e ${cleanFil.length} filamenti importati.`);
            notify('Bundle Master importato (sostituito)');
          } else {
            const pRes = mergeProfilesById(store.processProfiles, cleanProc);
            const fRes = mergeProfilesById(store.filamentProfiles, cleanFil);
            store = { processProfiles: pRes.list, filamentProfiles: fRes.list };
            saveStore(store);
            renderAll();
            showStatus(
              'success',
              `Bundle Master unito: Processi (+${pRes.added} nuovi, ${pRes.updated} agg.) · Filamenti (+${fRes.added} nuovi, ${fRes.updated} agg.).`
            );
            notify('Bundle Master unito con successo');
          }
          return;
        }

        if (expectedType === 'process') {
          const rawList = Array.isArray(data.profiles)
            ? data.profiles
            : data.profile
              ? [data.profile]
              : Array.isArray(data)
                ? data
                : [data];
          const cleanList = rawList.map(sanitizeProcessProfile).filter(Boolean);
          if (!cleanList.length) {
            throw new Error('Nessun profilo di processo valido trovato nel file JSON (campo obbligatorio: "name").');
          }
          const res = mergeProfilesById(store.processProfiles, cleanList);
          store.processProfiles = res.list;
          saveStore(store);
          renderAll();
          showStatus('success', `Importazione Processi completata: +${res.added} nuovi, ${res.updated} aggiornati.`);
          notify(`Importati ${cleanList.length} profili di processo`);
          return;
        }

        if (expectedType === 'filament') {
          const rawList = Array.isArray(data.profiles)
            ? data.profiles
            : data.profile
              ? [data.profile]
              : Array.isArray(data)
                ? data
                : [data];
          const cleanList = rawList.map(sanitizeFilamentProfile).filter(Boolean);
          if (!cleanList.length) {
            throw new Error('Nessun profilo filamento valido trovato nel file JSON (campo obbligatorio: "name").');
          }
          const res = mergeProfilesById(store.filamentProfiles, cleanList);
          store.filamentProfiles = res.list;
          saveStore(store);
          renderAll();
          showStatus('success', `Importazione Filamenti completata: +${res.added} nuovi, ${res.updated} aggiornati.`);
          notify(`Importati ${cleanList.length} profili filamento`);
        }
      } catch (err) {
        showStatus('error', err && err.message ? err.message : 'Errore sconosciuto durante la lettura del JSON.');
      }
    }

    if (inputBundle) {
      inputBundle.addEventListener('change', () => {
        if (inputBundle.files[0]) handleImport('bundle', inputBundle.files[0]);
        inputBundle.value = '';
      });
    }
    if (inputProcess) {
      inputProcess.addEventListener('change', () => {
        if (inputProcess.files[0]) handleImport('process', inputProcess.files[0]);
        inputProcess.value = '';
      });
    }
    if (inputFilament) {
      inputFilament.addEventListener('change', () => {
        if (inputFilament.files[0]) handleImport('filament', inputFilament.files[0]);
        inputFilament.value = '';
      });
    }

    /* --------------------------------------------------------------------
       Modal Create / Edit Form
       -------------------------------------------------------------------- */
    function openEditor(kind, existing = null) {
      if (!modal || !modalFields || !modalTitle) return;
      activeEditContext = { kind, id: existing ? existing.id : null };

      if (kind === 'process') {
        const p = existing || sanitizeProcessProfile({ name: 'Nuovo Profilo Processo' });
        modalTitle.textContent = existing ? `Modifica Processo: ${p.name}` : 'Nuovo Profilo di Processo';
        modalFields.innerHTML = `
          <label class="form-field form-field-full"><span>Nome profilo *</span><input name="name" type="text" required value="${escapeHtml(p.name)}"></label>
          <label class="form-field form-field-full"><span>Descrizione</span><input name="description" type="text" value="${escapeHtml(p.description)}"></label>
          <label class="form-field"><span>Altezza layer (mm)</span><input name="layerHeightMm" type="number" step="0.02" value="${p.layerHeightMm}"></label>
          <label class="form-field"><span>Bottom Shell Layers</span><input name="bottomShellLayers" type="number" step="1" value="${p.bottomShellLayers}"></label>
          <label class="form-field"><span>Pattern infill</span><input name="infillPattern" type="text" value="${escapeHtml(p.infillPattern)}"></label>
          <label class="form-field"><span>Densità infill (%)</span><input name="infillDensityPct" type="number" step="1" value="${p.infillDensityPct}"></label>
          <label class="form-field"><span>Tipo supporto</span><input name="supportType" type="text" value="${escapeHtml(p.supportType)}"></label>
          <label class="form-field"><span>Top Z Distance (mm)</span><input name="supportTopZMm" type="number" step="0.02" value="${p.supportTopZMm}"></label>
          <label class="form-field"><span>Interface layers</span><input name="supportTopInterfaceLayers" type="number" step="1" value="${p.supportTopInterfaceLayers}"></label>
          <label class="form-field"><span>XY Support Distance (mm)</span><input name="supportXyDistanceMm" type="number" step="0.1" value="${p.supportXyDistanceMm}"></label>
          <label class="form-field"><span>Larghezza Brim (mm)</span><input name="brimWidthMm" type="number" step="1" value="${p.brimWidthMm}"></label>
          <label class="form-field"><span>Spazio Brim-oggetto (mm)</span><input name="brimGapMm" type="number" step="0.05" value="${p.brimGapMm}"></label>
        `;
      } else {
        const f = existing || sanitizeFilamentProfile({ name: 'Nuovo Profilo Filamento', material: 'PETG' });
        modalTitle.textContent = existing ? `Modifica Filamento: ${f.name}` : 'Nuovo Profilo Filamento';
        modalFields.innerHTML = `
          <label class="form-field form-field-full"><span>Nome profilo *</span><input name="name" type="text" required value="${escapeHtml(f.name)}"></label>
          <label class="form-field"><span>Marca</span><input name="brand" type="text" value="${escapeHtml(f.brand)}"></label>
          <label class="form-field"><span>Materiale</span><input name="material" type="text" value="${escapeHtml(f.material)}"></label>
          <label class="form-field"><span>Nozzle 1° strato (°C)</span><input name="nozzleFirstC" type="number" step="1" value="${f.nozzleFirstC}"></label>
          <label class="form-field"><span>Nozzle altri strati (°C)</span><input name="nozzleOtherC" type="number" step="1" value="${f.nozzleOtherC}"></label>
          <label class="form-field"><span>Piatto PEI 1° (°C)</span><input name="bedFirstC" type="number" step="1" value="${f.bedFirstC}"></label>
          <label class="form-field"><span>Piatto PEI altri (°C)</span><input name="bedOtherC" type="number" step="1" value="${f.bedOtherC}"></label>
          <label class="form-field"><span>Flow Ratio</span><input name="flowRatio" type="number" step="0.01" value="${f.flowRatio}"></label>
          <label class="form-field"><span>Volumetric Max (mm³/s)</span><input name="maxVolumetricSpeed" type="number" step="0.5" value="${f.maxVolumetricSpeed}"></label>
          <label class="form-field"><span>Ventola min (%)</span><input name="fanMinPct" type="number" step="5" value="${f.fanMinPct}"></label>
          <label class="form-field"><span>Ventola max (%)</span><input name="fanMaxPct" type="number" step="5" value="${f.fanMaxPct}"></label>
          <label class="form-field form-field-full"><span>Note</span><input name="notes" type="text" value="${escapeHtml(f.notes)}"></label>
        `;
      }

      modal.hidden = false;
      const firstInput = modalFields.querySelector('input');
      if (firstInput) firstInput.focus();
    }

    function closeEditor() {
      if (!modal) return;
      modal.hidden = true;
      activeEditContext = null;
    }

    if (modalForm) {
      modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!activeEditContext) return;
        const fd = new FormData(modalForm);
        const obj = Object.fromEntries(fd.entries());
        obj.id = activeEditContext.id || generateId(activeEditContext.kind === 'process' ? 'proc' : 'fil');
        obj.updatedAt = nowIso();

        if (activeEditContext.kind === 'process') {
          const prev = store.processProfiles.find((x) => x.id === obj.id) || {};
          const clean = sanitizeProcessProfile({ ...prev, ...obj });
          if (!clean) {
            showStatus('error', 'Inserisci un nome valido per il profilo di processo.');
            return;
          }
          store.processProfiles = mergeProfilesById(store.processProfiles, [clean]).list;
          notify(`Processo "${clean.name}" salvato`);
          showStatus('success', `Profilo di processo "${clean.name}" salvato in locale.`);
        } else {
          const prev = store.filamentProfiles.find((x) => x.id === obj.id) || {};
          const clean = sanitizeFilamentProfile({ ...prev, ...obj });
          if (!clean) {
            showStatus('error', 'Inserisci un nome valido per il profilo filamento.');
            return;
          }
          store.filamentProfiles = mergeProfilesById(store.filamentProfiles, [clean]).list;
          notify(`Filamento "${clean.name}" salvato`);
          showStatus('success', `Profilo filamento "${clean.name}" salvato in locale.`);
        }

        saveStore(store);
        renderAll();
        closeEditor();
      });
    }

    /* --------------------------------------------------------------------
       Global Delegated Clicks inside #profili-io & Modal
       -------------------------------------------------------------------- */
    root.addEventListener('click', async (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      const kind = btn.dataset.kind;
      const id = btn.dataset.id;

      if (action === 'export-bundle') {
        downloadJson(`layerzero3d-bundle-master-${APP_VERSION}.json`, buildBundlePayload(store));
        showStatus('success', `Esportato Bundle Master (${store.processProfiles.length} processi, ${store.filamentProfiles.length} filamenti).`);
        notify('Bundle Master esportato');
        return;
      }

      if (action === 'export-all-process') {
        downloadJson(`layerzero3d-process-profiles-${APP_VERSION}.json`, buildProcessPayload(store.processProfiles));
        showStatus('success', `Esportati ${store.processProfiles.length} profili di processo.`);
        notify('Profili processo esportati');
        return;
      }

      if (action === 'export-all-filament') {
        downloadJson(`layerzero3d-filament-profiles-${APP_VERSION}.json`, buildFilamentPayload(store.filamentProfiles));
        showStatus('success', `Esportati ${store.filamentProfiles.length} profili filamento.`);
        notify('Profili filamento esportati');
        return;
      }

      if (action === 'import-bundle' && inputBundle) {
        clearStatus();
        inputBundle.click();
        return;
      }
      if (action === 'import-process' && inputProcess) {
        clearStatus();
        inputProcess.click();
        return;
      }
      if (action === 'import-filament' && inputFilament) {
        clearStatus();
        inputFilament.click();
        return;
      }

      if (action === 'new-process') {
        openEditor('process', null);
        return;
      }
      if (action === 'new-filament') {
        openEditor('filament', null);
        return;
      }

      if (action === 'reset-defaults') {
        store = createDefaultStore();
        saveStore(store);
        renderAll();
        showStatus('success', 'Preset di fabbrica LayerZero3D ripristinati.');
        notify('Preset base ripristinati');
        return;
      }

      // Per-item actions
      const collection = kind === 'process' ? store.processProfiles : store.filamentProfiles;
      const item = collection.find((x) => x.id === id);
      if (!item) return;

      if (action === 'export-one') {
        const payload = kind === 'process' ? buildProcessPayload(item) : buildFilamentPayload(item);
        downloadJson(`layerzero3d-${kind}-${slugify(item.name)}.json`, payload);
        notify(`Esportato: ${item.name}`);
      } else if (action === 'copy-json') {
        const payload = kind === 'process' ? buildProcessPayload(item) : buildFilamentPayload(item);
        try {
          await copyText(JSON.stringify(payload, null, 2));
          notify(`JSON copiato: ${item.name}`);
        } catch {
          showStatus('error', 'Impossibile copiare il JSON negli appunti.');
        }
      } else if (action === 'edit') {
        openEditor(kind, item);
      } else if (action === 'delete') {
        if (kind === 'process') {
          store.processProfiles = store.processProfiles.filter((x) => x.id !== id);
        } else {
          store.filamentProfiles = store.filamentProfiles.filter((x) => x.id !== id);
        }
        saveStore(store);
        renderAll();
        showStatus('info', `Profilo "${item.name}" eliminato.`);
        notify(`Eliminato: ${item.name}`);
      }
    });

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-profile-modal-close]')) {
          closeEditor();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
          closeEditor();
        }
      });
    }

    renderAll();
  }

  document.addEventListener('DOMContentLoaded', initProfilesManager);
})();
