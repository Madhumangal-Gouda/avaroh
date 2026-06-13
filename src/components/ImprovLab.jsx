"use client";

import { useState } from "react";
import { RAGA_PRESETS } from "@/lib/ragas/index.js";
import { TALA_PRESETS } from "@/lib/talas/index.js";
import CustomSelect from "@/components/ui/CustomSelect";

const PROMPTS = {
  alap: "5 min free alap — no tabla. Establish vadi. End on Sa.",
  "bol-alap": "Nom-tom or akar with internal Teentaal — feel sam without tabla.",
  sargam: "S R G M in barabar then dugun — land on Sam each avartan.",
  "bol-taan": "One bol taan phrase from bandish mukhda — return to sthayi.",
  taan: "Slow sapaat taan on P→S, then simple tihai ending on Sam.",
};

/** @param {{ mode?: string }} props */
export default function ImprovLab({ mode = "alap" }) {
  const [raga, setRaga] = useState("Yaman");
  const [tala, setTala] = useState("teentaal");
  const prompt = PROMPTS[mode] || PROMPTS.alap;

  return (
    <div className="card improv-lab">
      <div className="section-label">Improv Lab — {mode.replace("-", " ")}</div>
      <div className="raga-filters" style={{ marginBottom: "0.5rem" }}>
        <CustomSelect
          value={raga}
          onChange={setRaga}
          options={RAGA_PRESETS.slice(0, 12).map((p) => ({ value: p.raga, label: p.raga }))}
        />
        {mode !== "alap" && (
          <CustomSelect
            value={tala}
            onChange={setTala}
            options={TALA_PRESETS.filter((t) => t.hasAudio || t.id === "teentaal").map((t) => ({
              value: t.id,
              label: t.name,
            }))}
          />
        )}
      </div>
      <p style={{ fontSize: "0.88rem", marginBottom: "0.5rem" }}>
        <strong>Raga {raga}</strong>
        {mode !== "alap" && <> · <strong>{TALA_PRESETS.find((t) => t.id === tala)?.name}</strong></>}
      </p>
      <p className="callout" style={{ margin: 0 }}>{prompt}</p>
      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
        Record in Studio → Record tab · review same day
      </p>
    </div>
  );
}
