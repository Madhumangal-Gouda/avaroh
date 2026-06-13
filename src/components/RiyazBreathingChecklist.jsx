"use client";

import { useState } from "react";
import {
  DAILY_BREATHING_CHECKLIST,
  loadBreathingChecklistState,
  toggleBreathingChecklistItem,
} from "@/lib/breathing/index.js";

export default function RiyazBreathingChecklist() {
  const [state, setState] = useState(() => loadBreathingChecklistState());

  const toggle = (id) => {
    const next = toggleBreathingChecklistItem(id, !state.checked[id]);
    setState({ ...next });
  };

  const done = DAILY_BREATHING_CHECKLIST.filter((i) => state.checked[i.id]).length;
  const total = DAILY_BREATHING_CHECKLIST.length;

  return (
    <div className="card breathing-checklist">
      <h2 className="card-title">Pre-riyaz checklist</h2>
      <p className="card-sub" style={{ marginBottom: "0.75rem" }}>
        Ch 18 · {done}/{total} done today
      </p>
      <ul className="checklist">
        {DAILY_BREATHING_CHECKLIST.map((item) => (
          <li key={item.id}>
            <label className="checklist-row">
              <input
                type="checkbox"
                checked={!!state.checked[item.id]}
                onChange={() => toggle(item.id)}
              />
              <span>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
