# Changelog

Tutte le modifiche rilevanti a **LayerZero3D** sono documentate in questo file secondo il formato [Keep a Changelog](https://keepachangelog.com/it/1.1.0/) e [Semantic Versioning](https://semver.org/).

## [0.8.5] - 2026-12-31

### Fixed
- **Anycubic Slicer Next Hardened Steel & all plate temperature keys:** updated `nozzle_temperature_HS`, `nozzle_temperature_initial_layer_HS`, `hot_plate_temp*`, `textured_cool_plate_temp*`, and `supertack_plate_temp*` (in addition to `cool_plate_temp*` and `textured_plate_temp*`) across all 4 filament profiles in `assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer`.
- Aligned version to `v0.8.5` across all assets, `version.json`, `sw.js`, `README.md`, and CLI checks.

## [0.8.4] - 2026-12-31

### Changed
- **UniTak3D Cold Build Plate (Double Sided Matte + Glossy) temperatures applied to all default filament profiles** (both in `assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer` and `profiles.js` `layerzero3d_profiles_v5`):
  - **PLA / PLA+ (Matte side, spec 30–50 °C bed / 210–225 °C nozzle):** Bed `45 °C` (1st) / `40 °C`, Nozzle `215 °C` (1st) / `210 °C`.
  - **PETG (Glossy side, spec 50–70 °C bed / 245–260 °C nozzle):** Bed `65 °C` (1st) / `60 °C`, Nozzle `250 °C` (1st) / `245 °C`.
- Added the **UniTak3D Cold Build Plate** reference card and zoomable spec sheet (`assets/img/cold-plate.jpg`) inside Section 03, plus offline precache in `sw.js` (`layerzero3d-v0.8.4`).

## [0.8.3] - 2026-12-30

### Changed
- **Default Kobra X process profile (`wall_generator: "arachne"`):**
  - Updated `process/0.20mm TreeStaccoPulito @AC KX 0.4 nozzle.json` inside `assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer` to use the **Arachne** wall generator instead of Classic.
  - Added `wallGenerator` (`arachne`) support to `profiles.js` (`layerzero3d_profiles_v4`), process card metadata, modal editor, and Anycubic JSON importer.
  - Aligned version to `v0.8.3` across all assets, `version.json`, `README.md`, and CLI checks.

## [0.8.2] - 2026-12-30

### Added
- Trimmed and scaled the transparent **Anycubic Kobra X** render (`380×520`, `assets/img/kobra-x-hero.png`) and placed it cleanly on the right side of the Hero banner (with lightbox zoom on click, responsive stacking on mobile, and offline precache in `sw.js`).
- Aligned version to `v0.8.2` across all assets, `version.json`, `README.md`, and CLI checks.

## [0.8.1] - 2026-12-30

### Added
- Uploaded `docs/Anycubic-Kobra-X-Printhead-Technical-Guide.pdf` and `assets/3d/ACE-GEN2-KobraX-Printhead-Jig-v1.03-KIT-Standing-Dock.3mf` (service jig by Brian Cabalic) to the repository.
- Added a **Quick Technical Resources** strip in the Hero banner and a **Resources & Downloads** block in Section 10 linking the PDF Technical Guide, the `.3MF` Service Jig, and the official [Anycubic Kobra X Wiki](https://wiki.anycubic.com/en/fdm-3d-printer/anycubic-kobra-x).
- Updated `README.md`, `tests/run_all.sh`, `version.json`, and Service Worker (`layerzero3d-v0.8.1`).

## [0.8.0] - 2026-12-30

### Added
- **Section 10 — Anycubic Kobra X Printhead Disassembly & Hotend/Cutter Guide (ACE GEN2):**
  - Embedded `assets/img/testina.jpg` infographic with full-screen zoomable lightbox and offline precache in `sw.js`.
  - Added Introduction ("When needed"), Required Tools box (`2.0 mm` / `2.5 mm` Allen keys, tweezers/flathead, magnetic tray, optional service jig), Critical Safety Warning (powered off, unplugged, cold nozzle, fragile strain gauge wires), all **6 detailed step cards** referencing the infographic, and LayerZero3D Reassembly Tip (rear alignment tab & cable routing).
  - Added sidebar entry (`10. Smontaggio Testina`) and quick search filter chip (`Smontaggio Testina`).

### Changed
- Aligned version to `v0.8.0` across all assets, `version.json`, `README.md`, and CLI checks.

## [0.7.7] - 2026-12-29

### Fixed
- **Reliable auto-update detection (`version.json` + cache purge):**
  - Added `version.json` (excluded from Service Worker caching) polled via `fetch('./version.json?t=...', { cache: 'no-store' })` on load, tab focus/visibility, and every 2 minutes.
  - Fixes the blind spot after hard-reload (`Ctrl+Shift+R`) where `navigator.serviceWorker.controller` was `null`.
  - Clicking **Aggiorna ora** now shows `"Aggiornamento..."`, refreshes the Service Worker, purges stale caches, and reloads cleanly into the latest version.

## [0.7.6] - 2026-12-29

### Changed
- **Unified full-width fixed top bar:** moved the **LayerZero3D** logo, title, and version pill (`v0.7.6`) into a single full-width fixed header bar (`position: fixed; top: 0; left: 0; right: 0;`) alongside the instant search bar and install button.
- Positioned the desktop sidebar and mobile drawer cleanly below the fixed top bar (`top: var(--topbar-height)`), keeping the Kobra X download button and checklist progress aligned.
- Aligned version to `v0.7.6` across all assets and CLI checks.

## [0.7.5] - 2026-12-29

### Changed
- **Fixed sidebar top bar:** pinned the **LayerZero3D** logo header and footer inside the sidebar while keeping only the navigation list scrollable (`.sidebar-nav`).
- **Clickable hardware download button:** converted the `"Anycubic Kobra X / Nozzle 0.4 mm Steel · PEI Ruvido"` sidebar chip into a direct download button for `Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer` with hover feedback, download icon, and toast notification.
- Aligned version to `v0.7.5` across all assets and CLI checks.

## [0.7.4] - 2026-12-29

### Added
- **Automatic PWA update detection (`app.js` + `index.html` + `styles.css`):**
  - Registers the Service Worker with `updateViaCache: 'none'`.
  - Runs `reg.update()` on load, on tab `visibilitychange`, and every 30 minutes.
  - Listens for `updatefound`, `statechange`, and `controllerchange` to show an in-app **Update Available** banner with a one-tap **Aggiorna ora** reload button.

### Changed
- `sw.js` now bypasses HTTP cache on document navigation requests (`cache: 'no-store'`) while preserving full offline fallback.
- Aligned version to `v0.7.4` across all assets and CLI checks.

## [0.7.3] - 2026-12-29

### Changed
- Replaced `assets/img/tesa.jpg` with the updated user-provided clean infographic (`0,15/0,20 mm`).
- Bumped cache-busting query string and Service Worker cache (`layerzero3d-v0.7.3`) and aligned version across all files.

## [0.7.2] - 2026-12-29

### Changed
- **Updated Brim-Object Gap to `0.15–0.20 mm` (Anycubic Slicer Next update):**
  - Updated `brim_object_gap` to `"0.15"` inside `assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer` (`0.20mm TreeStaccoPulito @AC KX 0.4 nozzle.json`).
  - Updated default baseline profile in `profiles.js` (`layerzero3d_profiles_v3`, `brimGapMm: 0.15`).
  - Updated all Brim/Tesa descriptions, checklists, and one-tap copy buttons (`0.15` / `0.20`) in `index.html` and `README.md`.
  - Updated `assets/img/tesa.jpg` and `assets/img/warping.jpg` technical diagrams to display `0,15 - 0,20 mm` instead of `0,1 mm`, with cache-busting `?v=0.7.2` in `index.html` and `sw.js`.

## [0.7.1] - 2026-12-29

### Added
- Added visual profile installation guide (`assets/img/profili-install.jpg`) with zoomable lightbox in Section 09 and offline precache in `sw.js`.

### Changed
- Rewrote `README.md` completely from scratch in English with badges, visual profile guide, structured section table, baseline bundle summary, and deployment docs.
- Aligned version to `v0.7.1` across all assets and CLI checks.

## [0.7.0] - 2026-12-26

### Added
- **Bundle base ufficiale precaricato al primo avvio:** caricato nel repository `assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer` e impostato come stato predefinito di `profiles.js` (`localStorage` key `layerzero3d_profiles_v2` + "Ripristina preset base"):
  - Processo: `0.20mm TreeStaccoPulito @AC KX 0.4 nozzle` (`gyroid`, `tree(auto)`, Top Z `0.24`, interface `3` `rectilinear` `0.2`, XY `0.7`, outer brim `8 mm` / gap `0.1` / flow `1.0`).
  - Filamenti: `Filamentor-ProfLAB PLA Matte`, `SUNLU PLA PLA+ v2`, `eSUN PETG Base`, `eSUN PETG Base LowFan 15-30`.
- Pulsante diretto **Scarica `.anycubic_printer` base** nella Sezione 09 e precache offline del bundle in `sw.js` (`layerzero3d-v0.7.0`).

## [0.6.2] - 2026-12-26

### Fixed
- **Supporto nativo per archivi Anycubic Slicer Next (`.anycubic_printer`, `.anycubic_process`, `.anycubic_filament`, `.orca_printer`, `.zip`):** aggiunto un estrattore ZIP pure-JS basato su `DecompressionStream('deflate-raw')` (zero dipendenze esterne) e parser automatico dei JSON OrcaSlicer / Anycubic Slicer Next in `profiles.js`.
- **Supporto JSON standalone Anycubic / OrcaSlicer:** conversione automatica dei profili filamento e processo esportati singolarmente dallo slicer.
- Aggiornati gli attributi `accept` dei campi file in `index.html`, cache PWA (`layerzero3d-v0.6.2`) e test CLI.

## [0.6.1] - 2026-12-26

### Fixed
- **Conformità completa alla skill `pwa`:**
  - Incorporata `apple-touch-icon` `180×180` opaca inline in Base64 in `index.html` (regola anti-blocco TLS iOS `webbookmarkd`).
  - Aggiunti controlli automatici PWA (`mobile-web-app-capable`, `apple-touch-icon` Base64) in `tests/run_all.sh`.
  - Allineata la versione a `v0.6.1` su asset, Service Worker (`layerzero3d-v0.6.1`), UI e documentazione.

## [0.6.0] - 2026-12-26

### Added
- **Nuova Sezione 09 — Gestione Profili: Import / Export JSON (`profiles.js`):**
  - **Bundle Master:** esportazione e importazione di un backup completo `.json` contenente sia profili di processo sia profili filamento, con scelta modalità **Unisci (Merge)** o **Sostituisci tutto**.
  - **Profili Specifici di Processo:** preset precaricati Anycubic Kobra X (`PETG Supporti Tree TOP`, `Anti-Warping Base Ampia`, `Meccanica Precisione 0.16`), creazione/modifica tramite modal, copia JSON, esportazione singola/multipla e importazione JSON validata.
  - **Profili di Filamenti:** preset precaricati (`eSUN PETG+`, `eSUN PETG Basic HS`, `SUNLU PLA+ v.2`), creazione/modifica tramite modal, copia JSON, esportazione singola/multipla e importazione JSON validata.
  - Validazione rigorosa del tipo file con banner di stato diagnostico esplicito (`loading` → `success` | `error`) e persistenza automatica in `localStorage`.

### Changed
- Aggiornati sidebar, ricerca rapida (`Import / Export`), cache PWA (`layerzero3d-v0.6.0` con precache di `profiles.js`), `README.md` e test CLI.

## [0.5.1] - 2026-12-24

### Fixed
- **Installabilità PWA su GitHub Pages:** impostati percorsi espliciti `/LayerZero3D/` in `manifest.json` (`id`, `start_url`, `scope`), aggiunto meta tag `mobile-web-app-capable` in `index.html` e registrazione Service Worker con `scope: './'` esplicito.
- **Pulsante "Installa App" in-app:** aggiunto supporto a `beforeinstallprompt` e `appinstalled` con pulsante dedicato nella sidebar e nella topbar, più istruzioni contestuali per iOS Safari (*Condividi → Aggiungi alla Home*).

## [0.5.0] - 2026-12-20

### Added
- **Nuova Sezione 05 — Risoluzione Problemi: Primo Strato con Ondulazioni (Rippling / Creste):**
  - Spiegazione del fenomeno (*rippling*, onde, creste perpendicolari all'ugello) e delle 4 cause principali (Z-Offset troppo basso, sovraestrusione > 100%, piatto PEI non sgrassato, mesh non aggiornata a caldo).
  - Soluzioni immediate con pulsanti **Copia** rapidi per `+0.02 mm`, `+0.05 mm`, `95%` e `100%`, oltre ai parametri di autolivellamento a caldo (`60–65 °C` piatto / `140 °C` ugello) e pulizia PEI con Svelto/Nelsen + IPA.
  - Checklist interattiva salvata in `localStorage`: *"Procedura step-by-step se il primo strato fa le onde"*.
  - Illustrazione tecnica `assets/img/rippling.jpeg` integrata con lightbox zoomabile e cache offline in `sw.js`.
- Voce dedicata nella sidebar (`5. Primo Strato (Rippling)`), chip rapido `Rippling / Onde` e keyword di ricerca aggiornate (`rippling`, `ondulazioni`, `creste`, `primo strato`, `onde`, `z-offset basso`, `rugosità`, `prima passata`).

### Changed
- Rinumerate le sezioni successive (06 Formati Esportazione, 07 CAD & Design FDM, 08 Manutenzione Kobra X) e aggiornati README, cache PWA (`layerzero3d-v0.5.0`) e test CLI.

## [0.4.0] - 2026-12-08

### Added
- **Tabella Tolleranze Calibrate PLA / PLA+ (ugello `0,4 mm` — Anycubic Kobra X)** nella sotto-sezione 6.B:
  - Incastro fermo / a pressione: `-0,02 / -0,03 mm` per lato (gioco totale `0,04 – 0,06 mm`) per sostituire il `-0,05 mm` quando il pezzo balla.
  - Incastro molto saldo / interferenza leggera: `0,00 / +0,02 mm` per lato (con smusso d'imbocco `0,3–0,5 mm` e assenza di *elephant's foot*).
  - Scorrimento preciso: `-0,06 / -0,08 mm` per lato (gioco totale `0,12 – 0,16 mm`).
  - Nota pratica per evitare colla/spessori improvvisati e pulsanti **Copia** dedicati (`-0.02`, `-0.03`, `0.00`, `+0.02`, `-0.06`, `-0.08`).
- Keyword di ricerca istantanea aggiornate (`pla più stretto`, `balla`, `-0.02`, `-0.03`, `interferenza`, `elephant's foot`, `smusso`).

## [0.3.0] - 2026-12-08

### Added
- **Sotto-sezione 6.B — Tolleranze Incastri Meccanici (Fusion 360 / PETG):**
  - Regola d'oro del comando **Premi/Trascina** (`Q`) sul raddoppio del gioco e selezione delle sole facce a contatto.
  - Tabella tolleranze calibrate per ugello `0,4 mm` in PETG (incastro fermo `-0,05 / -0,08 mm`, scorrimento preciso `-0,10 / -0,12 mm`, accoppiamento libero `-0,15 / -0,20 mm`) con pulsanti **Copia** rapidi (`-0.05`, `-0.08`, `-0.10`, `-0.15`, `0.15`).
  - Trucco per extra tenuta meccanica con **micro-nervature di frizione** (`0,15 – 0,20 mm`) o dentino *snap-fit*.
  - Illustrazione tecnica `assets/img/tolleranze.jpg` integrata con lightbox zoomabile e cache offline `sw.js`.
- Sotto-voce dedicata nella sidebar (`Tolleranze Incastri PETG`), chip filtro rapido `Tolleranze` e keyword di ricerca aggiornate (`tolleranze`, `incastro`, `gioco`, `offset`, `premi trascina`, `nervature`, `snap-fit`).

## [0.2.1] - 2026-12-08

### Changed
- Arricchita la sezione **Risoluzione Problemi: Warping** evidenziando esplicitamente il ruolo del riempimento **Giroide (Gyroid) 15–25%** nel distribuire le tensioni termiche senza tirare gli angoli (rispetto a pattern lineari o al 100%).

## [0.2.0] - 2026-12-08

### Added
- **Nuova Sezione 04 — Risoluzione Problemi: Warping (Imbarcamento):** spiegazione del fenomeno, le 3 cause principali, rimedi collaudati con pulsanti copia-valore (Bottom Shell Layers `3–4`, Giroide `15–25%`, Tesa esterna `6–8 mm` / gap `0,1 mm`, *Mouse Ears*, piatto costante `80 °C` PETG / `65 °C` PLA+, pulizia PEI) e checklist anti-warping salvata in `localStorage`.
- **Nuova Sezione 05 — Guida ai Formati di Esportazione (CAD → Slicer):** confronto pratico tra `3MF`, `STEP` (deflessione lineare `0,003 mm`, deflessione angolare `0,50`, opzione *Dividi composti*) e `STL`.
- **Illustrazioni tecniche integrate con Lightbox zoomabile:** `assets/img/warping.jpg`, `assets/img/supporti.jpg` e `assets/img/tesa.jpg` espandibili a schermo intero con chiusura via pulsante, backdrop o tasto `Esc`.

### Changed
- Aggiornata la palette CSS Variables Dark Maker UI con accenti tecnici `#00d2ff` (cyan) e `#ff6b00` (orange).
- Aggiornati sidebar, filtri rapidi e ricerca istantanea per supportare `warping`, `imbarcamento`, `3mf`, `step`, `deflection`, `mouse ears`.
- Aggiornata cache Service Worker (`layerzero3d-v0.2.0`) per includere le illustrazioni offline.

## [0.1.0] - 2026-12-08

### Added
- Prima release della web app statica responsive **LayerZero3D** (Vanilla HTML5, CSS3, JS puro, zero build step).
- Tema scuro tecnico ("Dark Maker UI") con singolo colore d'accento ciano, sidebar fissa su desktop e drawer mobile.
- Ricerca istantanea con filtri rapidi, scorciatoie da tastiera (`/` e `Ctrl+K`) e stato vuoto esplicito.
- Pulsanti **Copia** su tutti i parametri chiave dello slicer con feedback visivo e notifica toast.
- Contenuti tecnici completi per **Anycubic Kobra X** (ugello 0.4 mm acciaio temprato, piatto PEI ruvido):
  - Sezione 1: Profili Filamenti & Velocità (`eSUN PETG+`, `eSUN PETG Basic High-Speed`, `SUNLU PLA+ v.2`, `Creality PETG Refill`).
  - Sezione 2: Preset "TOP" Supporti ad Albero per PETG con tabella parametri e valori rami.
  - Sezione 3: Adesione piatto PEI, parametri Tesa (Brim) esterna con gap `0,1 mm` e checklist pre-stampa salvata in `localStorage`.
  - Sezione 4: Tecniche CAD & Design FDM (*Sacrificial Bridging* 0,2 mm in Fusion 360, Viti Metriche ISO M5 su Tinkercad con calcolatore rotazioni live, scorciatoia `F` nello slicer).
  - Sezione 5: Manutenzione meccanica Kobra X (sintomi, lubrificanti PTFE / ISO VG 32 / litio bianco, divieto WD-40 e checklist interattiva persistente).
- Supporto PWA installabile offline (`manifest.json`, `sw.js`, icone `192x192` e `512x512`, screenshot, `.well-known/assetlinks.json`).
- Suite di verifica CLI in `tests/run_all.sh`.
