"use client";

import { useMemo, useState } from "react";
import CustomSelect from "@/components/ui/CustomSelect";
import RagaCard from "@/components/content/RagaCard";
import {
  RAGA_PRESETS,
  RAGA_THAATS,
  RAGA_TIMES,
  RAGA_MOODS,
} from "@/lib/ragas/index.js";

export default function RagaLibrary({ onOpenChapter }) {
  const [thaat, setThaat] = useState("");
  const [time, setTime] = useState("");
  const [mood, setMood] = useState("");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RAGA_PRESETS.filter((p) => {
      if (thaat && p.thaat !== thaat) return false;
      if (time && !p.time.toLowerCase().includes(time.toLowerCase())) return false;
      if (mood && !p.mood.toLowerCase().includes(mood.toLowerCase())) return false;
      if (q && !p.raga.toLowerCase().includes(q) && !p.thaat.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [thaat, time, mood, query]);

  return (
    <div>
      <div className="raga-filters">
        <input
          className="input"
          placeholder="Search raga…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <CustomSelect
          value={thaat}
          onChange={setThaat}
          placeholder="All thaats"
          options={[
            { value: "", label: "All thaats" },
            ...RAGA_THAATS.map((t) => ({ value: t, label: t })),
          ]}
        />
        <CustomSelect
          value={time}
          onChange={setTime}
          placeholder="All times"
          options={[
            { value: "", label: "All times" },
            ...RAGA_TIMES.map((t) => ({ value: t, label: t })),
          ]}
        />
        <CustomSelect
          value={mood}
          onChange={setMood}
          placeholder="All moods"
          options={[
            { value: "", label: "All moods" },
            ...RAGA_MOODS.map((m) => ({ value: m, label: m })),
          ]}
        />
      </div>
      <p className="section-label" style={{ marginTop: "0.75rem" }}>
        {filtered.length} raga{filtered.length !== 1 ? "s" : ""}
      </p>
      {filtered.length === 0 ? (
        <p className="empty-state">No ragas match these filters.</p>
      ) : (
        filtered.map((p) => (
          <div key={p.raga} className="card" style={{ marginBottom: "0.75rem" }}>
            <RagaCard name={p.raga} />
            <div style={{ marginTop: "0.5rem", display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              <span className="tag tag-muted">{p.mood}</span>
              <span className="tag tag-muted">{p.season}</span>
            </div>
            {onOpenChapter && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginTop: "0.65rem" }}
                onClick={() => onOpenChapter(p.chapterId)}
              >
                Open chapter
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
