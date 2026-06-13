/**
 * Relocate legacy ch-019–028 IDs and generate Part IV thaat chapters (19–28).
 * Run: node scripts/generate-thaat-chapters.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CH = join(ROOT, "src", "content", "chapters");

const RELOCATIONS = [
  ["ch-019.json", "ch-119.json", { id: "ch-119", number: 119, partId: "part-06", tags: ["tala", "legacy"] }],
  ["ch-020.json", "ch-120.json", { id: "ch-120", number: 120, partId: "part-06", tags: ["tala", "legacy"] }],
  ["ch-021.json", "ch-121.json", { id: "ch-121", number: 121, partId: "part-06", tags: ["tala", "legacy"] }],
  ["ch-022.json", "ch-122.json", { id: "ch-122", number: 122, partId: "part-06", tags: ["tala", "legacy"] }],
  ["ch-023.json", "ch-123.json", { id: "ch-123", number: 123, partId: "part-08", tags: ["gayaki", "legacy"] }],
  ["ch-024.json", "ch-124.json", { id: "ch-124", number: 124, partId: "part-09", tags: ["gayaki", "legacy"] }],
  ["ch-025.json", "ch-125.json", { id: "ch-125", number: 125, partId: "part-05", tags: ["raga", "legacy"] }],
  ["ch-026.json", "ch-126.json", { id: "ch-126", number: 126, partId: "part-01", tags: ["shravan", "legacy"] }],
  ["ch-027.json", "ch-127.json", { id: "ch-127", number: 127, partId: "part-03", tags: ["riyaz", "legacy"] }],
  ["ch-028.json", "ch-128.json", { id: "ch-128", number: 128, partId: "part-05", tags: ["raga", "legacy"] }],
];

for (const [src, dst, patch] of RELOCATIONS) {
  const srcPath = join(CH, src);
  const dstPath = join(CH, dst);
  if (!existsSync(srcPath)) continue;
  if (existsSync(dstPath)) continue;
  const data = JSON.parse(readFileSync(srcPath, "utf8"));
  Object.assign(data, patch);
  writeFileSync(dstPath, JSON.stringify(data, null, 2) + "\n");
}

const THAATS = [
  {
    num: 19,
    name: "Bilawal",
    icon: "☀️",
    scale: "S R G M P D N",
    vikrit: "All shuddha swaras — equivalent to major scale framework",
    character: "Bright, open, morning clarity. The default reference thaat for beginners.",
    time: "Morning (9 AM – 12 PM zone)",
    vadiHint: "Ga or Dha in many Bilawal-family ragas",
    ragas: ["Alhaiya Bilawal", "Des", "Deshkar", "Shankara", "Bilawal"],
    exercises: [
      "S R G M P D N Ṡ | Ṡ N D P M G R S — full thaat sargam, vilambit",
      "S R G | R G M | G M P — triplet cells in madhya saptak",
      "S P S | P D P | D N D — jump drills on shuddha notes only",
    ],
    quizExtra: { q: "Bilawal thaat uses:", options: ["Komal Re and Dha", "All shuddha swaras", "Tivra Ma only", "Komal Ga and Ni"], correct: 1 },
  },
  {
    num: 20,
    name: "Kalyan",
    icon: "🌅",
    scale: "S R G M' P D N",
    vikrit: "Tivra Ma (M') — all other swaras shuddha",
    character: "Serene, luminous, evening dignity. Tivra Ma is the defining colour.",
    time: "Evening (6 PM – 9 PM)",
    vadiHint: "Ga or Ni in Kalyan-family ragas (e.g. Yaman)",
    ragas: ["Yaman", "Bhupali (Bhoopali)", "Hindol", "Shuddha Kalyan", "Chhayanat"],
    exercises: [
      "S R G M' P D N Ṡ — hold tivra Ma clearly; never sing shuddha Ma",
      "N R G M' D N Ṡ — Yaman-style approach to tivra Ma",
      "M' P D N | N D P M' G R S — descent emphasizing Ma'",
    ],
    quizExtra: { q: "Kalyan thaat's defining note is:", options: ["Komal Ni", "Tivra Ma", "Komal Re", "Shuddha Pa only"], correct: 1 },
  },
  {
    num: 21,
    name: "Khamaj",
    icon: "🌸",
    scale: "S R G M P D n",
    vikrit: "Komal Ni (n) — all others shuddha",
    character: "Light, folk-tinged, playful. Komal Ni gives a gentle pull toward Sa.",
    time: "Second quarter of night / light genres",
    vadiHint: "Ga or Pa in Khamaj-family ragas",
    ragas: ["Khamaj", "Desh", "Jhinjhoti", "Gara", "Saraswati"],
    exercises: [
      "S R G M P D n Ṡ | Ṡ n D P M G R S",
      "S R G M P n D n S — emphasize komal Ni resolution",
      "P D n D P M G R S — folk-style descent",
    ],
    quizExtra: { q: "Khamaj thaat uses komal:", options: ["Re and Dha", "Ga and Dha", "Ni only", "Ma and Ni"], correct: 2 },
  },
  {
    num: 22,
    name: "Bhairav",
    icon: "🌄",
    scale: "S r G M P d N",
    vikrit: "Komal Re and komal Dha",
    character: "Grave, devotional, dawn stillness. Andolan on komal Re and Dha.",
    time: "Early morning (6 – 9 AM)",
    vadiHint: "Dha or Re (komal) as vadi in Bhairav",
    ragas: ["Bhairav", "Ahir Bhairav", "Gauri", "Ramkali", "Bibhas"],
    exercises: [
      "S r G M P d N Ṡ — slow andolan on r and d",
      "G r S | d P M G r S — Bhairav pakad cell",
      "Mandra sargam: focus chest resonance on komal Re",
    ],
    quizExtra: { q: "Bhairav thaat uses komal:", options: ["Re and Dha", "Ga and Ni", "Re and Ga", "Ma and Pa"], correct: 0 },
  },
  {
    num: 23,
    name: "Poorvi",
    icon: "🌇",
    scale: "S r G M' P d N",
    vikrit: "Komal Re, tivra Ma, komal Dha",
    character: "Serious, twilight mystery. Combines komal and tivra tension.",
    time: "Sunset / sandhi (3 – 6 PM)",
    vadiHint: "Pa or Ga in Poorvi-family ragas",
    ragas: ["Puriya", "Shree", "Paraj", "Basant", "Lalit (related)"],
    exercises: [
      "S r G M' P d N Ṡ — separate colour of r, M', and d",
      "r G M' | M' P d N — Poorvi thaat arc",
      "Avoid Pa-centric habits from Bilawal — stay in thaat colours",
    ],
    quizExtra: { q: "Poorvi thaat includes:", options: ["Tivra Ma and komal Re", "All shuddha", "Komal Ga only", "No Ma"], correct: 0 },
  },
  {
    num: 24,
    name: "Marwa",
    icon: "🔥",
    scale: "S r G M' P D N",
    vikrit: "Komal Re, tivra Ma — **no Pa** in many Marwa ragas",
    character: "Intense, austere, fire-like. Pa often omitted in performance.",
    time: "Late afternoon / sunset",
    vadiHint: "Re or Ni — restless tension without Pa anchor",
    ragas: ["Marwa", "Sohini", "Puriya Dhanashri", "Bhatiyar"],
    exercises: [
      "S r G M' D N Ṡ — practice **without Pa**",
      "r N D M' G r S — signature Marwa zone",
      "Slow meend r to M' — feel the augmented second",
    ],
    quizExtra: { q: "Marwa thaat is often sung without:", options: ["Sa", "Pa", "Ni", "Re"], correct: 1 },
  },
  {
    num: 25,
    name: "Kafi",
    icon: "🌿",
    scale: "S R g M P D n",
    vikrit: "Komal Ga and komal Ni",
    character: "Earthly, gentle, semi-classical warmth. Folk and thumri friendly.",
    time: "Spring / afternoon",
    vadiHint: "Ma or Pa in Kafi-family ragas",
    ragas: ["Kafi", "Bhimpalasi", "Barwa", "Sindhura", "Dhanashri"],
    exercises: [
      "S R g M P D n Ṡ — tender komal Ga",
      "S g M P n Ṡ — Bhimpalasi-style ascent zone",
      "g M P D n | n D P M g R S — full descent",
    ],
    quizExtra: { q: "Kafi thaat uses komal:", options: ["Re and Dha", "Ga and Ni", "Re and Ga", "Ma and Dha"], correct: 1 },
  },
  {
    num: 26,
    name: "Asavari",
    icon: "🍂",
    scale: "S R g M P d n",
    vikrit: "Komal Ga, Dha, and Ni",
    character: "Melancholic, grounded, pathos without Bhairavi's full darkness.",
    time: "Morning / devotional mood",
    vadiHint: "Ma or Pa",
    ragas: ["Asavari", "Jaunpuri", "Darbari Kanada (related)", "Adana"],
    exercises: [
      "S R g M P d n Ṡ — three komal swaras in descent",
      "M P d n | n d P M g R S — Jaunpuri zone",
      "Mandra g and d — chest-heavy practice",
    ],
    quizExtra: { q: "Asavari thaat has komal:", options: ["Ga, Dha, Ni", "Re, Ga, Dha", "Re and Dha only", "All swaras komal"], correct: 0 },
  },
  {
    num: 27,
    name: "Bhairavi",
    icon: "🌙",
    scale: "S r g M P d n",
    vikrit: "Komal Re, Ga, Dha, Ni — Ma and Pa shuddha",
    character: "Deep compassion, universal raga. Most flexible thaat emotionally.",
    time: "Morning / concluding concerts",
    vadiHint: "Ma or Sa",
    ragas: ["Bhairavi", "Miyan ki Malhar", "Todi (Bhairavi ang)", "Gunkali"],
    exercises: [
      "S r g M P d n Ṡ — all four komal vikrit swaras",
      "M g r S | d n S — Bhairavi pakad feel",
      "Vilambit only — never rush Bhairavi thaat sargam",
    ],
    quizExtra: { q: "Bhairavi thaat uses komal:", options: ["Re, Ga, Dha, Ni", "Re and Dha only", "Ga and Ni only", "All seven komal"], correct: 0 },
  },
  {
    num: 28,
    name: "Todi",
    icon: "🎭",
    scale: "S r g M' P d N",
    vikrit: "Komal Re, Ga, Dha + tivra Ma",
    character: "Serious, introspective, guru-shishya gravity. Dense microtonal shading.",
    time: "Morning (9 – 12 AM)",
    vadiHint: "Dha or Ga",
    ragas: ["Todi", "Multani", "Lalit", "Gurjari Todi", "Bilaskhani Todi"],
    exercises: [
      "S r g M' P d N Ṡ — isolate tivra Ma from komal Ga",
      "r g M' | d N r S — Todi thaat phrase",
      "Andolan on r and g — never flat komal notes",
    ],
    quizExtra: { q: "Todi thaat combines:", options: ["Komal Re, Ga, Dha and tivra Ma", "All shuddha", "Komal Ni only", "No Pa"], correct: 0 },
  },
];

function buildChapter(t) {
  const id = `ch-${String(t.num).padStart(3, "0")}`;
  const exBlock = t.exercises.map((e) => `• ${e}`).join("\n");
  const ragaBlock = t.ragas.map((r) => `• **${r}** — see Part V Raga Library`).join("\n");

  return {
    id,
    partId: "part-04",
    number: t.num,
    type: "lesson",
    title: `Thaat ${t.name}`,
    duration: "22 min",
    icon: t.icon,
    tags: ["thaat", t.name.toLowerCase()],
    sections: [
      {
        id: "scale",
        title: "Scale & Vikrit Swaras",
        content: `**Thaat ${t.name}** (ठाट ${t.name}) — Bhatkhande parent scale #${t.num - 18} of 10.\n\n**Aroha / Avaroha (thaat sargam):**\n~~${t.scale} | ${t.scale.split(" ").reverse().join(" ")}~~\n\n**Vikrit summary:** ${t.vikrit}\n\n**Character:** ${t.character}\n\n**Time association:** ${t.time}\n\n{{illustration:thaat-chart}}\n\n> **Guide:** Full comparison in Library → Thaat chart.`,
      },
      {
        id: "ragas",
        title: "Key Ragas",
        content: `**Vadi / samvadi hint:** ${t.vadiHint}\n\n**Ragas from this thaat** (study in Part V):\n${ragaBlock}\n\n**Practice tip:** Learn thaat sargam for 2 weeks before any raga from this family. The thaat is not a raga — no pakad, no emotional rules.`,
      },
      {
        id: "riyaz",
        title: "Thaat Riyaz",
        content: `**Daily exercises (tanpura on, madhya saptak):**\n${exBlock}\n\n**Studio tip:** Set tanpura to your Sa — thaat practice uses the same drone; colour comes from vikrit swaras, not a new tonic.\n\n**Filter alankars:** Part III Ch 14 → difficulty 2+ when this thaat uses komal/tivra notes.\n\n**Common mistake:** Singing thaat sargam with raga pakad — keep it straight sargam first.`,
      },
    ],
    quiz: [
      { q: `Thaat ${t.name} notation:`, options: [t.scale, "S r g M P d n", "S R G M P D N only", "S r G M' P D N"], correct: 0 },
      t.quizExtra,
      { q: "A thaat is best practiced as:", options: ["Fast taan", "Slow sargam with tanpura", "Without drone", "Tabla solo"], correct: 1 },
      { q: "Thaat sargam differs from raga because:", options: ["It has no pakad rules", "It uses different talas only", "It has no swaras", "It is always komal"], correct: 0 },
      { q: "Part V contains:", options: ["Individual raga chapters from this thaat", "Only tabla lessons", "Carnatic lessons", "Film songs only"], correct: 0 },
    ],
    ragaMeta: { thaat: t.name, scale: t.scale },
    listening: [],
  };
}

for (const t of THAATS) {
  const id = `ch-${String(t.num).padStart(3, "0")}.json`;
  writeFileSync(join(CH, id), JSON.stringify(buildChapter(t), null, 2) + "\n");
}

// Update legacy-map
const legacyPath = join(ROOT, "src", "content", "legacy-map.json");
const legacy = JSON.parse(readFileSync(legacyPath, "utf8"));
legacy.lessonToChapter["19"] = "ch-119";
legacy.lessonToChapter["20"] = "ch-120";
legacy.lessonToChapter["21"] = "ch-121";
legacy.lessonToChapter["22"] = "ch-122";
legacy.lessonToChapter["23"] = "ch-123";
legacy.lessonToChapter["24"] = "ch-124";
legacy.lessonToChapter["25"] = "ch-125";
legacy.lessonToChapter["26"] = "ch-126";
legacy.lessonToChapter["27"] = "ch-127";
legacy.lessonToChapter["28"] = "ch-128";
writeFileSync(legacyPath, JSON.stringify(legacy, null, 2) + "\n");

// Thaat tanpura presets metadata
const presetsDir = join(ROOT, "src", "content", "thaats");
mkdirSync(presetsDir, { recursive: true });
writeFileSync(
  join(presetsDir, "presets.json"),
  JSON.stringify(
    {
      version: 1,
      note: "Tanpura stays on student Sa — thaat colour comes from swara choice, not retuning.",
      presets: THAATS.map((t) => ({
        thaat: t.name,
        chapterId: `ch-${String(t.num).padStart(3, "0")}`,
        scale: t.scale,
        practiceFocus: t.vikrit,
      })),
    },
    null,
    2
  ) + "\n"
);

console.log(`Generated ${THAATS.length} thaat chapters (ch-019–ch-028)`);
console.log("Relocated legacy lessons to ch-119–ch-128 (where source existed)");
