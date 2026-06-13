"use client";

import { PARTS, getChaptersByPart, partProgress } from "@/lib/content";
import { loadProgress } from "@/lib/storage";
import { migrateProgressKeys } from "@/lib/content/migration.js";

export default function PartExams() {
  const progress = loadProgress(migrateProgressKeys);

  return (
    <div className="card">
      <div className="section-label">Part exams (70% to pass)</div>
      {PARTS.map((p) => {
        const { done, total, pct } = partProgress(p.id, progress);
        const pass = pct >= 70;
        return (
          <div key={p.id} className="ref-item">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>{p.icon} Part {p.number} — {p.name}</span>
              <span className={`tag ${pass ? "" : "tag-muted"}`}>{pct}% {pass ? "✓" : ""}</span>
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              {done}/{total} chapters · {getChaptersByPart(p.id).filter((c) => c.quiz?.length).length} quizzes
            </div>
          </div>
        );
      })}
    </div>
  );
}
