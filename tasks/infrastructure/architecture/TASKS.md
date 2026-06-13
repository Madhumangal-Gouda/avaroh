# Phase 0 — Content Architecture & Migration

**Goal:** Scale from 35 embedded lessons to 125-chapter curriculum with offline bundle.

---

## Content system

- [x] **ARCH-001** [P0] Create `src/content/` folder structure (`parts/`, `chapters/`, `exercises/`, `reference/`, `assessments/`)
- [x] **ARCH-002** [P0] Define chapter JSON schema (id, partId, type, sections, quiz, ragaMeta, listening, tags)
- [x] **ARCH-003** [P0] Write schema validator script (`scripts/validate-content.mjs`)
- [x] **ARCH-004** [P0] Build content loader (`src/lib/content/index.js`) — import/bundle at build time
- [x] **ARCH-005** [P1] Add Markdown → JSON conversion script for manuscript import
- [x] **ARCH-006** [P1] Document content authoring guide in `tasks/CONTENT-AUTHORING.md`

## Level / part structure

- [x] **ARCH-010** [P0] Replace 5 levels with 13 parts matching book (update `LEVELS` → `PARTS`)
- [x] **ARCH-011** [P0] Update unlock logic (60% per part) in `SangeetGuruApp.jsx`
- [x] **ARCH-012** [P0] Map existing lesson IDs to new chapter IDs (migration table)
- [x] **ARCH-013** [P1] Migrate user progress keys (`sg_progress`) for old → new lesson IDs

## UI — chapter reader

- [x] **ARCH-020** [P0] Multi-section chapter reader (tabs or scroll sections for long ragas)
- [x] **ARCH-021** [P1] Illustration component (SVG: timeline, charts, diagrams)
- [x] **ARCH-022** [P1] Notation renderer for Bhatkhande/Paluskar symbols
- [ ] **ARCH-023** [P2] Full-text search across all chapter content

## Navigation

- [x] **ARCH-030** [P0] Part list → chapter list → chapter detail flow
- [x] **ARCH-031** [P1] Add Library section (Ragas | Talas | Masters) under Guide or new tab
- [ ] **ARCH-032** [P2] Breadcrumb navigation (Part → Chapter → Section)

## Migration of existing content

- [x] **ARCH-040** [P0] Export 35 lessons from `lessons.js` to JSON chapter files
- [x] **ARCH-041** [P0] Deprecate monolithic `lessons.js` (keep re-export shim during transition)
- [x] **ARCH-042** [P1] Expand `musicGuide.js` into `src/content/reference/`

---

**Depends on:** None  
**Blocks:** All part task files
