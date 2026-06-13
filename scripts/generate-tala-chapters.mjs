/**
 * Generate Part VI tala chapters (59–70) and presets.
 * Run: node scripts/generate-tala-chapters.mjs
 */
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { TALAS } from "./tala-data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CH = join(ROOT, "src", "content", "chapters");

function buildChapter(t) {
  const id = `ch-${String(t.num).padStart(3, "0")}`;
  const vibhagText = t.vibhagSizes.map((s, i) => `Vibhag ${i + 1}: ${s} matras`).join(" · ");
  const practiceBlock = t.practice.map((p) => `• ${p}`).join("\n");
  const bolBlock = t.bolLines.map((b) => `• ~~${b}~~`).join("\n");

  return {
    id,
    partId: "part-06",
    number: t.num,
    type: "tala",
    title: `Tala ${t.name}`,
    duration: t.num <= 64 ? "25 min" : "20 min",
    icon: t.icon,
    tags: ["tala", t.id],
    sections: [
      {
        id: "intro",
        title: "Introduction",
        content: `**Tala ${t.name}** (ताल ${t.name}) — **${t.matras} matras**\n\n${t.usage}\n\n**Genre:** ${t.genre}\n**Laya:** ${t.laya}\n\n> Part II Ch 9 introduced tala concepts. This chapter goes deep on one cycle.`,
      },
      {
        id: "structure",
        title: "Structure & Vibhags",
        content: `**Matras:** ${t.matras}\n**Vibhags:** ${vibhagText}\n\n**Hand gestures:** ${t.clapGuide}\n\n**Sam** is beat 1 — the point of resolution. Singer and tabla must arrive together at Sam.\n\n{{illustration:tala-beats:${t.id}}}`,
      },
      {
        id: "bols",
        title: "Tabla Bols",
        content: `**Bols by vibhag:**\n${bolBlock}\n\n**Practice:** Speak bols aloud while keeping tala with hands — one avartan at vilambit speed first.`,
      },
      {
        id: "counting",
        title: "Clapping & Counting",
        content: `**${t.clapGuide}**\n\n**Counting drill:**\n1. Count 1–${t.matras} repeatedly without clapping\n2. Add clap/wave on tali/khali beats only\n3. Add bols with mouth\n4. Only then sing on top\n\n**Common mistake:** Losing Sam after improvisation — always return to beat 1 with confidence.`,
      },
      {
        id: "player",
        title: "Tala Player",
        content: `**Interactive practice** — use the player below. Start at vilambit BPM, then madhya when stable.\n\n{{widget:tala-player:${t.id}}}`,
      },
      {
        id: "riyaz",
        title: "Daily Riyaz",
        content: `**Suggested routine:**\n${practiceBlock}\n\n**Riyaz tab:** Part VI talas appear in your daily plan after Ch 59. Clap 5 min before sargam.`,
      },
    ],
    quiz: [
      { q: `${t.name} has how many matras?`, options: [String(t.matras), "8", "16", "12"], correct: 0 },
      t.quizExtra,
      { q: "Sam is:", options: ["Beat 1 — point of resolution", "The last beat", "Khali only", "Optional"], correct: 0 },
      { q: "Khali is marked by:", options: ["Clap", "Wave of hand", "Foot stamp", "Silence only"], correct: 1 },
      { q: "Before singing with tala you should:", options: ["Skip counting", "Internalize clap pattern first", "Start at drut", "Ignore Sam"], correct: 1 },
    ],
    ragaMeta: null,
    listening: [],
  };
}

for (const t of TALAS) {
  writeFileSync(join(CH, `ch-${String(t.num).padStart(3, "0")}.json`), JSON.stringify(buildChapter(t), null, 2) + "\n");
}

const presetsDir = join(ROOT, "src", "content", "talas");
mkdirSync(presetsDir, { recursive: true });
writeFileSync(
  join(presetsDir, "presets.json"),
  JSON.stringify(
    {
      version: 1,
      note: "Clap/wave patterns follow Bhatkhande tradition. BPM is matra rate, not Western bar tempo.",
      presets: TALAS.map((t) => ({
        id: t.id,
        name: t.name,
        chapterId: `ch-${String(t.num).padStart(3, "0")}`,
        matras: t.matras,
        vibhagSizes: t.vibhagSizes,
        clapGuide: t.clapGuide,
        bolLines: t.bolLines,
        beats: t.beats,
        usage: t.usage,
        genre: t.genre,
        hasAudio: t.hasAudio,
        defaultBpm: t.defaultBpm,
      })),
    },
    null,
    2
  ) + "\n"
);

console.log(`Generated ${TALAS.length} tala chapters (ch-059–ch-070)`);
console.log("Wrote src/content/talas/presets.json");
