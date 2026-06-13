/**
 * Validate all chapter JSON files against chapter.schema.json
 * Usage: node scripts/validate-content.mjs
 */
import { readFileSync, readdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SCHEMA_PATH = join(ROOT, "src", "content", "schema", "chapter.schema.json");
const PARTS_PATH = join(ROOT, "src", "content", "parts", "parts.json");
const CHAPTERS_DIR = join(ROOT, "src", "content", "chapters");

const schema = JSON.parse(readFileSync(SCHEMA_PATH, "utf8"));
const parts = JSON.parse(readFileSync(PARTS_PATH, "utf8"));
const partIds = new Set(parts.map((p) => p.id));

const errors = [];
const warnings = [];
const seenIds = new Set();

function checkType(value, type) {
  if (type === "integer") return Number.isInteger(value);
  if (type === "array") return Array.isArray(value);
  if (type === "null") return value === null;
  if (Array.isArray(type)) return type.some((t) => checkType(value, t));
  if (type === "object") return value !== null && typeof value === "object" && !Array.isArray(value);
  return typeof value === type;
}

function validateAgainst(node, subSchema, path) {
  if (subSchema.type && !checkType(node, subSchema.type)) {
    errors.push(`${path}: expected type ${JSON.stringify(subSchema.type)}, got ${typeof node}`);
    return;
  }

  if (subSchema.enum && !subSchema.enum.includes(node)) {
    errors.push(`${path}: must be one of ${subSchema.enum.join(", ")}`);
  }

  if (subSchema.pattern && typeof node === "string" && !new RegExp(subSchema.pattern).test(node)) {
    errors.push(`${path}: does not match pattern ${subSchema.pattern}`);
  }

  if (subSchema.minLength && typeof node === "string" && node.length < subSchema.minLength) {
    errors.push(`${path}: minLength ${subSchema.minLength}`);
  }

  if (subSchema.minimum !== undefined && typeof node === "number" && node < subSchema.minimum) {
    errors.push(`${path}: minimum ${subSchema.minimum}`);
  }

  if (subSchema.minItems && Array.isArray(node) && node.length < subSchema.minItems) {
    errors.push(`${path}: minItems ${subSchema.minItems}`);
  }

  if (subSchema.type === "object" || (Array.isArray(subSchema.type) && subSchema.type.includes("object"))) {
    if (node && typeof node === "object" && !Array.isArray(node)) {
      for (const key of subSchema.required || []) {
        if (!(key in node)) errors.push(`${path}.${key}: required`);
      }
      if (subSchema.additionalProperties === false && subSchema.properties) {
        for (const key of Object.keys(node)) {
          if (!subSchema.properties[key]) errors.push(`${path}.${key}: unknown property`);
        }
      }
      for (const [key, propSchema] of Object.entries(subSchema.properties || {})) {
        if (key in node) validateAgainst(node[key], propSchema, `${path}.${key}`);
      }
    }
  }

  if (subSchema.type === "array" && Array.isArray(node) && subSchema.items) {
    node.forEach((item, i) => validateAgainst(item, subSchema.items, `${path}[${i}]`));
  }
}

function validateChapter(chapter, file) {
  validateAgainst(chapter, schema, file);

  if (seenIds.has(chapter.id)) errors.push(`${file}: duplicate chapter id ${chapter.id}`);
  seenIds.add(chapter.id);

  if (!partIds.has(chapter.partId)) {
    errors.push(`${file}: unknown partId ${chapter.partId}`);
  }

  if (chapter.quiz?.length) {
    chapter.quiz.forEach((q, i) => {
      if (q.correct < 0 || q.correct >= q.options.length) {
        errors.push(`${file}: quiz[${i}] correct index out of range`);
      }
    });
  }
}

if (!existsSync(CHAPTERS_DIR)) {
  console.error("No chapters directory — run: node scripts/export-lessons.mjs");
  process.exit(1);
}

const files = readdirSync(CHAPTERS_DIR).filter((f) => f.endsWith(".json") && f !== "manifest.json");
if (files.length === 0) {
  console.error("No chapter JSON files found.");
  process.exit(1);
}

for (const file of files) {
  const full = join(CHAPTERS_DIR, file);
  let chapter;
  try {
    chapter = JSON.parse(readFileSync(full, "utf8"));
  } catch (e) {
    errors.push(`${file}: invalid JSON — ${e.message}`);
    continue;
  }
  validateChapter(chapter, file);
}

const partsWithChapters = new Set();
for (const file of files) {
  const chapter = JSON.parse(readFileSync(join(CHAPTERS_DIR, file), "utf8"));
  partsWithChapters.add(chapter.partId);
}

for (const part of parts) {
  if (!partsWithChapters.has(part.id)) {
    warnings.push(`Part ${part.id} has no chapters yet (expected for empty parts)`);
  }
}

if (warnings.length) {
  console.warn("Warnings:");
  warnings.forEach((w) => console.warn("  ⚠", w));
}

if (errors.length) {
  console.error(`Validation failed (${errors.length} errors):`);
  errors.forEach((e) => console.error("  ✗", e));
  process.exit(1);
}

console.log(`✓ Validated ${files.length} chapters across ${partsWithChapters.size} parts`);
