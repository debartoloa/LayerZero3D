# LayerZero3D

Guida tecnica interattiva e personale per la stampa 3D FDM, ottimizzata per **Anycubic Kobra X** (ugello `0.4 mm` in acciaio temprato, piatto PEI ruvido), **Anycubic Slicer Next**, **Autodesk Fusion 360** e **Tinkercad**.

- **Versione attuale:** `v0.1.0`
- **Stack:** Vanilla HTML5, CSS3, JavaScript ES6+ (Zero Build Step, Offline PWA)
- **Pubblicazione prevista:** `https://debartoloa.github.io/LayerZero3D/`

---

## Funzionalità Principali

- **Dark Maker UI ad alto contrasto:** leggibile anche da smartphone accanto alla stampante, senza colori arcobaleno.
- **Navigazione rapida:** sidebar fissa su desktop con scroll-spy attivo e drawer collassabile su mobile.
- **Ricerca istantanea:** filtra materiali, parametri slicer, tecniche CAD o soluzioni (`PETG`, `bridging`, `tesa`, `M5`, `WD-40`) con scorciatoia `/` o `Ctrl+K`.
- **Copia rapida 1-tap:** pulsanti **Copia** sui parametri chiave di Anycubic Slicer Next.
- **Checklist persistenti:** controlli pre-stampa e manutenzione Kobra X salvati automaticamente in `localStorage`.
- **Calcolatore Rotazioni ISO (Tinkercad):** calcola istantaneamente i giri (`Turns = Lunghezza / Passo`) per viti metriche M5 e altri passi.
- **Installabile come PWA:** funziona anche offline grazie a `manifest.json` e `sw.js`.

---

## Struttura del Progetto

```text
LayerZero3D/
├── index.html               # Struttura semantica e contenuti tecnici (5 sezioni)
├── styles.css               # Tema Dark Maker UI, layout responsive e tabelle
├── app.js                   # Ricerca, copia appunti, scroll-spy, checklist e calcolatore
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
