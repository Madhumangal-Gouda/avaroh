"use client";

import { useEffect } from "react";

export default function Toast({ message, type = "info", onDismiss }) {
  useEffect(() => {
    if (!message) return undefined;
    const t = setTimeout(() => onDismiss?.(), 3200);
    return () => clearTimeout(t);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      <div className={`toast toast-${type}`}>
        <span className="toast-icon">
          {type === "success" ? "✓" : type === "streak" ? "🔥" : "ℹ"}
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
