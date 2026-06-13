import conceptsData from "../../content/reference/concepts.json";
import referencesData from "../../content/reference/sample-references.json";
import notationSymbols from "../../content/reference/notation-symbols.json";
import libraryMasters from "../../content/reference/library-masters.json";
import glossarySeed from "../../content/reference/glossary-seed.json";

export const CONCEPTS = conceptsData;
export const SAMPLE_REFERENCES = referencesData;
export const NOTATION_SYMBOLS = notationSymbols.symbols;
export const LIBRARY_MASTERS = libraryMasters.masters;
export const GLOSSARY_TERMS = glossarySeed;

export const GUIDE_TABS = [
  { id: "concepts", label: "How to Use" },
  { id: "library", label: "Library" },
  { id: "ragas", label: "Ragas & Songs" },
  { id: "taals", label: "Taals & Songs" },
  { id: "glossary", label: "Glossary" },
];

export function getRagaReferences() {
  return SAMPLE_REFERENCES.filter((r) => r.category === "raga");
}

export function getTaalReferences() {
  return SAMPLE_REFERENCES.filter((r) => r.category === "taal");
}

export function searchGlossary(query) {
  const q = query.trim().toLowerCase();
  if (!q) return GLOSSARY_TERMS;
  return GLOSSARY_TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(q) ||
      t.definition.toLowerCase().includes(q) ||
      (t.devanagari && t.devanagari.includes(q))
  );
}
