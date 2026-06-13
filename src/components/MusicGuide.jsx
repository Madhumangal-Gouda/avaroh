"use client";

import { useState } from "react";
import {
  CONCEPTS,
  GUIDE_TABS,
  getRagaReferences,
  getTaalReferences,
  NOTATION_SYMBOLS,
  LIBRARY_MASTERS,
  searchGlossary,
} from "@/lib/reference";
import ThaatChart from "@/components/content/ThaatChart";
import NotationSymbolChart from "@/components/content/NotationSymbolChart";
import RagaLibrary from "@/components/RagaLibrary";
import TalaLibrary from "@/components/TalaLibrary";
import OrnamentReference from "@/components/content/OrnamentReference";
import GayakiComparisonTable from "@/components/content/GayakiComparisonTable";
import GharanaComparisonTable from "@/components/content/GharanaComparisonTable";
import InstrumentsIndex from "@/components/content/InstrumentsIndex";

export default function MusicGuide() {
  const [tab, setTab] = useState("concepts");
  const [librarySection, setLibrarySection] = useState("ragas");
  const [glossaryQuery, setGlossaryQuery] = useState("");

  const glossaryResults = searchGlossary(glossaryQuery);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Music Guide</h1>
        <p className="page-desc">
          Reference, library, glossary — thaat, raga, tala, and when to use them in riyaz.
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
                <p style={{ fontSize: "0.82rem" }}>Examples: {c.examples.join(" · ")}</p>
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
                <p style={{ fontSize: "0.82rem", marginTop: "0.35rem" }}>Practice order: {c.practiceOrder}</p>
              )}
              {c.tip && (
                <p style={{ fontSize: "0.82rem", marginTop: "0.35rem", color: "var(--gold)" }}>💡 {c.tip}</p>
              )}
              {c.practice && (
                <p style={{ fontSize: "0.82rem", marginTop: "0.35rem", color: "var(--gold)" }}>💡 {c.practice}</p>
              )}
            </div>
          ))}
          <div style={{ marginTop: "1.5rem" }}>
            <p className="section-label">Notation symbols (Bhatkhande)</p>
            <NotationSymbolChart symbols={NOTATION_SYMBOLS} />
          </div>
        </div>
      )}

      {tab === "library" && (
        <>
          <div className="guide-library-tabs">
            {["ragas", "talas", "ornaments", "gayaki", "gharanas", "instruments", "masters"].map((s) => (
              <button
                key={s}
                type="button"
                className={`section-tab ${librarySection === s ? "active" : ""}`}
                onClick={() => setLibrarySection(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          {librarySection === "ragas" && (
            <div className="card">
              <p className="section-label">Raga Library (Part V · Ch 29–58)</p>
              <RagaLibrary />
              <div style={{ marginTop: "1.5rem" }}>
                <p className="section-label">Thaat reference</p>
                <ThaatChart />
              </div>
            </div>
          )}
          {librarySection === "talas" && (
            <div className="card">
              <p className="section-label">Tala Library (Part VI · Ch 59–70)</p>
              <TalaLibrary />
            </div>
          )}
          {librarySection === "ornaments" && (
            <div className="card">
              <p className="section-label">Ornamentation (Part VII · Ch 71–79)</p>
              <OrnamentReference />
            </div>
          )}
          {librarySection === "gayaki" && (
            <div className="card">
              <p className="section-label">Gayaki forms (Part VIII · Ch 80–87)</p>
              <GayakiComparisonTable />
            </div>
          )}
          {librarySection === "gharanas" && (
            <div className="card">
              <p className="section-label">Gharanas (Part XI · Ch 101–108)</p>
              <GharanaComparisonTable />
            </div>
          )}
          {librarySection === "instruments" && (
            <div className="card">
              <p className="section-label">Instruments (Part X · Ch 93–100)</p>
              <InstrumentsIndex />
            </div>
          )}
          {librarySection === "masters" && (
            <div className="card">
              <p className="section-label">Great Masters (Part XII · Ch 109–118)</p>
              {LIBRARY_MASTERS.map((m) => (
                <div key={m.name} className="ref-item">
                  <div className="ref-title">{m.name}</div>
                  <div className="ref-meta">
                    <span className="tag tag-muted">{m.gharana}</span>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{m.era}</span>
                  </div>
                  <div className="ref-note">{m.note}</div>
                </div>
              ))}
            </div>
          )}
        </>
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

      {tab === "glossary" && (
        <div className="card">
          <div className="search-input-wrap">
            <span className="search-input-icon" aria-hidden="true">⌕</span>
            <input
              className="input search-input"
              placeholder="Search glossary — raga, tala, swara…"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              aria-label="Search glossary"
            />
          </div>
          {glossaryResults.map((t) => (
            <div key={t.term} className="ref-item">
              <div className="ref-title">
                {t.term}
                {t.devanagari && (
                  <span className="devanagari" style={{ color: "var(--text-muted)", fontWeight: 400, marginLeft: "0.35rem" }}>
                    {t.devanagari}
                  </span>
                )}
              </div>
              <div className="ref-note">{t.definition}</div>
            </div>
          ))}
          {glossaryResults.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">📖</div>
              <p>No matching terms. Try &ldquo;raga&rdquo;, &ldquo;meend&rdquo;, or &ldquo;teentaal&rdquo;.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
