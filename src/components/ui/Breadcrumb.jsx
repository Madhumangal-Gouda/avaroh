"use client";

export default function Breadcrumb({ items, onNavigate }) {
  if (!items?.length) return null;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={item.label} className="breadcrumb-segment">
            {i > 0 && <span className="breadcrumb-sep" aria-hidden="true">/</span>}
            {isLast || !item.action ? (
              <span className={`breadcrumb-item ${isLast ? "current" : ""}`}>{item.label}</span>
            ) : (
              <button type="button" className="breadcrumb-link" onClick={item.action}>
                {item.label}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}
