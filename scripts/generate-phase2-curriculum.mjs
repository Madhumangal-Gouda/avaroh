/**
 * Generate Phase 2 curriculum ch-071–ch-125, relocate supplementary chapters.
 * Run: node scripts/generate-phase2-curriculum.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { SUPPLEMENTARY_RELOCATIONS, LEGACY_LESSON_NEW_TARGETS } from "./phase2-relocations.mjs";
import { ALL_PHASE2_CHAPTERS } from "./phase2-chapters-data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CH = join(ROOT, "src", "content", "chapters");

for (const [src, dst, patch] of SUPPLEMENTARY_RELOCATIONS) {
  const srcPath = join(CH, src);
  const dstPath = join(CH, dst);
  if (!existsSync(srcPath)) continue;
  if (existsSync(dstPath)) continue;
  const data = JSON.parse(readFileSync(srcPath, "utf8"));
  Object.assign(data, patch);
  writeFileSync(dstPath, JSON.stringify(data, null, 2) + "\n");
}

for (const chapter of ALL_PHASE2_CHAPTERS) {
  writeFileSync(join(CH, `${chapter.id}.json`), JSON.stringify(chapter, null, 2) + "\n");
}

const ornamentsDir = join(ROOT, "src", "content", "ornaments");
mkdirSync(ornamentsDir, { recursive: true });
writeFileSync(
  join(ornamentsDir, "presets.json"),
  JSON.stringify(
    {
      version: 1,
      ornaments: [
        { id: "meend", name: "Meend", phrase: "S → G slow glide", tip: "One breath, no break between swaras" },
        { id: "gamak", name: "Gamak", phrase: "Oscillate on Sa", tip: "Fast but controlled" },
        { id: "murki", name: "Murki", phrase: "G R S", tip: "Light turn, not heavy" },
        { id: "kan", name: "Kan Swar", phrase: "N → R (Yaman)", tip: "Grace flick, not full meend" },
        { id: "sparsh", name: "Sparsh", phrase: "Touch Ma between G–P", tip: "Brief contact only" },
        { id: "krintan", name: "Krintan", phrase: "S R G R S", tip: "Sharp articulation" },
        { id: "andolan", name: "Andolan", phrase: "Komal Re waver", tip: "Slow oscillation on Bhairav Re/Dha" },
        { id: "khatka", name: "Khatka", phrase: "Accent on Ga in drut", tip: "Advanced — after layakari" },
        { id: "zamzama", name: "Zamzama", phrase: "Cascading run G M P N", tip: "Listen to masters first" },
      ],
    },
    null,
    2
  ) + "\n"
);

const legacyPath = join(ROOT, "src", "content", "legacy-map.json");
const legacy = JSON.parse(readFileSync(legacyPath, "utf8"));
for (const [lesson, chapterId] of Object.entries(LEGACY_LESSON_NEW_TARGETS)) {
  legacy.lessonToChapter[lesson] = chapterId;
}
writeFileSync(legacyPath, JSON.stringify(legacy, null, 2) + "\n");

console.log(`Generated ${ALL_PHASE2_CHAPTERS.length} Phase 2 chapters (ch-071–ch-125)`);
console.log("Relocated supplementary chapters to ch-136–ch-166 where sources existed");
console.log("Wrote src/content/ornaments/presets.json");
