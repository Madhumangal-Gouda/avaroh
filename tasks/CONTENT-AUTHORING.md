# Content authoring guide

How to add or edit chapters for SangeetGuru.

## Folder layout

```
src/content/
├── chapters/       ch-001.json … ch-125.json
├── parts/          parts.json (13 parts — edit rarely)
├── reference/      glossary, notation, library indexes
├── exercises/      alankar/palte data (Part III+)
└── schema/         chapter.schema.json
```

## Chapter JSON (required fields)

| Field | Example | Notes |
|-------|---------|-------|
| `id` | `ch-013` | Pattern `ch-NNN` |
| `partId` | `part-03` | Must exist in `parts/parts.json` |
| `number` | `13` | Book chapter number (sort order within part) |
| `type` | `lesson` | lesson, raga, thaat, tala, exercise, reference, assessment |
| `title` | `Daily Riyaz` | Display title |
| `sections` | `[{ id, title, content }]` | Min 1; multi-section → tabs in app |
| `quiz` | `[{ q, options, correct }]` | `correct` = zero-based index |

Optional: `duration`, `icon`, `tags`, `ragaMeta`, `listening`, `legacyLessonId`.

## Illustrations in content

Insert on its own line:

```
{{illustration:thaat-chart}}
```

Registered in `src/lib/content/formatChapterContent.jsx`.

## Notation lines

Lines starting with `~~` render in swaralipi monospace style:

```
~~S R G M P D N S
```

## Workflow

1. Author in Markdown (optional) → `node scripts/md-to-chapter.mjs draft.md src/content/chapters/ch-013.json`
2. Or edit JSON directly
3. `npm run generate:chapters` — refresh `src/lib/content/chapters.js`
4. `npm run validate:content` — schema check
5. Check off task in `tasks/curriculum/part-XX/TASKS.md`
6. Update `tasks/LOG.md`

## Legacy lesson IDs

If replacing an existing chapter id, add redirect in `src/content/chapter-redirects.json` and update `legacy-map.json`.

## Do not

- Commit Firebase keys or OAuth secrets
- Put user progress in chapter JSON (progress is localStorage only)
