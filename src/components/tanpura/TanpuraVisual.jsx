"use client";

import { useEffect, useRef } from "react";

const STRING_X = { pa: 38, sa1: 46, sa2: 54, tar: 62 };

/**
 * 2D stylized tanpura with per-string vibration on pluck events.
 * @param {{ plucks: { stringId: string, at: number }[]; playing: boolean }} props
 */
export default function TanpuraVisual({ plucks = [], playing = false }) {
  const svgRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const strings = ["pa", "sa1", "sa2", "tar"].map((id) => svg.querySelector(`[data-string="${id}"]`));

    const animate = () => {
      const now = Date.now();
      const active = new Set();
      plucks.forEach(({ stringId, at }) => {
        const el = svg.querySelector(`[data-string="${stringId}"]`);
        if (!el) return;
        const age = (now - at) / 1000;
        if (age > 2.5) return;
        active.add(stringId);
        const amp = Math.exp(-age * 1.8) * 6;
        const phase = age * 28;
        const x = STRING_X[stringId] ?? 50;
        const offset = Math.sin(phase) * amp;
        el.setAttribute("d", `M ${x + offset} 28 L ${x + offset * 0.3} 118`);
      });

      ["pa", "sa1", "sa2", "tar"].forEach((id) => {
        if (active.has(id)) return;
        const el = svg.querySelector(`[data-string="${id}"]`);
        const x = STRING_X[id];
        if (el) el.setAttribute("d", `M ${x} 28 L ${x} 118`);
      });

      if (playing) {
        const glow = svg.querySelector(".tanpura-body-glow");
        if (glow) {
          const pulse = 0.35 + Math.sin(now / 800) * 0.08;
          glow.setAttribute("opacity", String(pulse));
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [plucks, playing]);

  return (
    <div className="tanpura-visual-wrap">
      <div className="tanpura-visual-glow" aria-hidden="true" />
      <svg ref={svgRef} viewBox="0 0 100 130" className="tanpura-visual-svg" aria-label="Tanpura illustration">
        <defs>
          <linearGradient id="tanpuraWood" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5c2e18" />
            <stop offset="45%" stopColor="#8b4518" />
            <stop offset="100%" stopColor="#3d1f12" />
          </linearGradient>
          <linearGradient id="tanpuraNeck" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6b3a22" />
            <stop offset="100%" stopColor="#2a140c" />
          </linearGradient>
        </defs>
        <ellipse className="tanpura-body-glow" cx="50" cy="95" rx="32" ry="18" fill="rgba(200,146,42,0.15)" />
        <path
          d="M 28 95 Q 50 118 72 95 Q 68 78 50 72 Q 32 78 28 95 Z"
          fill="url(#tanpuraWood)"
          stroke="rgba(200,146,42,0.25)"
          strokeWidth="0.5"
        />
        <rect x="44" y="8" width="12" height="68" rx="3" fill="url(#tanpuraNeck)" />
        <rect x="42" y="22" width="16" height="3" rx="1" fill="#c8922a" opacity="0.7" />
        <rect x="41" y="38" width="18" height="4" rx="1" fill="#f5e6c8" opacity="0.85" />
        {["pa", "sa1", "sa2", "tar"].map((id) => (
          <path
            key={id}
            data-string={id}
            d={`M ${STRING_X[id]} 28 L ${STRING_X[id]} 118`}
            stroke={id === "tar" ? "#d4762c" : "#c8922a"}
            strokeWidth={id === "pa" ? 0.9 : 0.65}
            strokeLinecap="round"
            opacity="0.95"
          />
        ))}
        <text x="50" y="126" textAnchor="middle" className="tanpura-visual-label">
          {playing ? "Resonating" : "Ready"}
        </text>
      </svg>
    </div>
  );
}
