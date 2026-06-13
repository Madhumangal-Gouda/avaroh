# Master Backlog — All Tasks

Consolidated checklist for **125 chapters + appendices + platform work**.  
Each area has a folder with **TASKS.md** (checklist) + **PLAN.md** (planning).

**Legend:** `[x]` done · `[ ]` pending · Priority: P0 → P3

→ Index: [README.md](./README.md)  
→ **Resume here:** [LOG.md](./LOG.md) (last completed + next task)

---

## Phase 0 — Architecture (start here)

- [x] ARCH-001 Create `src/content/` folder structure
- [x] ARCH-002 Define chapter JSON schema
- [x] ARCH-003 Content validator script
- [x] ARCH-004 Content loader module
- [x] ARCH-010 Replace 5 levels with 13 parts
- [x] ARCH-011 Update unlock logic
- [x] ARCH-012 Lesson ID → chapter ID migration map
- [x] ARCH-020 Multi-section chapter reader
- [x] ARCH-030 Part → chapter → detail navigation
- [x] ARCH-040 Migrate 35 lessons to JSON

→ [infrastructure/architecture/](./infrastructure/architecture/)

---

## Google Sign-In & Storage ($0)

- [ ] AUTH-SETUP — Firebase Spark + OAuth (Web + Android) + Drive API
- [ ] AUTH-OAUTH — Sign in with Google + skip (local-only path)
- [ ] AUTH-STORE — Post-login: choose Local vs Google Drive
- [ ] AUTH-DRIVE — Backup/restore JSON via Drive appDataFolder
- [ ] AUTH-ABS — storageAdapter (local | drive)
- [ ] AUTH-PRD — Update PRD for optional cloud sync

→ [platform/google-auth-storage/](./platform/google-auth-storage/)

---

## Part I — Introduction (Ch 1–5)

- [x] Ch 1 — Introduction to ICM (+ timeline, history chart)
- [x] Ch 2 — Hindustani vs Carnatic (+ comparison table)
- [x] Ch 3 — Sound (Naad) (+ wave diagrams)
- [x] Ch 4 — Shruti (+ shruti chart)
- [x] Ch 5 — Swar (+ keyboard/harmonium/staff illustrations)

→ [curriculum/part-01-introduction/](./curriculum/part-01-introduction/)

---

## Part II — Foundations (Ch 6–12)

- [x] Ch 6 — Saptak
- [x] Ch 7 — Thaat System (+ 10-thaat chart)
- [x] Ch 8 — Raga
- [x] Ch 9 — Tala
- [x] Ch 10 — Laya
- [x] Ch 11 — Notation (Bhatkhande + Paluskar)
- [x] Ch 12 — Voice Production

→ [curriculum/part-02-foundations/](./curriculum/part-02-foundations/)

---

## Part III — Riyaz (Ch 13–18)

- [ ] Ch 13 — Daily Riyaz (+ dynamic riyaz engine)
- [x] Ch 14 — Alankars 300+ (+ alankar player)
- [ ] Ch 15 — Palte (+ palte library)
- [ ] Ch 16 — Voice Exercises
- [ ] Ch 17 — Ear Training (+ ear test module)
- [ ] Ch 18 — Breathing Techniques

→ [curriculum/part-03-riyaz/](./curriculum/part-03-riyaz/)

---

## Part IV — Thaats (Ch 19–28)

- [ ] Ch 19–28 — Bilawal, Kalyan, Khamaj, Bhairav, Poorvi, Marwa, Kafi, Asavari, Bhairavi, Todi

→ [curriculum/part-04-thaats/](./curriculum/part-04-thaats/)

---

## Part V — Ragas (Ch 29–58)

### Wave 1 — Expand existing 8
- [ ] Ch 29 — Yaman (gold standard template)
- [ ] Ch 30–36 — Bhairav, Bhairavi, Bhimpalasi, Desh, Bhoopali, Kafi, Darbari

### Wave 2–3
- [ ] Ch 37–58 — Kedar, Lalit, Puriya, Marwa, … (+ remaining ragas)

→ [curriculum/part-05-ragas/](./curriculum/part-05-ragas/)

---

## Part VI — Talas (Ch 59–70)

- [ ] Ch 59 — Teentaal (+ TalaPlayer)
- [ ] Ch 60–70 — Ektaal, Jhaptal, Rupak, Dadra, Keherwa, Dhamar, …

→ [curriculum/part-06-talas/](./curriculum/part-06-talas/)

---

## Part VII — Ornamentation (Ch 71–79)

- [ ] Ch 71–79 — Meend, Gamak, Murki, Kan Swar, Sparsh, Krintan, Andolan, Khatka, Zamzama

→ [curriculum/part-07-ornamentation/](./curriculum/part-07-ornamentation/)

---

## Part VIII — Gayaki (Ch 80–87)

- [ ] Ch 80–87 — Dhrupad, Dhamar, Khayal, Tarana, Tappa, Thumri, Dadra, Bhajan

→ [curriculum/part-08-gayaki/](./curriculum/part-08-gayaki/)

---

## Part IX — Improvisation (Ch 88–92)

- [ ] Ch 88–92 — Alaap, Bol Alaap, Sargam, Bol Taan, Sapaat Taan (+ Improv Lab)

→ [curriculum/part-09-improvisation/](./curriculum/part-09-improvisation/)

---

## Part X — Instruments (Ch 93–100)

- [ ] Ch 93–100 — Tanpura, Tabla, Harmonium, Sitar, Sarod, Sarangi, Santoor, Bansuri

→ [curriculum/part-10-instruments/](./curriculum/part-10-instruments/)

---

## Part XI — Gharanas (Ch 101–108)

- [ ] Ch 101–108 — Gwalior, Kirana, Jaipur-Atrauli, Agra, Patiala, Mewati, Rampur-Sahaswan, Bhendi Bazaar

→ [curriculum/part-11-gharanas/](./curriculum/part-11-gharanas/)

---

## Part XII — Great Masters (Ch 109–118)

- [ ] Ch 109–118 — Tansen, Bhimsen Joshi, Kumar Gandharva, …

→ [curriculum/part-12-masters/](./curriculum/part-12-masters/)

---

## Part XIII — Practice & Assessment (Ch 119–125)

- [ ] Ch 119 — 365-Day Riyaz Planner
- [ ] Ch 120–125 — Weekly/monthly goals, exams, worksheets, ear tests, performance prep

→ [curriculum/part-13-assessment/](./curriculum/part-13-assessment/)

---

## Appendices

- [ ] Glossary (200+ terms, searchable)
- [ ] Music symbols, Thaat chart, Raga index, Tala reference
- [ ] Recommended listening & books

→ [reference/appendices/](./reference/appendices/)

---

## Platform features

- [x] Tanpura, Pitch Lab, Recordings
- [x] 35 lessons, quizzes, streak, offline FAQ
- [ ] Dynamic riyaz planner
- [ ] Alankar player
- [ ] Tala player + audio
- [ ] Raga Library UI
- [ ] Riyaz log + backup export
- [x] 13-part navigation

→ [infrastructure/platform-features/](./infrastructure/platform-features/)

---

## Theme & UI

- [ ] Light / dark theme toggle
- [ ] Design tokens & 13-part accent colors
- [ ] Chapter reader & Library UI polish
- [ ] Settings screen

→ [platform/theme-ui/](./platform/theme-ui/)

---

## Summary counts

| Category | Total | Done (approx) |
|----------|-------|---------------|
| Task folders | 20 | 0 plans started |
| Chapters | 125 | ~15 partial |
| Parts | 13 | 5 (old levels) |
| Platform areas | 4 | baseline app |

---

## Recommended execution order

1. **Phase 0** — Architecture + Google auth/storage + theme base
2. **Phase 1** — Parts I–II + glossary
3. **Phase 2** — Part III (riyaz) + Part IV (thaats)
4. **Phase 3** — Parts V–VI (ragas + talas)
5. **Phase 4** — Parts VII–IX
6. **Phase 5** — Parts X–XIII + appendices
