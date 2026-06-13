"use client";

import { useMemo, useState } from "react";
import CustomSelect from "@/components/ui/CustomSelect";
import TalaBeatChart from "@/components/content/TalaBeatChart";
import { TALA_PRESETS, TALA_GENRES } from "@/lib/talas/index.js";

export default function TalaLibrary() {
  const [genre, setGenre] = useState("");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TALA_PRESETS.filter((p) => {
      if (genre && !p.genre.toLowerCase().includes(genre.toLowerCase())) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.id.includes(q)) return false;
      return true;
    });
  }, [genre, query]);

  return (
    <div>
      <div className="raga-filters">
        <input className="input" placeholder="Search tala…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <CustomSelect
          value={genre}
          onChange={setGenre}
          placeholder="All genres"
          options={[
            { value: "", label: "All genres" },
            ...TALA_GENRES.map((g) => ({ value: g, label: g })),
          ]}
        />
      </div>
      <p className="section-label" style={{ marginTop: "0.75rem" }}>
        {filtered.length} tala{filtered.length !== 1 ? "s" : ""}
      </p>
      {filtered.map((p) => (
        <div key={p.id} className="card" style={{ marginBottom: "0.75rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.5rem" }}>
            <span className="tag">{p.name}</span>
            <span className="tag tag-muted">{p.matras} matras</span>
            <span className="tag tag-muted">{p.genre}</span>
          </div>
          <TalaBeatChart id={p.id} />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>{p.usage}</p>
        </div>
      ))}
    </div>
  );
}
