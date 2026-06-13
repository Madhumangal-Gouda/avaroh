"use client";

/**
 * Collapsible glass panel with Show/Hide toggle (Tanpura Studio sections).
 */
export default function TanpuraSection({
  title,
  open,
  onToggle,
  summary,
  children,
  className = "",
}) {
  return (
    <div className={`glass-panel tanpura-panel tanpura-section ${className}`.trim()}>
      <div className="tanpura-vis-head">
        <div className="tanpura-section-heading">
          <span className="section-label">{title}</span>
          {!open && summary ? (
            <span className="tanpura-section-summary">{summary}</span>
          ) : null}
        </div>
        <button
          type="button"
          className="tanpura-vis-toggle"
          aria-expanded={open}
          onClick={onToggle}
        >
          {open ? "Hide" : "Show"}
        </button>
      </div>
      {open ? <div className="tanpura-section-body">{children}</div> : null}
    </div>
  );
}
