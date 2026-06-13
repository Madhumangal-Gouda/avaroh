/**
 * Relocate legacy ch-029–035 and generate Part V raga chapters (29–58).
 * Run: node scripts/generate-raga-chapters.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { RAGAS, RAGA_RELOCATIONS } from "./raga-data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CH = join(ROOT, "src", "content", "chapters");

for (const [src, dst, patch] of RAGA_RELOCATIONS) {
  const srcPath = join(CH, src);
  const dstPath = join(CH, dst);
  if (!existsSync(srcPath)) continue;
  if (existsSync(dstPath)) continue;
  const data = JSON.parse(readFileSync(srcPath, "utf8"));
  Object.assign(data, patch);
  writeFileSync(dstPath, JSON.stringify(data, null, 2) + "\n");
}

function buildChapter(r) {
  const id = `ch-${String(r.num).padStart(3, "0")}`;
  const alapBlock = r.alap.map((p) => `• ~~${p}~~`).join("\n");
  const mistakeBlock = r.mistakes.map((m) => `• ${m}`).join("\n");
  const practiceBlock = r.practice.map((p) => `• ${p}`).join("\n");
  const alankarBlock = r.alankars.map((a) => `• ~~${a}~~`).join("\n");
  const listenBlock = r.listening.map((l) => `• **${l.title}** — ${l.artist}${l.notes ? ` · ${l.notes}` : ""}`).join("\n");

  let bandishSection = null;
  if (r.bandish) {
    bandishSection = {
      id: "bandish",
      title: "Bandish",
      content: `**Taal:** ${r.bandish.taal}\n\n**Sthayi:**\n~~${r.bandish.sthaayi}~~\n\n**Antara:**\n~~${r.bandish.antara}~~\n\n> Study slowly with tanpura before adding tabla. Landing on Sam is part of the bandish discipline.`,
    };
  }

  const sections = [
    {
      id: "intro",
      title: "Introduction & History",
      content: `**Raga ${r.name}** — Thaat **${r.thaat}** · ${r.jati}\n\n${r.history}\n\n**Thaat chapter:** Part IV Ch ${18 + ["Bilawal", "Kalyan", "Khamaj", "Bhairav", "Poorvi", "Marwa", "Kafi", "Asavari", "Bhairavi", "Todi"].indexOf(r.thaat) + 1} (${r.thaat})\n\n{{illustration:raga-card:${r.name}}}`,
    },
    {
      id: "scale",
      title: "Aaroh & Avaroh",
      content: `**Vikrit swaras:** ${r.vikrit}\n\n**Aroha:**\n~~${r.aroha}~~\n\n**Avaroha:**\n~~${r.avaroha}~~\n\n**Pakad:**\n~~${r.pakad}~~\n\n**Vadi:** ${r.vadi} · **Samvadi:** ${r.samvadi}`,
    },
    {
      id: "context",
      title: "Time, Season & Mood",
      content: `**Time:** ${r.time}\n**Season:** ${r.season}\n**Rasa / mood:** ${r.mood}\n\n**Chalan (movement rules):**\n${r.chalan}`,
    },
    {
      id: "alap",
      title: "Chalan & Alap Phrases",
      content: `**Alap phrases to practice (vilambit, tanpura on):**\n${alapBlock}\n\n**Sargam line:**\n~~${r.sargam}~~`,
    },
    {
      id: "taans",
      title: "Taans & Ornament",
      content: `**Taans:** ${r.taans}\n\n**Raga-specific alankars:**\n${alankarBlock}\n\n**Studio:** Set tanpura Sa — ${r.tanpuraFocus}`,
    },
    {
      id: "mistakes",
      title: "Common Mistakes",
      content: `${mistakeBlock}\n\n**Practice routine:**\n${practiceBlock}`,
    },
    {
      id: "listening",
      title: "Listening & Riyaz",
      content: `**Recommended recordings:**\n${listenBlock}\n\n> Active shravan (Part I Ch 4): listen for pakad, vadi emphasis, and time-appropriate mood before imitating.`,
    },
  ];

  if (bandishSection) {
    sections.splice(4, 0, bandishSection);
  }

  const quiz = [
    { q: `Raga ${r.name} belongs to thaat:`, options: [r.thaat, "Bilawal", "Kafi", "Marwa"], correct: 0 },
    { q: `${r.name} vadi is:`, options: [r.vadi, r.samvadi, "Pa only", "Sa only"], correct: 0 },
    { q: `${r.name} pakad includes:`, options: [r.pakad.split(" — ")[0], "S R G M P only", "Only komal Re", "No pakad"], correct: 0 },
    r.quizExtra,
    { q: "Before raga riyaz you should:", options: ["Skip tanpura", "Warm up sargam with tanpura", "Only read theory", "Sing fastest taan first"], correct: 1 },
  ];

  return {
    id,
    partId: "part-05",
    number: r.num,
    type: "raga",
    title: `Raga ${r.name}`,
    duration: r.num === 29 ? "35 min" : "28 min",
    icon: r.icon,
    tags: ["raga", r.name.toLowerCase().replace(/\s+/g, "-"), r.thaat.toLowerCase()],
    sections,
    quiz,
    ragaMeta: {
      name: r.name,
      thaat: r.thaat,
      time: r.time,
      mood: r.mood,
      season: r.season,
      aroha: r.aroha,
      avaroha: r.avaroha,
      pakad: r.pakad,
      vadi: r.vadi,
      samvadi: r.samvadi,
    },
    listening: r.listening,
  };
}

for (const r of RAGAS) {
  const id = `ch-${String(r.num).padStart(3, "0")}.json`;
  writeFileSync(join(CH, id), JSON.stringify(buildChapter(r), null, 2) + "\n");
}

const presetsDir = join(ROOT, "src", "content", "ragas");
mkdirSync(presetsDir, { recursive: true });
writeFileSync(
  join(presetsDir, "presets.json"),
  JSON.stringify(
    {
      version: 1,
      note: "Tanpura stays on student Sa — raga colour comes from swara choice and chalan.",
      presets: RAGAS.map((r) => ({
        raga: r.name,
        chapterId: `ch-${String(r.num).padStart(3, "0")}`,
        thaat: r.thaat,
        time: r.time.split(",")[0].trim(),
        mood: r.mood.split("—")[0].trim(),
        season: r.season,
        aroha: r.aroha,
        avaroha: r.avaroha,
        pakad: r.pakad,
        vadi: r.vadi,
        samvadi: r.samvadi,
        tanpuraFocus: r.tanpuraFocus,
      })),
    },
    null,
    2
  ) + "\n"
);

const legacyPath = join(ROOT, "src", "content", "legacy-map.json");
const legacy = JSON.parse(readFileSync(legacyPath, "utf8"));
legacy.lessonToChapter["29"] = "ch-129";
legacy.lessonToChapter["30"] = "ch-130";
legacy.lessonToChapter["31"] = "ch-131";
legacy.lessonToChapter["32"] = "ch-132";
legacy.lessonToChapter["33"] = "ch-133";
legacy.lessonToChapter["34"] = "ch-134";
legacy.lessonToChapter["35"] = "ch-135";
writeFileSync(legacyPath, JSON.stringify(legacy, null, 2) + "\n");

console.log(`Generated ${RAGAS.length} raga chapters (ch-029–ch-058)`);
console.log("Relocated legacy lessons to ch-129–ch-135 (where source existed)");
console.log("Wrote src/content/ragas/presets.json");
