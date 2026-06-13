"use client";

import { useState } from "react";
import { RAGA_PRESETS } from "@/lib/ragas/index.js";
import CustomSelect from "@/components/ui/CustomSelect";

export default function WorksheetRaga() {
  const [raga, setRaga] = useState(RAGA_PRESETS[0]?.raga || "Yaman");
  const preset = RAGA_PRESETS.find((p) => p.raga === raga);

  return (
    <div className="card">
      <div className="section-label">Raga analysis worksheet</div>
      <CustomSelect
        value={raga}
        onChange={setRaga}
        className="worksheet-raga-select"
        options={RAGA_PRESETS.map((p) => ({ value: p.raga, label: p.raga }))}
      />
      {preset && (
        <div className="worksheet-blanks">
          <p><strong>Thaat:</strong> _______________ <span style={{ color: "var(--text-muted)" }}>({preset.thaat})</span></p>
          <p><strong>Aroha:</strong> _________________________________</p>
          <p><strong>Avaroha:</strong> _______________________________</p>
          <p><strong>Pakad:</strong> _________________________________</p>
          <p><strong>Vadi / Samvadi:</strong> _______ / _______</p>
          <p><strong>Time:</strong> _________________________________</p>
        </div>
      )}
      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
        Fill from memory first, then check Part V chapter or Library
      </p>
    </div>
  );
}
