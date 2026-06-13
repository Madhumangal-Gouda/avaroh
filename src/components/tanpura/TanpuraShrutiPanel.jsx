"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { detectPitch, freqToSwara, centsFromTarget, smoothFreq, medianFreq } from "@/lib/pitch";

/**
 * Optional mic shruti check against Sa (or drone note Hz).
 */
export default function TanpuraShrutiPanel({ targetHz, enabled }) {
  const [active, setActive] = useState(false);
  const [readout, setReadout] = useState(null);
  const [clarity, setClarity] = useState(0);
  const streamRef = useRef(null);
  const ctxRef = useRef(null);
  const rafRef = useRef(null);
  const historyRef = useRef([]);

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    ctxRef.current?.close();
    streamRef.current = null;
    ctxRef.current = null;
    setActive(false);
    setReadout(null);
  }, []);

  useEffect(() => {
    if (!enabled || !active || !targetHz) return undefined;

    let cancelled = false;

    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        await ctx.resume();
        ctxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 8192;
        source.connect(analyser);
        const buf = new Float32Array(analyser.fftSize);

        const tick = () => {
          if (!ctxRef.current) return;
          analyser.getFloatTimeDomainData(buf);
          const { freq, clarity: c } = detectPitch(buf, ctx.sampleRate);
          setClarity(Math.round(c * 100));
          if (freq > 0 && c > 0.35 && targetHz) {
            historyRef.current = smoothFreq(historyRef.current, freq, c);
            const stable = medianFreq(historyRef.current);
            if (stable > 0) {
              const sw = freqToSwara(stable, targetHz);
              const cents = centsFromTarget(stable, targetHz);
              setReadout({ swar: sw.swar, freq: Math.round(stable), cents, ok: Math.abs(cents) <= 8 });
            }
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        setActive(false);
      }
    })();

    return () => {
      cancelled = true;
      stop();
    };
  }, [enabled, active, targetHz, stop]);

  useEffect(() => () => stop(), [stop]);

  if (!enabled) return null;

  return (
    <div className="tanpura-shruti-panel glass-panel">
      <div className="tanpura-shruti-header">
        <span className="section-label">Shruti check</span>
        <button type="button" className={`chip ${active ? "selected" : ""}`} onClick={() => (active ? stop() : setActive(true))}>
          {active ? "Stop mic" : "Listen"}
        </button>
      </div>
      {active && !readout && <p className="tanpura-shruti-hint">Hum Sa… signal {clarity}%</p>}
      {readout && (
        <div className="tanpura-shruti-readout">
          <span className={`tanpura-shruti-swar ${readout.ok ? "in-tune" : "out-tune"}`}>{readout.swar}</span>
          <span>{readout.freq} Hz · {readout.cents > 0 ? "+" : ""}{readout.cents}¢</span>
        </div>
      )}
    </div>
  );
}
