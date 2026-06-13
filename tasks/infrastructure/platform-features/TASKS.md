# Platform Features (Cross-Cutting)

Tasks that span multiple parts — UI, audio, storage, navigation, polish.

---

## Navigation & UI

- [ ] **FEAT-NAV-001** [P0] 13-part level structure in Learn tab
- [ ] **FEAT-NAV-002** [P1] Library section (Ragas | Talas | Masters | Gharanas)
- [ ] **FEAT-NAV-003** [P1] Multi-section chapter reader with progress within chapter
- [ ] **FEAT-NAV-004** [P2] Breadcrumb: Part → Chapter → Section

→ Theme, layout, and visual polish: [theme-ui TASKS](../../platform/theme-ui/TASKS.md)  
→ Google auth & storage: [google-auth-storage TASKS](../../platform/google-auth-storage/TASKS.md)

## Practice tools

- [ ] **FEAT-PRAC-001** [P0] Dynamic daily riyaz planner (profile + level aware)
- [ ] **FEAT-PRAC-002** [P0] Alankar player with pitch check
- [ ] **FEAT-PRAC-003** [P0] Tala player with audio bols
- [ ] **FEAT-PRAC-004** [P1] Ear training module
- [ ] **FEAT-PRAC-005** [P1] Ornament drill component
- [ ] **FEAT-PRAC-006** [P1] Improv Lab in Studio
- [ ] **FEAT-PRAC-007** [P1] Breathing exercise timer

## Studio (existing — extend)

- [ ] **FEAT-STUDIO-001** [x] Tanpura drone (done)
- [ ] **FEAT-STUDIO-002** [x] Pitch Lab (done)
- [ ] **FEAT-STUDIO-003** [x] Recordings IndexedDB (done)
- [ ] **FEAT-STUDIO-004** [P1] Tanpura preset per raga/thaat
- [ ] **FEAT-STUDIO-005** [P1] Target note practice linked from alankar/raga chapters

## Storage & progress

- [ ] **FEAT-STORE-001** [x] Lesson progress localStorage (done)
- [ ] **FEAT-STORE-002** [x] Streak tracking (done)
- [ ] **FEAT-STORE-003** [P1] Riyaz log (`sg_riyaz_log`) — date, minutes, activities
- [ ] **FEAT-STORE-004** [P1] Export/import backup JSON → see [google-auth-storage](../../platform/google-auth-storage/TASKS.md)
- [ ] **FEAT-STORE-005** [P1] Migrate progress on chapter ID changes
- [ ] **FEAT-STORE-006** [P2] Listening notes per raga (IndexedDB)

## Audio

- [ ] **FEAT-AUDIO-001** [P1] Tabla/metronome audio for top 6 talas
- [ ] **FEAT-AUDIO-002** [P2] Bundled reference clips (licensing/size decision)
- [ ] **FEAT-AUDIO-003** [P2] Alankar demo audio (optional)

## Content & search

- [ ] **FEAT-CONTENT-001** [P0] JSON content system + loader
- [ ] **FEAT-CONTENT-002** [P1] Illustration system (SVG components)
- [ ] **FEAT-CONTENT-003** [P1] Notation renderer
- [ ] **FEAT-CONTENT-004** [P1] Full-text search (chapters + glossary)

## Ask Guru & help

- [ ] **FEAT-GURU-001** [x] Offline FAQ keyword matching (done)
- [ ] **FEAT-GURU-002** [P1] Expand guruFaq.js for new curriculum topics
- [ ] **FEAT-GURU-003** [P2] Optional cloud AI (opt-in API key)

## Onboarding & profile

- [ ] **FEAT-PROF-001** [x] Onboarding flow (done)
- [ ] **FEAT-PROF-002** [P1] Wire dailyMinutes to riyaz plan length
- [ ] **FEAT-PROF-003** [P1] Progress dashboard (parts, exams, streak, XP)
- [ ] **FEAT-PROF-004** [P2] Hindi UI labels (PRD open question)

## Build & distribution

- [ ] **FEAT-BUILD-001** [x] Next.js static export + Capacitor APK (done)
- [ ] **FEAT-BUILD-002** [P1] Content validation in CI/build script
- [ ] **FEAT-BUILD-003** [P2] PWA service worker for offline fonts/assets
- [ ] **FEAT-BUILD-004** [P2] APK size monitoring (125 chapters + media)

## Quality & accessibility

- [ ] **FEAT-QA-001** [P1] Musical accuracy review pass per part
- [ ] **FEAT-QA-002** [P2] Accessibility (screen reader, contrast)
- [ ] **FEAT-QA-003** [P2] Low-end device performance tuning

---

## Already completed (baseline)

- [x] 35 lessons across 5 levels with quizzes
- [x] Level unlock at 60%
- [x] XP and progress tracking
- [x] Pitch Lab with swara detection
- [x] Tanpura synthesis
- [x] Voice recordings (IndexedDB)
- [x] Static riyaz plan + Teentaal visual metronome
- [x] Music Guide (concepts + sample references)
- [x] Offline Ask Guru FAQ
- [x] Capacitor Android APK build

---

**See also:** [architecture TASKS](../architecture/TASKS.md), [PRD.md](../../../PRD.md)
