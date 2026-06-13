"use client";

import { useEffect, useRef, useState } from "react";
import { BREATHING_PATTERNS } from "@/lib/breathing/index.js";

const PHASE_LABELS = {
  inhale: "Inhale",
  hold: "Hold",
  exhale: "Exhale",
  holdAfter: "Hold",
};

function buildPhases(p) {
  const q = [{ name: "inhale", sec: p.inhale }];
  if (p.hold) q.push({ name: "hold", sec: p.hold });
  q.push({ name: "exhale", sec: p.exhale });
  if (p.holdAfter) q.push({ name: "holdAfter", sec: p.holdAfter });
  return q;
}

export default function BreathingExercise() {
  const [patternId, setPatternId] = useState("riyaz");
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState("inhale");
  const [remaining, setRemaining] = useState(0);
  const [cycle, setCycle] = useState(1);
  const [done, setDone] = useState(false);
  const intervalRef = useRef(null);
  const phaseIndexRef = useRef(0);
  const cycleRef = useRef(1);

  const pattern = BREATHING_PATTERNS.find((p) => p.id === patternId) || BREATHING_PATTERNS[1];
  const phases = buildPhases(pattern);

  const clearTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const start = () => {
    clearTimer();
    setDone(false);
    cycleRef.current = 1;
    phaseIndexRef.current = 0;
    setCycle(1);
    setPhase(phases[0].name);
    setRemaining(phases[0].sec);
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return undefined;
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r > 1) return r - 1;

        const queue = buildPhases(pattern);
        let nextIdx = phaseIndexRef.current + 1;
        if (nextIdx >= queue.length) {
          if (cycleRef.current >= pattern.cycles) {
            clearTimer();
            setRunning(false);
            setDone(true);
            return 0;
          }
          cycleRef.current += 1;
          setCycle(cycleRef.current);
          nextIdx = 0;
        }
        phaseIndexRef.current = nextIdx;
        setPhase(queue[nextIdx].name);
        return queue[nextIdx].sec;
      });
    }, 1000);
    return () => clearTimer();
  }, [running, pattern]);

  useEffect(() => () => clearTimer(), []);

  const scale = phase === "inhale" ? 1.15 : phase === "exhale" ? 0.85 : 1;

  return (
    <figure className="illustration breathing-exercise">
      <figcaption className="illustration-caption">Diaphragmatic breathing — follow the circle</figcaption>

      <div className="chip-group" style={{ justifyContent: "center", marginBottom: "0.75rem" }}>
        {BREATHING_PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`chip ${patternId === p.id ? "selected" : ""}`}
            disabled={running}
            onClick={() => setPatternId(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <p style={{ fontSize: "0.82rem", color: "var(--text-soft)", textAlign: "center", marginBottom: "1rem" }}>
        {pattern.desc}
      </p>

      <div className="breathing-visual">
        <div
          className={`breathing-circle ${running ? "active" : ""} phase-${phase}`}
          style={{ transform: `scale(${running || done ? scale : 1})` }}
        >
          <span className="breathing-phase">{running || done ? PHASE_LABELS[phase] : "Ready"}</span>
          <span className="breathing-count">{running ? remaining : pattern.inhale}</span>
        </div>
      </div>

      <p style={{ textAlign: "center", fontSize: "0.78rem", color: "var(--text-muted)" }}>
        Cycle {Math.min(cycle, pattern.cycles)} / {pattern.cycles}
      </p>

      <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "0.75rem" }}>
        {!running && !done && (
          <button type="button" className="btn btn-primary" onClick={start}>
            Start breathing
          </button>
        )}
        {running && (
          <button type="button" className="btn btn-secondary" onClick={() => { clearTimer(); setRunning(false); }}>
            Stop
          </button>
        )}
        {done && (
          <button type="button" className="btn btn-primary" onClick={start}>
            Repeat
          </button>
        )}
      </div>

      {done && (
        <p className="callout" style={{ marginTop: "0.75rem" }}>
          Breathing complete — start tanpura and Ch 16 warm-up, then sargam.
        </p>
      )}
    </figure>
  );
}
