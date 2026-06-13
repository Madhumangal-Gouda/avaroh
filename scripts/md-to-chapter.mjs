/**
 * Convert a simple Markdown manuscript file to chapter JSON.
 * Usage: node scripts/md-to-chapter.mjs <input.md> <output.json>
 */
import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error("Missing YAML frontmatter (--- ... ---)");
  const meta = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^(\w+):\s*(.+)$/);
    if (m) meta[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return { meta, body: match[2].trim() };
}

function mdToSections(body) {
  const sections = [];
  const parts = body.split(/^## /m).filter(Boolean);
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const title = nl === -1 ? "Section" : part.slice(0, nl).trim();
    const content = nl === -1 ? part.trim() : part.slice(nl + 1).trim();
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "main";
    sections.push({ id, title, content });
  }
  if (sections.length === 0) {
    sections.push({ id: "main", title: "Lesson", content: body });
  }
  return sections;
}

const input = process.argv[2];
const output = process.argv[3];
if (!input || !output) {
  console.error("Usage: node scripts/md-to-chapter.mjs <input.md> <output.json>");
  process.exit(1);
}

const raw = readFileSync(join(ROOT, input), "utf8");
const { meta, body } = parseFrontmatter(raw);
const sections = mdToSections(body);

const chapter = {
  id: meta.id,
  partId: meta.partId,
  number: meta.number ? Number(meta.number) : undefined,
  type: meta.type || "lesson",
  title: meta.title,
  duration: meta.duration || "15 min",
  icon: meta.icon || "📖",
  tags: meta.tags ? meta.tags.split(",").map((t) => t.trim()) : [],
  sections,
  quiz: [],
  ragaMeta: null,
  listening: [],
};

writeFileSync(join(ROOT, output), JSON.stringify(chapter, null, 2) + "\n", "utf8");
console.log(`Wrote ${output} (${sections.length} sections)`);
