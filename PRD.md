# Sangeet Guru — Product Requirements Document (v1.0)

**Product:** Sangeet Guru — Hindustani Vocal Learning App  
**Type:** Personal / local-only learning app (not for Play Store)  
**Date:** June 2026  
**Status:** First PRD — based on `sangeet-guru-app.jsx` prototype

---

## 1. Problem Statement

**Who:** A busy learner who wants to study Indian classical **singing** (Hindustani vocal / Khayal gayaki) but cannot attend regular physical classes.

**Pain points:**
- No time for fixed class schedules or travel to a guru
- Need structured guidance, not random YouTube videos
- Need feedback on pitch and practice habits
- Want progress tracking without accounts, cloud, or subscriptions

**Goal:** A self-contained app that acts like a **digital riyaz companion** — teach theory, guide daily practice, check pitch, and track growth — all on your own device.

---

## 2. Product Vision

> *"Your personal gurukul on your phone or laptop — learn Hindustani vocal from Shravan (listening) to Khayal performance, at your own pace, offline-first, with no database server."*

**One-line summary:** Local-first Hindustani vocal tutor with structured lessons, pitch trainer, riyaz planner, and progress — no Play Store, no backend DB.

---

## 3. Constraints (Non-Negotiable)

| Constraint | Decision |
|------------|----------|
| Distribution | Personal/local install only (APK sideload, PWA, or desktop) — **not** Play Store |
| Data storage | **No server database** — use device storage only (`localStorage`, `IndexedDB`, local files) |
| Internet | Optional — core lessons and riyaz work **offline** |
| Tradition focus | **Hindustani Vocal** (Khayal path) — not Carnatic, not instrumental-first |
| Privacy | No analytics upload. **Default:** no account. **Optional:** Sign in with Google for identity + Drive backup ($0) |
| Cloud sync | **Opt-in only** after Google Sign-In — user chooses Local or Google Drive (`appDataFolder`) |

---

## 4. Target User

**Primary:** You — a beginner-to-intermediate vocalist practicing alone at home.

**Assumptions:**
- Has a smartphone or laptop with microphone
- Can practice 30–60 minutes daily (or flexible schedule)
- Comfortable reading English with Hindi/Sanskrit terms
- Wants seriousness of gurukul structure without physical attendance

---

## 5. What Already Exists (Prototype)

The file `sangeet-guru-app.jsx` proves the core idea:

| Feature | Status in prototype |
|---------|---------------------|
| 5 learning levels (Shravan → Khayal) | ✅ Built |
| 25 lessons with rich content + quizzes | ✅ Built |
| Level unlock (60% to advance) | ✅ Built |
| XP & lesson progress | ✅ Built (`localStorage`) |
| Pitch Lab (mic + real-time swara detection) | ✅ Built |
| Ask Guru (AI Q&A) | ⚠️ Needs API key / optional offline mode |
| Tanpura drone | ❌ Not yet |
| Riyaz daily planner | ❌ Not yet |
| Audio lesson demos / listening library | ❌ Not yet |
| Voice recording & self-review | ❌ Not yet |

---

## 6. Learning Path (Beginner → Professional)

### Level 1 — Shravan (Listening & Foundations)
*Train ears before voice.*
- What is Indian classical music, Guru-Shishya parampara, gharanas
- Practice space, tanpura, riyaz discipline
- Shruti (microtones), Rasa (emotion)
- **Outcome:** Understand the world; start daily listening habit

### Level 2 — Sargam (The Seven Notes)
*Build vocal foundation.*
- 7 shuddha + 5 vikrit swaras (12 notes)
- Alankars, meend, saptak practice
- Notation (Swaralipi), breath control, voice care
- **Outcome:** Sing clean sargam in madhya saptak with tanpura

### Level 3 — Raga Parichay (Introduction to Ragas)
*Learn raga grammar and first ragas.*
- Raga anatomy (aroha, avaroha, pakad, vadi, samvadi)
- Ragas: Yaman, Bhairav, Bhairavi, Bhimpalasi, Desh (+ more over time)
- **Outcome:** Sing basic alap phrases in 3–5 ragas

### Level 4 — Taal & Laya (Rhythm & Time)
*Internalize rhythm.*
- Tala system, Teentaal, Ektaal, Keherwa, Rupak
- Layakari, tihai, hand-clap practice
- **Outcome:** Keep Teentaal while singing; land on Sam

### Level 5 — Khayal Gayaki (The Art of Singing)
*Perform like a vocalist.*
- Khayal structure (alap, vilambit, drut, bandish)
- Taan types and practice method
- Thaat system, raga repertoire, concert structure
- **Outcome:** Perform a short Khayal in one raga with tabla feel (or metronome)

### Level 6+ — Advanced / Professional (Future)
- More ragas (15–20 deep repertoire)
- Thumri, dadra, tarana
- Improvisation drills, performance prep
- Self-assessment rubrics (not guru certificate)

---

## 7. Core Features (MVP → Full)

### P0 — Must Have (MVP)
1. **Structured lessons** — Levels 1–5, text + quiz (extend to 50+ lessons)
2. **Progress tracking** — Completed lessons, quiz scores, XP (`localStorage`)
3. **Pitch Lab** — Real-time swara detection, cents feedback, target note practice
4. **Tanpura drone** — Built-in Sa–Pa drone (set your Sa pitch)
5. **Daily Riyaz card** — Suggested 60-min routine based on level
6. **Offline-first** — All lesson content bundled in app; no network required for core flow
7. **Local install** — PWA or wrapped APK for personal use

### P1 — Important (v1.1)
8. **Metronome / tabla bol player** — Teentaal & Ektaal at vilambit/madhya/drut
9. **Alankar player** — Visual + audio guide for patterns
10. **Practice recordings** — Record riyaz clips, save locally (`IndexedDB`), replay & compare
11. **Listening library** — Curated list of masters per raga (links or bundled short clips if licensed)
12. **Streak & riyaz log** — Days practiced, minutes per session (local only)
13. **Export/Import backup** — JSON file of all progress (manual backup)

### P2 — Nice to Have (v2)
14. **Ask Guru offline** — Pre-written FAQ + optional local LLM; cloud AI only if user opts in
15. **Raga reference cards** — Quick lookup: aroha, pakad, time, rasa
16. **Bandish library** — Sthayi/antara notation + practice tracks
17. **Dark/light theme**, Hindi UI option
18. **Desktop app** — Electron/Tauri wrapper for laptop riyaz

### Out of Scope (v1)
- Play Store publishing, in-app purchases, ads
- User accounts, social features, leaderboards
- Live guru video calls
- Carnatic track, sitar/tabla as primary instrument courses
- Server-side database or cloud sync

---

## 8. User Stories

| As a learner… | I want… | So that… |
|---------------|---------|----------|
| Beginner | A clear starting lesson | I know what Indian classical music is before singing |
| Busy professional | A 30–60 min daily riyaz plan | I practice efficiently without a fixed class time |
| Vocalist | Pitch feedback while singing Sa–Ni | I fix shruti shuddhi without a guru in the room |
| Self-learner | Quizzes after each lesson | I confirm I understood before moving on |
| Privacy-conscious user | Everything stored on my device | My practice data never leaves my phone |
| Offline user | Lessons without internet | I can practice during travel or poor connectivity |
| Advancing student | Levels that unlock gradually | I don't skip foundations and hurt my voice |

---

## 9. Data & Storage Design (No Database)

```
Device Storage Only
├── localStorage
│   ├── sg_progress      → { lessonId: { completed, score, date } }
│   ├── sg_settings      → { saPitch, theme, dailyGoalMin }
│   ├── sg_streak        → { lastDate, count }
│   └── sg_riyaz_log     → [{ date, minutes, activities }]
├── IndexedDB (optional, for larger data)
│   ├── recordings       → audio blobs per session
│   └── listening_notes  → user notes per raga
└── File system (export)
    └── sangeet-guru-backup.json  → manual export/import
```

**No:** PostgreSQL, Firebase, Supabase, user login tables.

---

## 10. Technical Approach (Recommended)

| Layer | Choice |
|-------|--------|
| UI | React (existing prototype) |
| Styling | CSS modules or Tailwind (prototype uses inline styles) |
| Audio | Web Audio API — tanpura synth, pitch detection (already in prototype) |
| Storage | `localStorage` + `IndexedDB` |
| Packaging | **Vite + PWA** (install to home screen) or **Capacitor** (local APK) |
| AI Guru | Optional — user-provided API key in settings, or disable entirely |

**Platforms:** Android (primary for riyaz), Windows browser/PWA (secondary).

---

## 11. Success Metrics (Personal)

Since this is for you, not a commercial launch:

| Metric | Target (6 months) |
|--------|-------------------|
| Daily riyaz streak | 5+ days/week |
| Lessons completed | All Level 1–3 |
| Pitch accuracy | ±15 cents on Sa, Pa, Ga consistently |
| Ragas practiced | 3 ragas with basic alap |
| Recording habit | 2+ self-reviews per week |

---

## 12. Phased Roadmap

### Phase 1 — Foundation (4–6 weeks)
- [ ] Convert prototype to proper React project (Vite)
- [ ] PWA install + offline lesson bundle
- [ ] Tanpura drone in Pitch Lab
- [ ] Expand lessons to 40+ (fill Level 3–5 gaps)
- [ ] Remove hard dependency on cloud AI (make optional)

### Phase 2 — Practice Tools (4–6 weeks)
- [ ] Daily Riyaz planner + streak
- [ ] Teentaal metronome / clap guide
- [ ] Alankar practice mode with pitch check
- [ ] Local recording + playback

### Phase 3 — Depth (6–8 weeks)
- [ ] Raga cards + bandish notation
- [ ] Listening curriculum per level
- [ ] Advanced level content
- [ ] Backup export/import

### Phase 4 — Polish
- [ ] Hindi labels, accessibility
- [ ] Capacitor APK for personal phone
- [ ] Performance tuning for low-end devices

---

## 13. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Pitch detection inaccurate on cheap mics | Allow Sa calibration; show Hz not just note name |
| No real guru feedback on meend/rasa | Record yourself; compare to reference clips; AI optional |
| Voice strain without physical correction | Strong voice-care lessons; warn on over-practice |
| Content accuracy | Cross-check with Bhatkhande / trusted sources |
| AI API cost / privacy | Offline-first; AI is opt-in only |

---

## 14. Open Questions

1. **Sa pitch:** Fixed C, or user sets once and saves locally? → *Recommend: user sets in settings*
2. **Tabla:** Real sampled loops vs synthesized bols? → *Start with metronome + bol text*
3. **Audio lessons:** Text-only vs embedded guru demos? → *Text first; add audio in Phase 2*
4. **Language:** English-only or Hindi UI? → *English + Devanagari terms in v1*

---

## 15. Appendix — Feature Map from Prototype

```
Home
├── Journey progress bar (XP, lessons done)
├── Level 1 Shravan      → 5 lessons
├── Level 2 Sargam       → 7 lessons
├── Level 3 Raga         → 6 lessons
├── Level 4 Taal         → 4 lessons
└── Level 5 Khayal       → 3 lessons

Lesson Flow
├── Read content
├── Ask Guru (optional)
└── Quiz (60% pass → complete)

Pitch Lab
├── Mic pitch detection
├── Swara + cents meter
├── Target note selector
└── Guru Q&A for pitch issues
```

---

**Next step:** Approve this PRD → set up Vite React project from prototype → implement Phase 1 (tanpura + offline PWA + lesson expansion).
