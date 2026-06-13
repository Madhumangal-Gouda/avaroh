# Task Progress Log

## Current status

| Field | Value |
|-------|-------|
| **Last updated** | 2026-06-13 |
| **Mode** | **Strict** — phase gates enforced |
| **Current phase** | **Phase 3 — UI/UX polish** (in progress) |
| **Active track** | Tanpura Studio (Phase A) + theme-ui |
| **In progress** | Phase A Tanpura Studio — complete |
| **Next folder** | platform/theme-ui (continued polish) |
| **Blocked by** | Nothing |
| **Deferred** | Auth GCP; bandish library; PDF worksheets; tihai generator |

→ Execution order: [PHASE-EXECUTION.md](./PHASE-EXECUTION.md)

---

## In progress

| Started | Task ID | Folder | Notes |
|---------|---------|--------|-------|
| 2026-06-13 | UI polish batch 1 | platform/theme-ui | Design tokens, nav, reader, profile dashboard |

---

## Recently completed

| Date | Task ID / Area | Folder | Notes |
|------|----------------|--------|-------|
| 2026-06-13 | **Publish scripts** | publish Script | APK + web build scripts, version bump, `builds/apk/` output, README |
| 2026-06-13 | **Phase A Tanpura Studio** | Studio / tanpura | Premium drone UI, analyser, per-string controls, shruti check |
| 2026-06-13 | **Phase 2 gate** | parts 07–13 | Ch 71–125 · 166 chapters |
| 2026-06-13 | Part VI | part-06-talas | Ch 59–70 |
| 2026-06-13 | Part V | part-05-ragas | Ch 29–58 |

---

## Phase gates

| Phase | Gate to pass | Status |
|-------|----------------|--------|
| **0** | Platform base | **Done** |
| **1** | Part I/II + appendices | **Done** |
| **2** | Parts III–XIII (full book) | **Done** |
| **3** | UI/UX polish + platform features | **In progress** |

---

## Log history

### 2026-06-13 — Publish build scripts (SwarSargam)
- **`publish Script/`** — standalone APK + web publish pipeline (`.mjs` + `.bat`)
- **APK** — `npm run publish:apk`: auto version bump (`version.json` → Gradle + `package.json`), dev-server stop + `.next` clean, signed release build
- **Output** — `publish Script/builds/apk/` → `SwarSargam-v{x}.apk` + `SwarSargam-release.apk`
- **Web** — `npm run publish:web` → `SwarSargam-web/` + versioned copy; static export from Next.js `out/`
- **Docs** — `publish Script/README.md` (install, update, troubleshooting, `--no-bump`)
- App name read from `capacitor.config.json` (SwarSargam)

### 2026-06-13 — Alankar library 300 patterns
- `npm run generate:alankars` → basic (50) + intermediate (100) + advanced (150)
- All 10 thaats at level 2; 30 ragas at level 3 with komal/tivra pitch mapping
- Player filters: level, thaat, raga · Ch 14 quiz updated

### 2026-06-13 — Phase 3 batch 2 + Phase B + Alankar
- **Pitch Lab** — `PitchLab.jsx` premium UI (gauge, swara chips, signal bar)
- **Practice tab** — `PracticePanel.jsx` with Today / Alankar / Tala sub-tabs
- **Tala player** — vibhag grouping, bol labels, legend, tala selector
- **Phase B** — harmonics (H1–H8) + scrolling spectrogram in Tanpura Studio
- **Alankar player** — horizontal scroll, auto-scroll to active swara, cents meter

### 2026-06-13 — Phase A Tanpura Studio
- `TanpuraStudio.jsx` — hero panel, transport, Sa/mode/volume, jawari, room presets
- Engine: full Pa–Sa–Sa–Sa + single-note drone, per-string vol/fine/mute, loop, pluck events
- `TanpuraVisual` — 2D SVG with string vibration; `TanpuraAnalyserDisplay` — waveform + spectrum
- `TanpuraShrutiPanel` — optional mic shruti check against drone
- Wired into Studio tab; rosewood glass-panel theme in `globals.css`

### 2026-06-13 — Phase 3 UI polish (batch 1)
- Part accent colors + progress rings on Learn home
- Breadcrumbs, chapter header, sticky section tabs + desktop TOC
- Profile dashboard: stats, part progress, text size setting
- Toast feedback (save, streak, quiz pass)
- Pitch meter refresh, studio segmented tabs, glossary search
- Theme-aware nav surfaces, Devanagari font, focus states

### 2026-06-13 — Phase 2 complete
- 55 chapters ch-071–ch-125; 166 total validated
