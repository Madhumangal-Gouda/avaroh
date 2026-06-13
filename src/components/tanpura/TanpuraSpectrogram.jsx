"use client";

import { useEffect, useRef } from "react";
import { spectrogramColor, freqToSpectrogramX } from "@/lib/tanpuraAnalysis";

const MIN_HZ = 80;
const MAX_HZ = 900;
const HISTORY_COLS = 120;

/**
 * Scrolling frequency spectrogram from tanpura analyser.
 */
export default function TanpuraSpectrogram({ analyser, active, open = false, onToggle }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const historyRef = useRef([]);

  useEffect(() => {
    if (!active || !analyser || !open) {
      historyRef.current = [];
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const freqData = new Uint8Array(analyser.frequencyBinCount);
    const sampleRate = analyser.context.sampleRate;
    const binWidth = sampleRate / analyser.fftSize;

    const draw = () => {
      analyser.getByteFrequencyData(freqData);

      const column = new Float32Array(HISTORY_COLS);
      for (let x = 0; x < HISTORY_COLS; x++) {
        const freq = MIN_HZ * Math.pow(MAX_HZ / MIN_HZ, x / (HISTORY_COLS - 1));
        const bin = Math.round(freq / binWidth);
        column[x] = bin < freqData.length ? freqData[bin] / 255 : 0;
      }

      historyRef.current.push(column);
      if (historyRef.current.length > canvas.width) {
        historyRef.current = historyRef.current.slice(-canvas.width);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "rgba(8, 6, 5, 0.95)";
      ctx.fillRect(0, 0, w, h);

      const hist = historyRef.current;
      hist.forEach((col, timeIdx) => {
        const px = w - hist.length + timeIdx;
        for (let i = 0; i < col.length; i++) {
          const intensity = col[i];
          if (intensity < 0.08) continue;
          const y0 = (i / col.length) * h;
          const y1 = ((i + 1) / col.length) * h;
          ctx.fillStyle = spectrogramColor(intensity);
          ctx.fillRect(px, y0, 1, Math.max(1, y1 - y0));
        }
      });

      ctx.fillStyle = "rgba(200, 146, 42, 0.35)";
      ctx.font = "8px monospace";
      [100, 200, 400, 800].forEach((hz) => {
        const x = freqToSpectrogramX(hz, w, MIN_HZ, MAX_HZ);
        ctx.fillRect(x, 0, 1, h);
        ctx.fillText(`${hz}`, x + 2, 10);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      historyRef.current = [];
    };
  }, [analyser, active, open]);

  const canvasReady = active && analyser;

  return (
    <div className="tanpura-spectrogram-panel">
      <div className="tanpura-vis-head">
        <span className="section-label">Spectrogram · 80–900 Hz</span>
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
          <canvas
            ref={canvasRef}
            className="tanpura-analyser-canvas tanpura-spectrogram-canvas"
            width={320}
            height={96}
          />
        ) : (
          <p className="tanpura-vis-placeholder">Start tanpura to view spectrogram</p>
        )
      )}
    </div>
  );
}
