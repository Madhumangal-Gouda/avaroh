"use client";

import { getOrnament } from "@/lib/ornaments/index.js";

/** @param {{ ornamentId?: string }} props */
export default function OrnamentDrill({ ornamentId = "meend" }) {
  const o = getOrnament(ornamentId);
  if (!o) return null;

  return (
    <div className="card ornament-drill">
      <div className="section-label">Ornament drill — {o.name}</div>
      <p className="swaralipi" style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>{o.phrase}</p>
      <p style={{ fontSize: "0.82rem", color: "var(--text-soft)" }}>{o.tip}</p>
      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
        Practice slowly with tanpura · optional: Studio → Pitch Lab for glide accuracy
      </p>
    </div>
  );
}
