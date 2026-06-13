/**
 * Generate full alankar library: 50 basic + 100 intermediate + 150 advanced = 300 patterns.
 * Run: npm run generate:alankars
 */
import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, "src", "content", "alankars");

const SHUDDHA_BILAWAL = ["S", "R", "G", "M", "P", "D", "N"];
const TAAR = "Ṡ";

/** @type {Record<string, string[]>} */
const THAAT_SCALES = {
  Bilawal: ["S", "R", "G", "M", "P", "D", "N"],
  Kalyan: ["S", "R", "G", "M'", "P", "D", "N"],
  Khamaj: ["S", "R", "G", "M", "P", "D", "n"],
  Bhairav: ["S", "r", "G", "M", "P", "d", "N"],
  Poorvi: ["S", "r", "G", "M'", "P", "d", "N"],
  Marwa: ["S", "r", "G", "M'", "D", "N"],
  Kafi: ["S", "R", "g", "M", "P", "D", "n"],
  Asavari: ["S", "R", "g", "M", "P", "d", "n"],
  Bhairavi: ["S", "r", "g", "M", "P", "d", "n"],
  Todi: ["S", "r", "g", "M'", "P", "d", "N"],
};

/** @param {string} notation */
function parseSwaras(notation) {
  return notation
    .replace(/[—–-].*/g, "")
    .replace(/\|/g, " ")
    .replace(/,/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function scaleUp(scale) {
  return [...scale, TAAR];
}

function scaleDown(scale) {
  return [TAAR, ...[...scale].reverse()];
}

/** @type {object[]} */
const patterns = [];
let batch1 = 0;
let batch2 = 0;
let batch3 = 0;

function add(entry, batch) {
  const counters = { 1: () => ++batch1, 2: () => ++batch2, 3: () => ++batch3 };
  const n = counters[batch]();
  const prefix = batch === 1 ? "A" : batch === 2 ? "B" : "C";
  patterns.push({
    id: `${prefix}${String(n).padStart(3, "0")}`,
    thaat: entry.thaat,
    ...(entry.raga ? { raga: entry.raga } : {}),
    difficulty: entry.difficulty ?? 1,
    type: entry.type,
    name: entry.name,
    notation: entry.notation,
    swaras: entry.swaras,
  });
}

// ── Batch 1: 50 Bilawal (same as original generator) ──
function generateBatch1() {
  const scale = SHUDDHA_BILAWAL;

  add(
    {
      thaat: "Bilawal",
      type: "linear",
      name: "Full aroha",
      swaras: scaleUp(scale),
      notation: "S R G M P D N Ṡ",
      difficulty: 1,
    },
    1
  );
  add(
    {
      thaat: "Bilawal",
      type: "linear",
      name: "Full avaroha",
      swaras: scaleDown(scale),
      notation: "Ṡ N D P M G R S",
      difficulty: 1,
    },
    1
  );
  add(
    {
      thaat: "Bilawal",
      type: "linear",
      name: "Aroha + avaroha",
      swaras: [...scaleUp(scale), ...scaleDown(scale).slice(1)],
      notation: "S R G M P D N Ṡ N D P M G R S",
      difficulty: 1,
    },
    1
  );

  for (let start = 0; start <= 4; start++) {
    const chunk = scale.slice(start, start + 3);
    if (chunk.length < 3) break;
    add(
      {
        thaat: "Bilawal",
        type: "triplet",
        name: `Groups of 3 from ${chunk[0]}`,
        swaras: chunk,
        notation: chunk.join(" "),
        difficulty: 1,
      },
      1
    );
  }

  for (let i = 0; i < scale.length - 1; i++) {
    add(
      {
        thaat: "Bilawal",
        type: "skip",
        name: `Skip ${scale[i]}–${scale[i + 1]}`,
        swaras: [scale[i], scale[i + 1], scale[i], scale[i + 1]],
        notation: `${scale[i]} ${scale[i + 1]} ${scale[i]} ${scale[i + 1]}`,
        difficulty: 1,
      },
      1
    );
  }

  const jumps = [
    ["S", "G"],
    ["S", "M"],
    ["S", "P"],
    ["S", "N"],
    ["R", "M"],
    ["R", "P"],
    ["G", "P"],
    ["G", "N"],
    ["M", "N"],
    ["P", TAAR],
  ];
  jumps.forEach(([a, b]) => {
    add(
      {
        thaat: "Bilawal",
        type: "jump",
        name: `Jump ${a}–${b}`,
        swaras: [a, b, a, b, a],
        notation: `${a} ${b} ${a} ${b} ${a}`,
        difficulty: 2,
      },
      1
    );
  });

  for (let i = 0; i < 6; i++) {
    const a = scale[i];
    const b = scale[i + 1];
    const c = scale[i + 2];
    add(
      {
        thaat: "Bilawal",
        type: "zigzag",
        name: `Zigzag from ${a}`,
        swaras: [a, b, a, c, b, a],
        notation: `${a} ${b} ${a} ${c} ${b} ${a}`,
        difficulty: 2,
      },
      1
    );
  }

  for (let start = 0; start < 5; start++) {
    const seg = scale.slice(start, start + 4);
    add(
      {
        thaat: "Bilawal",
        type: "quad",
        name: `Four notes from ${seg[0]}`,
        swaras: seg,
        notation: seg.join(" "),
        difficulty: 2,
      },
      1
    );
  }

  while (batch1 < 50) {
    const i = batch1 % 6;
    const seg = scale.slice(i, i + 3);
    add(
      {
        thaat: "Bilawal",
        type: "repeat",
        name: `Repeat cell ${batch1}`,
        swaras: [...seg, ...seg],
        notation: [...seg, ...seg].join(" "),
        difficulty: batch1 > 40 ? 3 : 2,
      },
      1
    );
  }
}

// ── Batch 2: 100 intermediate (10 thaats × 10) ──
function generateBatch2() {
  for (const [thaat, scale] of Object.entries(THAAT_SCALES)) {
    if (thaat === "Bilawal") continue;

    add(
      {
        thaat,
        type: "linear",
        name: `${thaat} aroha`,
        swaras: scaleUp(scale),
        notation: [...scale, TAAR].join(" "),
        difficulty: 2,
      },
      2
    );
    add(
      {
        thaat,
        type: "linear",
        name: `${thaat} avaroha`,
        swaras: scaleDown(scale),
        notation: scaleDown(scale).join(" "),
        difficulty: 2,
      },
      2
    );
    add(
      {
        thaat,
        type: "linear",
        name: `${thaat} round trip`,
        swaras: [...scaleUp(scale), ...scaleDown(scale).slice(1)],
        notation: [...scaleUp(scale), ...scaleDown(scale).slice(1)].join(" "),
        difficulty: 2,
      },
      2
    );

    const t0 = scale.slice(0, 3);
    add(
      {
        thaat,
        type: "triplet",
        name: `${thaat} triplet from ${t0[0]}`,
        swaras: t0,
        notation: t0.join(" "),
        difficulty: 2,
      },
      2
    );

    const mid = Math.min(2, scale.length - 3);
    const t1 = scale.slice(mid, mid + 3);
    add(
      {
        thaat,
        type: "triplet",
        name: `${thaat} triplet from ${t1[0]}`,
        swaras: t1,
        notation: t1.join(" "),
        difficulty: 2,
      },
      2
    );

    add(
      {
        thaat,
        type: "skip",
        name: `${thaat} skip ${scale[0]}–${scale[1]}`,
        swaras: [scale[0], scale[1], scale[0], scale[1]],
        notation: `${scale[0]} ${scale[1]} ${scale[0]} ${scale[1]}`,
        difficulty: 2,
      },
      2
    );

    const hi = scale[Math.min(4, scale.length - 1)];
    add(
      {
        thaat,
        type: "jump",
        name: `${thaat} jump ${scale[0]}–${hi}`,
        swaras: [scale[0], hi, scale[0], hi, scale[0]],
        notation: `${scale[0]} ${hi} ${scale[0]} ${hi} ${scale[0]}`,
        difficulty: 2,
      },
      2
    );

    if (scale.length >= 3) {
      add(
        {
          thaat,
          type: "zigzag",
          name: `${thaat} zigzag`,
          swaras: [scale[0], scale[1], scale[0], scale[2], scale[1], scale[0]],
          notation: `${scale[0]} ${scale[1]} ${scale[0]} ${scale[2]} ${scale[1]} ${scale[0]}`,
          difficulty: 2,
        },
        2
      );
    }

    const quad = scale.slice(0, Math.min(4, scale.length));
    add(
      {
        thaat,
        type: "quad",
        name: `${thaat} four-note cell`,
        swaras: quad,
        notation: quad.join(" "),
        difficulty: 2,
      },
      2
    );

    const rep = scale.slice(0, 3);
    add(
      {
        thaat,
        type: "repeat",
        name: `${thaat} repeat cell`,
        swaras: [...rep, ...rep],
        notation: [...rep, ...rep].join(" "),
        difficulty: 2,
      },
      2
    );
  }

  // Bilawal gets 10 extra level-2/3 patterns to round batch 2 to 100 (9 thaats × 10 = 90 + 10)
  const bilExtraTypes = [
    { type: "palta", name: "Bilawal palta S–R", swaras: ["S", "R", "G", "R", "S"], difficulty: 2 },
    { type: "palta", name: "Bilawal palta R–G", swaras: ["R", "G", "M", "G", "R"], difficulty: 2 },
    { type: "palta", name: "Bilawal palta G–M", swaras: ["G", "M", "P", "M", "G"], difficulty: 2 },
    { type: "palta", name: "Bilawal palta M–P", swaras: ["M", "P", "D", "P", "M"], difficulty: 2 },
    { type: "palta", name: "Bilawal palta P–D", swaras: ["P", "D", "N", "D", "P"], difficulty: 2 },
    { type: "saptak", name: "Mandra Sa climb", swaras: ["S", "R", "G", "M", "P"], difficulty: 2 },
    { type: "saptak", name: "Taar Sa descent", swaras: [TAAR, "N", "D", "P", "M"], difficulty: 2 },
    { type: "speed", name: "Fast skip S–R–G", swaras: ["S", "R", "S", "G", "R", "S"], difficulty: 3 },
    { type: "speed", name: "Fast skip M–P–D", swaras: ["M", "P", "M", "D", "P", "M"], difficulty: 3 },
    { type: "speed", name: "Sargam sprint", swaras: ["S", "R", "G", "M", "P", "D", "N", TAAR, "N", "D", "P", "M", "G", "R", "S"], difficulty: 3 },
  ];
  bilExtraTypes.forEach((e) => {
    add(
      {
        thaat: "Bilawal",
        type: e.type,
        name: e.name,
        swaras: e.swaras,
        notation: e.swaras.join(" "),
        difficulty: e.difficulty,
      },
      2
    );
  });
}

// ── Batch 3: 150 advanced (30 ragas × 5) ──
async function generateBatch3() {
  const { RAGAS } = await import(pathToFileURL(join(ROOT, "scripts", "raga-data.mjs")).href);

  for (const raga of RAGAS) {
    const thaat = raga.thaat;
    const candidates = [];

    for (const block of raga.alankars || []) {
      block.split("|").forEach((seg) => {
        const sw = parseSwaras(seg);
        if (sw.length >= 2 && sw.length <= 12) candidates.push({ sw, type: "raga-cell", label: seg.trim() });
      });
    }

    const pakadParts = (raga.pakad || "").split(/[—–-]/).map((s) => parseSwaras(s)).filter((a) => a.length >= 2);
    pakadParts.forEach((sw) => candidates.push({ sw, type: "pakad", label: sw.join(" ") }));

    const arohaSw = parseSwaras(raga.aroha || "");
    if (arohaSw.length >= 4) {
      candidates.push({ sw: arohaSw.slice(0, 6), type: "aroha", label: "aroha opening" });
      candidates.push({ sw: arohaSw.slice(-5), type: "aroha", label: "aroha peak" });
    }

    const avarohaSw = parseSwaras(raga.avaroha || "");
    if (avarohaSw.length >= 4) {
      candidates.push({ sw: avarohaSw.slice(0, 5), type: "avaroha", label: "avaroha opening" });
    }

    const sargamSw = parseSwaras(raga.sargam || "");
    if (sargamSw.length >= 6) {
      candidates.push({ sw: sargamSw.slice(0, 8), type: "sargam", label: "sargam phrase" });
    }

    const seen = new Set();
    const unique = [];
    for (const c of candidates) {
      const key = c.sw.join("-");
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(c);
    }

    while (unique.length < 5 && arohaSw.length >= 3) {
      const start = unique.length % Math.max(1, arohaSw.length - 2);
      const sw = arohaSw.slice(start, start + 3);
      const key = sw.join("-");
      if (!seen.has(key)) {
        seen.add(key);
        unique.push({ sw, type: "aroha", label: `cell from ${start}` });
      } else break;
    }

    unique.slice(0, 5).forEach((c, i) => {
      add(
        {
          thaat,
          raga: raga.name,
          type: c.type,
          name: `${raga.name} ${c.label || c.type} ${i + 1}`,
          swaras: c.sw,
          notation: c.sw.join(" "),
          difficulty: 3,
        },
        3
      );
    });
  }
}

function splitByBatch(all) {
  return {
    basic: all.filter((p) => p.id.startsWith("A")),
    intermediate: all.filter((p) => p.id.startsWith("B")),
    advanced: all.filter((p) => p.id.startsWith("C")),
  };
}

generateBatch1();
generateBatch2();
await generateBatch3();

const { basic, intermediate, advanced } = splitByBatch(patterns);
const manifest = {
  version: 2,
  generated: new Date().toISOString().slice(0, 10),
  totals: {
    basic: basic.length,
    intermediate: intermediate.length,
    advanced: advanced.length,
    all: patterns.length,
  },
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "basic.json"), JSON.stringify({ version: 1, patterns: basic }, null, 2) + "\n");
writeFileSync(join(OUT_DIR, "intermediate.json"), JSON.stringify({ version: 1, patterns: intermediate }, null, 2) + "\n");
writeFileSync(join(OUT_DIR, "advanced.json"), JSON.stringify({ version: 1, patterns: advanced }, null, 2) + "\n");
writeFileSync(join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

console.log(`Alankar library: ${patterns.length} total`);
console.log(`  basic: ${basic.length} → basic.json`);
console.log(`  intermediate: ${intermediate.length} → intermediate.json`);
console.log(`  advanced: ${advanced.length} → advanced.json`);
