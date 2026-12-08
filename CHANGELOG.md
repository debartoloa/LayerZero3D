# Changelog

Tutte le modifiche rilevanti a **LayerZero3D** sono documentate in questo file secondo il formato [Keep a Changelog](https://keepachangelog.com/it/1.1.0/) e [Semantic Versioning](https://semver.org/).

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
