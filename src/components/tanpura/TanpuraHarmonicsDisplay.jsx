"use client";

import { useEffect, useRef, useState } from "react";
import { extractHarmonics } from "@/lib/tanpuraAnalysis";

/**
 * Harmonic series bars (H1–H8) from tanpura analyser.
 */
export default function TanpuraHarmonicsDisplay({
  analyser,
  active,
  fundamentalHz,
  open = false,
  onToggle,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const [harmonics, setHarmonics] = useState([]);

  useEffect(() => {
    if (!active || !analyser || !open) {
      setHarmonics([]);
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const freqData = new Uint8Array(analyser.frequencyBinCount);
    const sampleRate = analyser.context.sampleRate;

    const draw = () => {
      analyser.getByteFrequencyData(freqData);
      const hs = extractHarmonics(freqData, sampleRate, analyser.fftSize, fundamentalHz, 8);
      setHarmonics(hs);

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "rgba(12, 10, 9, 0.88)";
      ctx.fillRect(0, 0, w, h);

      const barW = (w - 16) / hs.length;
      hs.forEach((item, i) => {
        const barH = item.norm * (h - 28);
        const x = 8 + i * barW;
        const y = h - 18 - barH;
        const grad = ctx.createLinearGradient(0, y, 0, h - 18);
        grad.addColorStop(0, "#e8b84a");
        grad.addColorStop(1, "#8b4518");
        ctx.fillStyle = grad;
        ctx.fillRect(x + 2, y, barW - 4, barH);
        ctx.fillStyle = "rgba(200, 146, 42, 0.6)";
        ctx.font = "9px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`H${item.n}`, x + barW / 2, h - 6);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [analyser, active, fundamentalHz, open]);

  const canvasReady = active && analyser;

  return (
    <div className="tanpura-harmonics-panel">
      <div className="tanpura-vis-head">
        <span className="section-label">Harmonics · Sa {Math.round(fundamentalHz)} Hz</span>
        <button
          type="button"
          className="tanpura-vis-toggle"
          aria-expanded={open}
          onClick={onToggle}
        >
          {open ? "Hide" : "Show"}
        </button>
      </div>
      {open && (
        canvasReady ? (
          <>
            <canvas ref={canvasRef} className="tanpura-analyser-canvas" width={320} height={100} />
            {harmonics.length > 0 && (
              <p className="tanpura-harmonics-hint">
                Jawari adds energy in upper partials — richer buzz shows taller H2–H5 bars.
              </p>
            )}
          </>
        ) : (
          <p className="tanpura-vis-placeholder">Start tanpura to view harmonics</p>
        )
      )}
    </div>
  );
}
