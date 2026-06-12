"use client";

import { useState } from "react";
import { CONCEPTS, GUIDE_TABS, getRagaReferences, getTaalReferences } from "@/lib/musicGuide";

export default function MusicGuide() {
  const [tab, setTab] = useState("concepts");

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Music Guide</h1>
        <p className="page-desc">
          Reference songs, ragas, taals — and when to use thaat, alankar, laya in your riyaz.
        </p>
      </div>

      <div className="tabs">
        {GUIDE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "concepts" && (
        <div className="card">
          {Object.entries(CONCEPTS).map(([key, c]) => (
            <div key={key} className="concept-block">
              <h3>{c.title}</h3>
              <p>{c.summary}</p>
              <p><strong style={{ color: "var(--text)" }}>What:</strong> {c.what}</p>
              {c.whenToUse && (
                <>
                  <p style={{ marginTop: "0.5rem", color: "var(--text)", fontWeight: 500 }}>When / where to use:</p>
                  <ul>
                    {c.whenToUse.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              {c.whereNot && (
                <p style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--saffron)" }}>
                  ⚠ {c.whereNot}
                </p>
              )}
              {c.examples && (
                <p style={{ fontSize: "0.82rem" }}>
                  Examples: {c.examples.join(" · ")}
                </p>
              )}
              {c.thaats && (
                <div style={{ marginTop: "0.5rem" }}>
                  {c.thaats.map((th) => (
                    <div key={th.name} className="ref-item">
                      <span className="tag">{th.name}</span>
                      <span style={{ fontSize: "0.82rem", color: "var(--text-soft)", marginLeft: "0.5rem" }}>
                        {th.swaras} → {th.ragas}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {c.practiceOrder && (
                <p style={{ fontSize: "0.82rem", marginTop: "0.35rem" }}>
                  Practice order: {c.practiceOrder}
                </p>
              )}
              {c.practice && (
                <p style={{ fontSize: "0.82rem", marginTop: "0.35rem", color: "var(--gold)" }}>
                  💡 {c.practice}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "ragas" && (
        <div>
          {getRagaReferences().map((group) => (
            <div key={group.raga} className="card" style={{ marginBottom: "0.85rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.75rem" }}>
                <span className="tag">Raga {group.raga}</span>
                <span className="tag tag-muted">Thaat {group.thaat}</span>
                <span className="tag tag-muted">{group.taal}</span>
              </div>
              {group.items.map((item, i) => (
                <div key={i} className="ref-item">
                  <div className="ref-title">{item.title}</div>
                  <div className="ref-meta">
                    <span className="tag tag-muted">{item.type}</span>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.artist}</span>
                  </div>
                  <div className="ref-note">{item.note}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === "taals" && (
        <div>
          {getTaalReferences().map((group) => (
            <div key={group.taal} className="card" style={{ marginBottom: "0.85rem" }}>
              <div style={{ marginBottom: "0.75rem" }}>
                <span className="tag">{group.taal}</span>
              </div>
              {group.items.map((item, i) => (
                <div key={i} className="ref-item">
                  <div className="ref-title">{item.title}</div>
                  <div className="ref-meta">
                    <span className="tag tag-muted">{item.type}</span>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.artist}</span>
                  </div>
                  <div className="ref-note">{item.note}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
