# LayerZero3D

Guida tecnica interattiva e personale per la stampa 3D FDM, ottimizzata per **Anycubic Kobra X** (ugello `0.4 mm` in acciaio temprato, piatto PEI ruvido), **Anycubic Slicer Next**, **Autodesk Fusion 360** e **Tinkercad**.

- **Versione attuale:** `v0.7.0`
- **Stack:** Vanilla HTML5, CSS3, JavaScript ES6+ (Zero Build Step, Offline PWA)
- **Pubblicazione live:** `https://debartoloa.github.io/LayerZero3D/`

---

## Sezioni della Guida

1. **Profili Filamenti & Velocità:** `eSUN PETG+`, `eSUN PETG Basic (High-Speed)`, `SUNLU PLA+ v.2`, `Creality PETG Refill`.
2. **Preset "TOP" Supporti ad Albero per PETG:** parametri esatti per distacco pulito + schema comparativo zoomabile (`assets/img/supporti.jpg`).
3. **Adesione al Piatto PEI & Tesa (Brim):** configurazione tesa facile (`0,1 mm`), pulizia PEI, checklist pre-stampa e schema comparativo zoomabile (`assets/img/tesa.jpg`).
4. **Risoluzione Problemi — Warping (Imbarcamento):** illustrazione tecnica espandibile (`assets/img/warping.jpg`), le 3 cause principali, rimedi collaudati (Bottom Shell Layers 3–4, riempimento Giroide 15–25% che distribuisce le tensioni termiche senza tirare gli angoli, Brim/Mouse Ears, piatto a temperatura costante) e checklist anti-warping.
5. **Risoluzione Problemi — Primo Strato con Ondulazioni (Rippling / Creste):** illustrazione tecnica zoomabile (`assets/img/rippling.jpeg`), cause principali (Z-Offset basso, sovraestrusione > 100%, piatto PEI non sgrassato, mesh non aggiornata a caldo), soluzioni rapide con copia-valore (`+0.02 mm`, `+0.05 mm`, `95%`, `100%`, mesh a caldo `60–65 °C` / `140 °C`) e checklist step-by-step salvata in `localStorage`.
6. **Guida ai Formati di Esportazione (CAD → Slicer):** confronto pratico tra `3MF`, `STEP` (deflessione lineare `0,003 mm`, angolare `0,50`, opzione *Dividi composti*) e `STL`.
7. **Tecniche CAD & Design per FDM:** *Sacrificial Bridging* `0,2 mm` in Fusion 360, Viti Metriche ISO M5 su Tinkercad con calcolatore rotazioni live, scorciatoia `F` nello slicer e **sotto-sezione Tolleranze Incastri Meccanici (Fusion 360 / PETG & PLA)** con regola dell'Offset (`Q`), tabelle tolleranze calibrate distinte per **PETG** (`-0,05` / `-0,08` / `-0,10` / `-0,15 mm`) e **PLA / PLA+** (`-0,02` / `-0,03 mm` fermo, `0,00` / `+0,02 mm` interferenza leggera con smusso, `-0,06` / `-0,08 mm` scorrimento preciso), micro-nervature di frizione (`0,10–0,20 mm`) / *snap-fit* e illustrazione zoomabile (`assets/img/tolleranze.jpg`).
8. **Manutenzione Meccanica Kobra X:** sintomi, intervalli, lubrificanti PTFE / litio bianco, divieto WD-40 e checklist interattiva.
9. **Gestione Profili — Import / Export JSON:** creazione, modifica, copia JSON, esportazione e importazione validata (salvata in `localStorage`) di **1) Bundle Master** (backup completo con modalità *Merge* o *Sostituisci*), **2) Profili specifici di Processo** e **3) Profili di Filamenti**.

---

## Funzionalità Principali

- **Dark Maker UI ad alto contrasto:** CSS Variables con accenti `#00d2ff` (cyan) e `#ff6b00` (orange), leggibile anche da smartphone accanto alla stampante.
- **Illustrazioni tecniche zoomabili:** Lightbox/Modal integrato per ispezionare gli schemi su Warping, Rippling (primo strato), Supporti PETG, Tesa e Tolleranze.
- **Navigazione rapida:** sidebar fissa su desktop con scroll-spy attivo e drawer collassabile su mobile.
- **Ricerca istantanea:** filtra materiali, parametri slicer, formati o soluzioni (`rippling`, `ondulazioni`, `creste`, `primo strato`, `onde`, `z-offset basso`, `rugosità`, `prima passata`, `warping`, `imbarcamento`, `3mf`, `step`, `deflection`, `mouse ears`, `PETG`, `tesa`, `M5`) con scorciatoia `/` o `Ctrl+K`.
- **Copia rapida 1-tap:** pulsanti **Copia** sui parametri chiave di Anycubic Slicer Next.
- **Checklist persistenti:** controlli pre-stampa, anti-warping e manutenzione Kobra X salvati automaticamente in `localStorage`.
- **Installabile come PWA:** funziona anche offline grazie a `manifest.json` e `sw.js`.

---

## Struttura del Progetto

```text
LayerZero3D/
├── index.html               # Struttura semantica e contenuti tecnici (9 sezioni)
├── styles.css               # Tema Dark Maker UI (#00d2ff / #ff6b00), lightbox e responsive
├── app.js                   # Ricerca, copia appunti, scroll-spy, checklist, calcolatore, lightbox e installazione PWA
├── profiles.js              # Import / Export JSON di Bundle Master, Profili Processo e Filamenti
├── assets/
│   ├── bundles/
│   │   └── Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer  # Bundle base Anycubic Slicer Next
│   └── img/
│       ├── warping.jpg      # Illustrazione tecnica Warping (cause e rimedi)
│       ├── rippling.jpeg    # Illustrazione tecnica Rippling / ondulazioni primo strato
│       ├── supporti.jpg     # Confronto visivo supporti PETG saldati vs distacco facile
│       ├── tesa.jpg         # Confronto visivo tesa incollata vs spazio 0,1 mm
│       └── tolleranze.jpg   # Confronto visivo tolleranze incastri PETG e micro-nervature
├── manifest.json            # Configurazione PWA (installabile su iOS/Android)
├── sw.js                    # Service Worker (Network-First con fallback offline)
├── icon-192.png             # Icona PWA 192x192
├── icon-512.png             # Icona PWA 512x512
├── screenshot-mobile.png    # Anteprima mobile per manifest PWA
├── screenshot-desktop.png   # Anteprima desktop per manifest PWA
├── .well-known/
│   └── assetlinks.json      # Predisposizione Android TWA / Digital Asset Links
├── tests/
│   ├── README.md            # Documentazione test CLI
│   └── run_all.sh           # Verifica integrità file, JSON e sintassi JS
├── CHANGELOG.md             # Storico versioni
├── README.md                # Documentazione e guida GitHub Pages
└── .gitignore
```

---

## Come Pubblicare su GitHub Pages (`debartoloa/LayerZero3D`)

1. Crea il repository **`LayerZero3D`** (pubblico) sotto l'account GitHub `debartoloa`.
2. Inizializza Git e carica i file nella cartella del progetto:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: initial release v0.1.0 LayerZero3D"
   git remote add origin https://github.com/debartoloa/LayerZero3D.git
   git push -u origin main
   ```
3. Apri il repository su GitHub e vai in **Settings → Pages**.
4. In **Build and deployment → Source**, seleziona **Deploy from a branch**.
5. Imposta **Branch:** `main` e **Folder:** `/ (root)`, quindi clicca **Save**.
6. Dopo ~1 minuto la web app sarà online all'indirizzo:
   `https://debartoloa.github.io/LayerZero3D/`

### Anteprima Locale Rapida

Non serve alcun build step o `npm install`: apri `index.html` con **Live Server** oppure avvia un mini server locale:

```bash
python -m http.server 8080
```

Poi apri `http://localhost:8080` nel browser.
