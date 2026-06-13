/**
 * Generate palta (paltaa) pattern library — grouped by thaat.
 * Run: node scripts/generate-palte.mjs
 */
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const SHUDDHA = ["S", "R", "G", "M", "P", "D", "N", "Ṡ"];

/** Build classic ascending palta cells: X Y Z Y X sliding window of 5 */
function ascendingPalta(notes) {
  const cells = [];
  const swaras = [];
  for (let i = 0; i < notes.length - 2; i++) {
    const cell = [notes[i], notes[i + 1], notes[i + 2], notes[i + 1], notes[i]];
    cells.push(cell.join(" "));
    swaras.push(...cell);
  }
  return { cells, swaras };
}

/** Descending palta on avaroha segment */
function descendingPalta(notes) {
  const rev = [...notes].reverse();
  return ascendingPalta(rev);
}

/** @type {object[]} */
const patterns = [];
let n = 1;

function add(entry) {
  patterns.push({ id: `P${String(n++).padStart(3, "0")}`, ...entry });
}

const bilawalUp = ascendingPalta(SHUDDHA.slice(0, 7));
add({
  thaat: "Bilawal",
  raga: null,
  difficulty: 1,
  type: "ascending",
  name: "Bilawal ascending palta",
  notation: bilawalUp.cells.join(" | "),
  cells: bilawalUp.cells,
  swaras: bilawalUp.swaras,
});

const bilawalDown = descendingPalta(SHUDDHA.slice(0, 8));
add({
  thaat: "Bilawal",
  raga: null,
  difficulty: 1,
  type: "descending",
  name: "Bilawal descending palta",
  notation: bilawalDown.cells.join(" | "),
  cells: bilawalDown.cells,
  swaras: bilawalDown.swaras,
});

const kalyanNotes = ["S", "R", "G", "M'", "P", "D", "N", "Ṡ"];
const kalyanUp = ascendingPalta(kalyanNotes.slice(0, 7));
add({
  thaat: "Kalyan",
  raga: "Yaman",
  difficulty: 2,
  type: "ascending",
  name: "Kalyan / Yaman palta",
  notation: kalyanUp.cells.join(" | "),
  cells: kalyanUp.cells,
  swaras: kalyanUp.swaras,
});

const bhairavNotes = ["S", "r", "G", "M", "P", "d", "N", "Ṡ"];
const bhairavUp = ascendingPalta(bhairavNotes.slice(0, 7));
add({
  thaat: "Bhairav",
  raga: "Bhairav",
  difficulty: 2,
  type: "ascending",
  name: "Bhairav palta",
  notation: bhairavUp.cells.join(" | "),
  cells: bhairavUp.cells,
  swaras: bhairavUp.swaras,
});

const kafiNotes = ["S", "R", "g", "M", "P", "D", "n", "Ṡ"];
const kafiUp = ascendingPalta(kafiNotes.slice(0, 7));
add({
  thaat: "Kafi",
  raga: "Bhairavi",
  difficulty: 2,
  type: "ascending",
  name: "Kafi palta",
  notation: kafiUp.cells.join(" | "),
  cells: kafiUp.cells,
  swaras: kafiUp.swaras,
});

const asavariNotes = ["S", "R", "g", "M", "P", "d", "n", "Ṡ"];
const asavariUp = ascendingPalta(asavariNotes.slice(0, 7));
add({
  thaat: "Asavari",
  raga: "Asavari",
  difficulty: 2,
  type: "ascending",
  name: "Asavari palta",
  notation: asavariUp.cells.join(" | "),
  cells: asavariUp.cells,
  swaras: asavariUp.swaras,
});

/** Short 3-note speed drills */
const drills = [
  { name: "Sa center drill", swaras: ["S", "R", "S", "G", "S", "R", "S"], thaat: "Bilawal", difficulty: 1 },
  { name: "Re–Ga pivot", swaras: ["R", "G", "R", "G", "M", "G", "R"], thaat: "Bilawal", difficulty: 1 },
  { name: "Ma–Pa pivot", swaras: ["M", "P", "M", "P", "D", "P", "M"], thaat: "Bilawal", difficulty: 1 },
  { name: "Upper reach", swaras: ["P", "D", "P", "N", "P", "D", "N", "Ṡ", "N", "D", "P"], thaat: "Bilawal", difficulty: 2 },
  { name: "Yaman Ni touch", swaras: ["N", "Ṡ", "N", "D", "N", "Ṡ", "N"], thaat: "Kalyan", raga: "Yaman", difficulty: 2 },
  { name: "Bhairav Re oscillation", swaras: ["r", "G", "r", "S", "r", "G", "M"], thaat: "Bhairav", raga: "Bhairav", difficulty: 2 },
];

drills.forEach((d) => {
  add({
    thaat: d.thaat,
    raga: d.raga || null,
    difficulty: d.difficulty,
    type: "drill",
    name: d.name,
    notation: d.swaras.join(" "),
    cells: [d.swaras.join(" ")],
    swaras: d.swaras,
  });
});

/** Mirror patterns — reverse each bilawal cell */
bilawalUp.cells.slice(0, 3).forEach((cell, i) => {
  const parts = cell.split(" ");
  const rev = [...parts].reverse();
  add({
    thaat: "Bilawal",
    raga: null,
    difficulty: 2,
    type: "mirror",
    name: `Bilawal mirror ${i + 1}`,
    notation: rev.join(" "),
    cells: [rev.join(" ")],
    swaras: rev,
  });
});

while (patterns.length < 24) {
  const i = patterns.length % 5;
  const seg = SHUDDHA.slice(i, i + 4);
  const sw = [...seg, ...seg.slice(1).reverse()];
  add({
    thaat: "Bilawal",
    raga: null,
    difficulty: patterns.length > 20 ? 3 : 2,
    type: "variation",
    name: `Bilawal variation ${patterns.length}`,
    notation: sw.join(" "),
    cells: [sw.join(" ")],
    swaras: sw,
  });
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(ROOT, "src", "content", "palte");
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "basic.json"),
  JSON.stringify({ version: 1, patterns }, null, 2) + "\n"
);
console.log(`Wrote ${patterns.length} palte patterns`);
