<div align="center">

# LayerZero3D

**Interactive FDM 3D Printing Field Manual & Profile Manager for Anycubic Kobra X**

[![Version](https://img.shields.io/badge/version-v0.8.4-00d2ff?style=for-the-badge)](https://github.com/debartoloa/LayerZero3D/releases)
[![Live PWA](https://img.shields.io/badge/Live_App-GitHub_Pages-161e29?style=for-the-badge&logo=github)](https://debartoloa.github.io/LayerZero3D/)
[![Stack](https://img.shields.io/badge/Stack-Vanilla_HTML%20%7C%20CSS%20%7C%20JS-ff6b00?style=for-the-badge)](https://debartoloa.github.io/LayerZero3D/)
[![Offline Ready](https://img.shields.io/badge/PWA-Offline_Ready-00d2ff?style=for-the-badge)](https://debartoloa.github.io/LayerZero3D/)

Zero-build, offline-first Progressive Web App engineered for **Anycubic Kobra X** (`0.4 mm` hardened steel nozzle, textured PEI plate), **Anycubic Slicer Next**, **Autodesk Fusion 360**, and **Tinkercad**.

[Launch Web App](https://debartoloa.github.io/LayerZero3D/) · [Download Base Bundle](https://github.com/debartoloa/LayerZero3D/raw/main/assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer) · [Printhead PDF Guide](./docs/Anycubic-Kobra-X-Printhead-Technical-Guide.pdf) · [Anycubic Kobra X Wiki](https://wiki.anycubic.com/en/fdm-3d-printer/anycubic-kobra-x) · [Changelog](./CHANGELOG.md)

</div>

---

## Visual Overview — How to Install & Select Profiles

<p align="center">
  <img src="./assets/img/profili-install.jpg" alt="LayerZero3D Profile Installation Guide for Anycubic Slicer Next" width="100%">
</p>

1. **Download the baseline bundle** [`Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer`](./assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer) directly from this repository or from **Section 09** inside the app.
2. **Import it into Anycubic Slicer Next** (*File → Import → Import Configs / Bundle*).
3. **Select the process preset** `0.20mm TreeStaccoPulito @AC KX 0.4 nozzle` from the **Process** dropdown (`Arachne` wall generator, `Gyroid` infill, `Tree (auto)` supports, `0.24 mm` Top Z distance, `3` rectilinear interface layers, `0.7 mm` XY clearance, `8 mm` outer brim with `0.15–0.20 mm` gap).
4. **Pick your calibrated filament profile** (`eSUN PETG Base`, `eSUN PETG Base LowFan 15-30`, `SUNLU PLA PLA+ v2`, or `Filamentor-ProfLAB PLA Matte`).

---

## Key Features

- **Dark Maker UI** — High-contrast slate interface with cyan (`#00d2ff`) and orange (`#ff6b00`) accents, designed to stay readable on a phone right next to the printer.
- **Instant Search & Quick Filters** — Filter materials, slicer settings, CAD techniques, or troubleshooting guides in real time (`/` or `Ctrl+K`).
- **One-Tap Value Copy** — Copy calibrated temperatures, offsets, flow ratios, and support distances straight to the clipboard.
- **Persistent Checklists** — Pre-print, anti-warping, rippling recovery, and mechanical maintenance checklists saved locally in `localStorage`.
- **Zoomable Technical Illustrations** — Full-screen lightbox viewer for warping, first-layer rippling, tree supports, easy-peel brim, tolerances, and profile setup.
- **Native Profile Import / Export** — Manage **Master Bundles**, **Process Profiles**, and **Filament Profiles** in `localStorage`, supporting both LayerZero3D `.json` and native **Anycubic Slicer Next** ZIP archives (`.anycubic_printer`, `.anycubic_process`, `.anycubic_filament`, `.orca_printer`, `.zip`) via client-side `DecompressionStream('deflate-raw')`.
- **Installable Offline PWA** — Works without internet access on desktop, Android, and iOS Safari (with inline Base64 `180×180` icon, isolated `/LayerZero3D/` scope, and in-app **Install App** button).

---

## Guide Sections

| # | Section | Highlights |
| :-: | :--- | :--- |
| **01** | **Filaments & Speeds** | `eSUN PETG+`, `eSUN PETG Basic (High-Speed)`, `SUNLU PLA+ v.2`, `Creality PETG Refill` |
| **02** | **PETG Tree Supports ("TOP")** | Clean-release settings (`0.24–0.28 mm` Top Z, `3–4` interface layers) + visual diagram |
| **03** | **PEI Adhesion & Easy Brim** | Outer brim only, `5–8 mm` width, `0.15–0.20 mm` gap, PEI wash routine + checklist |
| **04** | **Troubleshooting: Warping** | Thermal shrinkage causes, `3–4` bottom layers, **Gyroid 15–25%**, Mouse Ears + lightbox diagram |
| **05** | **Troubleshooting: First-Layer Rippling** | Micro-step Z-Offset (`+0.02` to `+0.05 mm`), `95–100%` flow, hot bed mesh + checklist |
| **06** | **CAD Export Formats** | `3MF` vs `STEP` (`0.003 mm` linear / `0.50` angular deflection) vs `STL` |
| **07** | **CAD & FDM Design** | `0.2 mm` sacrificial bridging (Fusion 360), ISO M5 turns calculator (Tinkercad), `F` face align, **PETG & PLA mechanical tolerances** |
| **08** | **Kobra X Maintenance** | Symptoms, PTFE / ISO VG 32 oil (`150–200 h`), lithium/PTFE grease (`3–6 mo`), no WD-40 |
| **09** | **Profile Manager (Import / Export)** | Preloaded official Kobra X bundle, JSON & `.anycubic_printer` import/export, inline editor |
| **10** | **Printhead Disassembly (ACE GEN2)** | Complete 6-step guide to remove the Hotend / Cutter, tools box, strain gauge safety warning + lightbox diagram |

---

## Preloaded Baseline Bundle

The repository ships with [`assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer`](./assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer) preloaded automatically on first launch:

- **Process Profile (1):** `0.20mm TreeStaccoPulito @AC KX 0.4 nozzle`
- **Filament Profiles (4 — calibrated for UniTak3D Cold Build Plate):**
  - `Filamentor-ProfLAB PLA Matte @Anycubic Kobra X 0.4 nozzle` (`215/210 °C`, Cold Plate Matte `45/40 °C`, Flow `0.96`, `13 mm³/s`)
  - `SUNLU PLA PLA+ v2 @Anycubic Kobra X 0.4 nozzle` (`215/210 °C`, Cold Plate Matte `45/40 °C`, Flow `0.98`, `18 mm³/s`)
  - `eSUN PETG Base @Anycubic Kobra X 0.4 nozzle` (`250/245 °C`, Cold Plate Glossy `65/60 °C`, Flow `0.96`, `14 mm³/s`)
  - `eSUN PETG Base LowFan 15-30 @Anycubic Kobra X 0.4 nozzle` (`250/245 °C`, Cold Plate Glossy `65/60 °C`, Flow `0.96`, `16 mm³/s`)

---

## Repository Structure

```text
LayerZero3D/
├── index.html                  # Semantic HTML5 layout (9 interactive sections)
├── styles.css                  # Dark Maker UI (#00d2ff / #ff6b00), responsive grid, lightbox
├── app.js                      # Search, scroll-spy, clipboard, checklists, calculator, PWA install
├── profiles.js                 # Profile editor & JSON / ZIP (.anycubic_printer) import/export
├── manifest.json               # Web App Manifest (isolated /LayerZero3D/ scope)
├── sw.js                       # Service Worker (Network-First + offline precache)
├── icon-192.png / icon-512.png # Opaque PNG app icons (any + maskable)
├── screenshot-*.png            # Mobile & desktop manifest screenshots
├── assets/
│   ├── 3d/
│   │   └── ACE-GEN2-KobraX-Printhead-Jig-v1.03-KIT-Standing-Dock.3mf  # Service jig by Brian Cabalic
│   ├── bundles/
│   │   └── Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer
│   └── img/
│       ├── kobra-x-hero.png    # Transparent Kobra X render (380x520) for hero banner
│       ├── cold-plate.jpg      # UniTak3D Cold Build Plate official temperature chart
│       ├── profili-install.jpg # Profile selection & install guide
│       ├── warping.jpg         # Warping causes & fixes diagram
│       ├── rippling.jpeg       # First-layer rippling diagram
│       ├── supporti.jpg        # PETG tree supports comparison
│       ├── tesa.jpg            # Easy-peel brim (0.15–0.20 mm gap) comparison
│       ├── tolleranze.jpg      # Mechanical fit tolerances comparison
│       └── testina.jpg         # Kobra X ACE GEN2 printhead disassembly (steps 1–6)
├── .well-known/assetlinks.json # Android TWA readiness
├── docs/
│   └── Anycubic-Kobra-X-Printhead-Technical-Guide.pdf  # Full printhead technical PDF manual
├── tests/
│   ├── README.md
│   └── run_all.sh              # Integrity, JSON, JS syntax & PWA compliance checks
├── CHANGELOG.md
└── README.md
```

---

## Local Preview & Verification

No build step or `node_modules` required. Serve the root folder with any static HTTP server:

```bash
python -m http.server 8080
```

Run the CLI verification suite:

```bash
bash tests/run_all.sh
```

---

## Deployment (GitHub Pages)

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select **Branch:** `main` and **Folder:** `/ (root)`, then click **Save**.
4. The live PWA is automatically served at:
   **https://debartoloa.github.io/LayerZero3D/**

---

<div align="center">
  <sub>Maintained by <a href="https://github.com/debartoloa">@debartoloa</a> · Current release: <code>v0.8.4</code></sub>
</div>
