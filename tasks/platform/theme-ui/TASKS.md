# Theme & UI Changes

**Goal:** Consistent design system, light/dark themes, and UI polish as the app scales to 125 chapters.

**Current baseline:** Single dark theme in `src/app/globals.css` (CSS variables: gold/saffron on warm black). Some inline styles in components (`SangeetGuruApp.jsx`, `Onboarding.jsx`).

---

## Theme system

- [x] **UI-THEME-001** [P1] Define design tokens — extend `:root` with semantic tokens (`--primary`, `--accent`, `--card-bg`, `--level-*`)
- [x] **UI-THEME-002** [P1] Add light theme palette (`[data-theme="light"]` or `.theme-light`)
- [x] **UI-THEME-003** [P1] Theme toggle in Profile / Settings (persist in `sg_settings`)
- [x] **UI-THEME-004** [P1] Respect system preference (`prefers-color-scheme`) on first launch
- [ ] **UI-THEME-005** [P2] Optional **OLED / AMOLED** dark variant (true black backgrounds)
- [ ] **UI-THEME-006** [P2] Part/level accent colors for 13 parts (extend current 5 level colors)
- [ ] **UI-THEME-007** [P2] High-contrast accessibility theme

## Typography & layout

- [ ] **UI-TYPE-001** [P1] Audit font sizes for long chapter reading (line-length, paragraph spacing)
- [ ] **UI-TYPE-002** [P1] Devanagari-friendly font stack for Hindi terms (Noto Sans Devanagari or similar)
- [ ] **UI-TYPE-003** [P2] User-adjustable text size (small / medium / large)
- [ ] **UI-LAYOUT-001** [P1] Tablet / desktop layout — wider chapter reader, side nav on large screens
- [ ] **UI-LAYOUT-002** [P1] Safe-area padding audit for Android notch / gesture bar
- [ ] **UI-LAYOUT-003** [P2] Landscape mode improvements for Studio (Pitch Lab, Tanpura)

## Component UI polish

- [ ] **UI-COMP-001** [P1] Refactor inline styles → CSS classes / shared components
- [ ] **UI-COMP-002** [P1] Consistent card component (lesson, raga, tala, master cards)
- [ ] **UI-COMP-003** [P1] Consistent button variants (primary, secondary, ghost)
- [ ] **UI-COMP-004** [P1] Loading / empty states for Library and search
- [ ] **UI-COMP-005** [P2] Skeleton loaders for chapter content
- [ ] **UI-COMP-006** [P2] Toast / snackbar for streak, quiz pass, save confirmations

## Navigation & screens

- [ ] **UI-NAV-001** [P1] Bottom nav icons + active state refresh (5 tabs)
- [ ] **UI-NAV-002** [P1] Part/chapter list UI for 13-part curriculum (progress rings, lock states)
- [ ] **UI-NAV-003** [P1] Chapter reader — section tabs, sticky table of contents
- [ ] **UI-NAV-004** [P2] Guide tab redesign — glossary search bar, filter chips
- [ ] **UI-NAV-005** [P2] Studio tab — clearer sub-tab styling (Tanpura | Pitch | Record)

## Illustrations & media UI

- [ ] **UI-ILLUST-001** [P1] Shared SVG illustration wrapper (timeline, shruti chart, tala diagram)
- [ ] **UI-ILLUST-002** [P1] Notation block styling (monospace / traditional swaralipi look)
- [ ] **UI-ILLUST-003** [P2] Comparison table component (Hindustani vs Carnatic, gharanas)
- [ ] **UI-ILLUST-004** [P2] Image/diagram zoom on tap (mobile)

## Pitch Lab & practice UI

- [ ] **UI-STUDIO-001** [P1] Pitch meter visual refresh (swara name, cents bar, target zone)
- [ ] **UI-STUDIO-002** [P1] Tanpura controls — clearer Sa/volume sliders
- [ ] **UI-STUDIO-003** [P1] Teentaal / tala player — beat grid UI aligned with theme tokens
- [ ] **UI-STUDIO-004** [P2] Alankar player scroll + highlight current note
- [ ] **UI-STUDIO-005** [P2] Recording list — waveform or duration bar polish

## Onboarding & profile

- [ ] **UI-PROF-001** [P1] Settings screen — theme, text size, Sa pitch, daily minutes
- [ ] **UI-PROF-002** [P1] Progress dashboard visual — XP bar, part completion, streak calendar
- [ ] **UI-PROF-003** [P2] Onboarding visual refresh to match updated design system

## Accessibility

- [ ] **UI-A11Y-001** [P1] Color contrast check (WCAG AA) for light + dark themes
- [ ] **UI-A11Y-002** [P2] Focus states and keyboard navigation
- [ ] **UI-A11Y-003** [P2] Screen reader labels for Pitch Lab and tala clap UI
- [ ] **UI-A11Y-004** [P2] Reduce motion option (`prefers-reduced-motion`)

## Brand & splash

- [ ] **UI-BRAND-001** [P2] App icon refresh (Android `ic_launcher`)
- [ ] **UI-BRAND-002** [P2] Splash screen / launch experience (Capacitor)
- [ ] **UI-BRAND-003** [P3] Optional seasonal / festival theme accent (Diwali saffron highlight)

---

## Already in place

- [x] Dark warm theme with CSS variables (`globals.css`)
- [x] Cormorant Garamond + DM Sans fonts
- [x] Responsive max-width layout + bottom nav
- [x] Sticky topbar with backdrop blur

---

## Suggested order

1. **UI-THEME-001 → 004** — Light/dark toggle + persistence  
2. **UI-COMP-001 → 003** — Design system components before 125 chapters  
3. **UI-NAV-002 → 003** — Part/chapter reader UI (with architecture Phase 0)  
4. **UI-TYPE-001, UI-LAYOUT-001** — Reading experience for long content  
5. Remaining polish (P2/P3)

**See also:** [platform-features TASKS](../../infrastructure/platform-features/TASKS.md), [architecture TASKS](../../infrastructure/architecture/TASKS.md)
