# Strict phase execution

Work **phase by phase**, **task file order**, one **In progress** row in [LOG.md](./LOG.md) at a time.

## Phase 0 — Platform base

| Order | ID | Task | Status |
|-------|-----|------|--------|
| 1–7 | ARCH + UI-THEME | Platform + content pipeline | **done** |
| 8 | AUTH code | Sign-in, Drive sync scaffold | **done** (GCP later) |

## Phase 1 — Foundations

| Order | Area | Status |
|-------|------|--------|
| Part I, II, appendices P0 | **done** |

## Phase 2 — Curriculum

| Order | Area | Chapters | Status |
|-------|------|----------|--------|
| Part III Riyaz | 13–18 | **done** |
| Part IV Thaats | 19–28 | **done** |
| Part V Ragas | 29–58 | **done** |
| Part VI Talas | 59–70 | **done** |
| Part VII Ornamentation | 71–79 | **done** |
| Part VIII Gayaki | 80–87 | **done** |
| Part IX Improvisation | 88–92 | **done** |
| Part X Instruments | 93–100 | **done** |
| Part XI Gharanas | 101–108 | **done** |
| Part XII Masters | 109–118 | **done** |
| Part XIII Assessment | 119–125 | **done** |

**Phase 2 gate:** 125 book chapters + platform widgets per part — **passed** (2026-06-13)

Regenerate: `npm run generate:phase2` (Parts VII–XIII) · `npm run generate:ragas` · `npm run generate:talas`

## Phase 3 — UI/UX polish

| Area | Status |
|------|--------|
| Design tokens + light/dark nav surfaces | **done** (batch 1) |
| Part progress rings + accent colors | **done** (batch 1) |
| Chapter reader (sticky tabs, TOC, typography) | **done** (batch 1) |
| Profile dashboard + text size | **done** (batch 1) |
| Toast / quiz UX / pitch meter | **done** (batch 1) |
| Skeleton loaders, OLED theme, bandish library | deferred |
| Auth GCP setup | deferred |

## Phase 4+ — Deferred

| Area | Status |
|------|--------|
| Bandish library (P2) | deferred |
| PDF worksheets / tihai generator | deferred |
| Alankar batches 2–3 (300 patterns) | **done** |
