"use client";

import { useState } from "react";
import { loadJSON, saveJSON } from "@/lib/storage";

const KEY = "sg_monthly_goals";

export default function MonthlyGoals() {
  const [goals, setGoals] = useState(() => loadJSON(KEY, { raga: "", tala: "", ornament: "" }));

  const save = (patch) => {
    const next = { ...goals, ...patch };
    setGoals(next);
    saveJSON(KEY, next);
  };

  return (
    <div className="card">
      <div className="section-label">This month&apos;s goals</div>
      <label className="field">
        <span>Raga focus</span>
        <input className="input" value={goals.raga} onChange={(e) => save({ raga: e.target.value })} placeholder="e.g. Yaman" />
      </label>
      <label className="field">
        <span>Tala focus</span>
        <input className="input" value={goals.tala} onChange={(e) => save({ tala: e.target.value })} placeholder="e.g. Teentaal" />
      </label>
      <label className="field">
        <span>Ornament focus</span>
        <input className="input" value={goals.ornament} onChange={(e) => save({ ornament: e.target.value })} placeholder="e.g. Meend" />
      </label>
    </div>
  );
}
