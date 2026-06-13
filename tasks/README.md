# SangeetGuru — Task Backlog

Tasks for implementing **The Complete Guide to Hindustani Classical Music** (125 chapters) in the SangeetGuru app.

## Folder structure

Every task area has its **own folder** with two files:

| File | Purpose |
|------|---------|
| **TASKS.md** | Checklist of work items (IDs, priority, checkboxes) |
| **PLAN.md** | Planning doc — goal, scope, milestones, notes, effort |

Copy [_templates/PLAN-TEMPLATE.md](./_templates/PLAN-TEMPLATE.md) when adding new areas.

```
tasks/
├── README.md
├── LOG.md                     ← update when you finish / start tasks
├── MASTER-BACKLOG.md
├── _templates/
│   └── PLAN-TEMPLATE.md
├── infrastructure/
│   ├── architecture/          TASKS.md + PLAN.md
│   └── platform-features/     TASKS.md + PLAN.md
├── curriculum/
│   ├── part-01-introduction/  … part-13-assessment/
│   └── (each part folder)       TASKS.md + PLAN.md
├── reference/
│   └── appendices/              TASKS.md + PLAN.md
└── platform/
    ├── theme-ui/                TASKS.md + PLAN.md
    └── google-auth-storage/     TASKS.md + PLAN.md  ← NEW
```

## How to use

1. Open **[LOG.md](./LOG.md)** — see last completed task and **what to pick up next**.
2. Open the folder for the area you are working on.
3. Read **PLAN.md** — fill in scope, milestones, notes.
4. Execute items in **TASKS.md** — check off `- [ ]` → `- [x]`.
5. Update **LOG.md** when you start or finish work.
4. Task IDs: `P{part}-CH{chapter}-{seq}`, `ARCH-001`, `AUTH-001`, `UI-THEME-001`.
5. **Priority:** P0 (blocker) → P1 → P2 → P3.

## Task index

### Infrastructure (Phase 0)

| Folder | Description |
|--------|-------------|
| [infrastructure/architecture](./infrastructure/architecture/) | Content JSON schema, 13 parts, migration |
| [infrastructure/platform-features](./infrastructure/platform-features/) | Nav, practice tools, audio, storage |

### Curriculum (Parts I–XIII)

| Folder | Book part | Chapters |
|--------|-----------|----------|
| [part-01-introduction](./curriculum/part-01-introduction/) | Part I | 1–5 |
| [part-02-foundations](./curriculum/part-02-foundations/) | Part II | 6–12 |
| [part-03-riyaz](./curriculum/part-03-riyaz/) | Part III | 13–18 |
| [part-04-thaats](./curriculum/part-04-thaats/) | Part IV | 19–28 |
| [part-05-ragas](./curriculum/part-05-ragas/) | Part V | 29–58 |
| [part-06-talas](./curriculum/part-06-talas/) | Part VI | 59–70 |
| [part-07-ornamentation](./curriculum/part-07-ornamentation/) | Part VII | 71–79 |
| [part-08-gayaki](./curriculum/part-08-gayaki/) | Part VIII | 80–87 |
| [part-09-improvisation](./curriculum/part-09-improvisation/) | Part IX | 88–92 |
| [part-10-instruments](./curriculum/part-10-instruments/) | Part X | 93–100 |
| [part-11-gharanas](./curriculum/part-11-gharanas/) | Part XI | 101–108 |
| [part-12-masters](./curriculum/part-12-masters/) | Part XII | 109–118 |
| [part-13-assessment](./curriculum/part-13-assessment/) | Part XIII | 119–125 |

### Reference

| Folder | Description |
|--------|-------------|
| [reference/appendices](./reference/appendices/) | Glossary, indexes, charts |

### Platform

| Folder | Description |
|--------|-------------|
| [platform/theme-ui](./platform/theme-ui/) | Light/dark theme, layout, UI polish |
| [platform/google-auth-storage](./platform/google-auth-storage/) | Sign in with Google; Local vs Drive storage ($0) |

## Phased rollout

| Phase | Focus | Folders |
|-------|-------|---------|
| **0** | Architecture + auth + UI base | `infrastructure/*`, `platform/theme-ui`, `platform/google-auth-storage` |
| **1** | Foundations | `part-01`, `part-02`, `appendices` (partial) |
| **2** | Riyaz engine | `part-03`, `part-04` |
| **3** | Repertoire | `part-05`, `part-06` |
| **4** | Artistry | `part-07`, `part-08`, `part-09` |
| **5** | Culture & mastery | `part-10`–`part-13`, `appendices` |

## Consolidated view

→ [MASTER-BACKLOG.md](./MASTER-BACKLOG.md) — all chapters and features in one checklist

## Current app baseline

- 35 lessons in `src/lib/lessons.js` (5 levels)
- Guide, Pitch Lab, Tanpura, Recordings, static riyaz plan
- See [PRD.md](../PRD.md)

## Scope decisions

- [ ] Vocal-only vs instrumental reference (Part X)
- [ ] Bundled audio vs text-only listening lists
- [ ] English-only vs bilingual UI
- [ ] Fixed vs adaptive 365-day riyaz planner
- [ ] Google Drive sync — optional after Sign in with Google ($0)
