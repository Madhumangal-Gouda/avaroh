"use client";

import { useState } from "react";
import { loadJSON, saveJSON } from "@/lib/storage";

const KEY = "sg_riyaz_planner";

function dayOfYear(d = new Date()) {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - start) / 86400000);
}

export default function RiyazPlanner() {
  const [log, setLog] = useState(() => loadJSON(KEY, {}));
  const today = dayOfYear();
  const year = new Date().getFullYear();

  const toggle = (day) => {
    const next = { ...log, [`${year}-${day}`]: !log[`${year}-${day}`] };
    setLog(next);
    saveJSON(KEY, next);
  };

  const done = Object.keys(log).filter((k) => k.startsWith(`${year}-`) && log[k]).length;

  return (
    <div className="card">
      <div className="section-label">{year} riyaz calendar · {done} days marked</div>
      <div className="planner-grid">
        {Array.from({ length: 365 }, (_, i) => i + 1).map((d) => (
          <button
            key={d}
            type="button"
            className={`planner-day ${log[`${year}-${d}`] ? "done" : ""} ${d === today ? "today" : ""}`}
            onClick={() => toggle(d)}
            title={`Day ${d}`}
          >
            {d % 30 === 0 ? d : ""}
          </button>
        ))}
      </div>
      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
        Tap to mark riyaz done · integrates with streak on Riyaz tab
      </p>
    </div>
  );
}
