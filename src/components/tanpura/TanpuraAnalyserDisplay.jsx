"use client";

import { useEffect, useRef } from "react";

function VisPanelToggle({ label, open, onToggle }) {
  return (
    <div className="tanpura-vis-head">
      <span className="section-label">{label}</span>
      <button
        type="button"
        className="tanpura-vis-toggle"
        aria-expanded={open}
        onClick={onToggle}
      >
        {open ? "Hide" : "Show"}
      </button>
    </div>
  );
}

/**
 * Live waveform + FFT spectrum from tanpura analyser node.
 */
export default function TanpuraAnalyserDisplay({
  analyser,
  active,
  showWaveform = false,
  showSpectrum = false,
  onToggleWaveform,
  onToggleSpectrum,
}) {
  const waveRef = useRef(null);
  const specRef = useRef(null);
  const waveRafRef = useRef(null);
  const specRafRef = useRef(null);

  useEffect(() => {
    if (!active || !analyser || !showWaveform) return undefined;

    const waveCanvas = waveRef.current;
    if (!waveCanvas) return undefined;

    const waveCtx = waveCanvas.getContext("2d");
    const timeData = new Uint8Array(analyser.fftSize);

    const draw = () => {
      const w = waveCanvas.width;
      const h = waveCanvas.height;

      analyser.getByteTimeDomainData(timeData);
      waveCtx.fillStyle = "rgba(12, 10, 9, 0.85)";
      waveCtx.fillRect(0, 0, w, h);
      waveCtx.strokeStyle = "#c8922a";
      waveCtx.lineWidth = 1.5;
      waveCtx.beginPath();
      for (let i = 0; i < timeData.length; i++) {
        const x = (i / timeData.length) * w;
        const y = (timeData[i] / 255) * h;
        if (i === 0) waveCtx.moveTo(x, y);
        else waveCtx.lineTo(x, y);
      }
      waveCtx.stroke();

      waveRafRef.current = requestAnimationFrame(draw);
    };

    waveRafRef.current = requestAnimationFrame(draw);
    return () => {
      if (waveRafRef.current) cancelAnimationFrame(waveRafRef.current);
    };
  }, [analyser, active, showWaveform]);

  useEffect(() => {
    if (!active || !analyser || !showSpectrum) return undefined;

    const specCanvas = specRef.current;
    if (!specCanvas) return undefined;

    const specCtx = specCanvas.getContext("2d");
    const freqData = new Uint8Array(analyser.frequencyBinCount);

    const draw = () => {
      const sw = specCanvas.width;
      const sh = specCanvas.height;

      analyser.getByteFrequencyData(freqData);
      specCtx.fillStyle = "rgba(12, 10, 9, 0.85)";
      specCtx.fillRect(0, 0, sw, sh);
      const barW = sw / freqData.length;
      for (let i = 0; i < freqData.length; i++) {
        const barH = (freqData[i] / 255) * sh;
        const gold = i < 8 ? 0.9 : 0.45;
        specCtx.fillStyle = `rgba(200, 146, 42, ${gold})`;
        specCtx.fillRect(i * barW, sh - barH, barW + 0.5, barH);
      }

      specRafRef.current = requestAnimationFrame(draw);
    };

    specRafRef.current = requestAnimationFrame(draw);
    return () => {
      if (specRafRef.current) cancelAnimationFrame(specRafRef.current);
    };
  }, [analyser, active, showSpectrum]);

  const canvasReady = active && analyser;

  return (
    <div className="tanpura-analyser-grid">
      <div className="tanpura-analyser-panel">
        <VisPanelToggle
          label="Waveform"
          open={showWaveform}
          onToggle={onToggleWaveform}
        />
        {showWaveform && (
          canvasReady ? (
            <canvas ref={waveRef} className="tanpura-analyser-canvas" width={320} height={72} />
          ) : (
            <p className="tanpura-vis-placeholder">Start tanpura to view waveform</p>
          )
        )}
      </div>
      <div className="tanpura-analyser-panel">
        <VisPanelToggle
          label="Spectrum"
          open={showSpectrum}
          onToggle={onToggleSpectrum}
        />
        {showSpectrum && (
          canvasReady ? (
            <canvas ref={specRef} className="tanpura-analyser-canvas" width={320} height={72} />
          ) : (
            <p className="tanpura-vis-placeholder">Start tanpura to view spectrum</p>
          )
        )}
      </div>
    </div>
  );
}
