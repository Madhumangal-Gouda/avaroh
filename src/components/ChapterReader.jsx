"use client";

import { useState } from "react";

/**
 * Renders chapter sections with tabs when multiple sections exist.
 * @param {{ sections: { id: string; title: string; content: string }[]; formatContent: (text: string) => React.ReactNode; partColor?: string }} props
 */
export default function ChapterReader({ sections, formatContent, partColor }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "main");
  const active = sections.find((s) => s.id === activeId) || sections[0];

  if (!active) return null;

  return (
    <>
      {sections.length > 1 && (
        <div className="section-tabs section-tabs-sticky" role="tablist" aria-label="Chapter sections">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              role="tab"
              aria-selected={section.id === activeId}
              className={`section-tab ${section.id === activeId ? "active" : ""}`}
              onClick={() => setActiveId(section.id)}
            >
              {section.title}
            </button>
          ))}
        </div>
      )}
      <div
        className="card lesson-body chapter-prose"
        style={partColor ? { "--part-color": partColor } : undefined}
      >
        {formatContent(active.content)}
      </div>
    </>
  );
}
