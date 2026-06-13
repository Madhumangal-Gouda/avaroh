"use client";

import { useEffect, useRef, useState } from "react";
import { VOICE_WARMUP } from "@/lib/voice/exercises.js";

export default function VoiceExerciseGuide() {
  const [stepIndex, setStepIndex] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const intervalRef = useRef(null);

  const step = VOICE_WARMUP[stepIndex];
  const totalSteps = VOICE_WARMUP.length;

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const clearTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const startStep = (index = stepIndex) => {
    clearTimer();
    setDone(false);
    setStepIndex(index);
    const sec = VOICE_WARMUP[index].durationSec;
    setRemaining(sec);
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearTimer();
          setRunning(false);
          if (index < totalSteps - 1) {
            setTimeout(() => startStep(index + 1), 800);
          } else {
            setDone(true);
          }
          return 0;
        }
        return r - 1;
      });
    }, 1000);
  };

  const stop = () => {
    clearTimer();
    setRunning(false);
    setRemaining(0);
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <figure className="illustration voice-exercise-guide">
      <figcaption className="illustration-caption">
        Guided warm-up · {totalSteps} steps · ~{Math.ceil(VOICE_WARMUP.reduce((a, x) => a + x.durationSec, 0) / 60)} min
      </figcaption>

      <div className="voice-exercise-progress">
        {VOICE_WARMUP.map((s, i) => (
          <span
            key={s.id}
            className={`voice-exercise-dot ${i < stepIndex ? "done" : ""} ${i === stepIndex ? "current" : ""}`}
            title={s.title}
          />
        ))}
      </div>

      <div className="voice-exercise-step card" style={{ margin: "0.75rem 0", padding: "1rem" }}>
        <div className="section-label">
          Step {stepIndex + 1} of {totalSteps} · {step.register}
        </div>
        <h3 style={{ margin: "0.25rem 0 0.5rem", fontSize: "1.05rem" }}>{step.title}</h3>
        <p style={{ fontSize: "0.88rem", color: "var(--text-soft)", margin: "0 0 1rem" }}>{step.instruction}</p>
        <div className="voice-exercise-timer">{running || remaining > 0 ? formatTime(remaining) : formatTime(step.durationSec)}</div>
      </div>

      <div className="voice-exercise-actions">
        {!running && !done && (
          <button type="button" className="btn btn-primary" onClick={() => startStep(stepIndex)}>
            {stepIndex === 0 && remaining === 0 ? "Start warm-up" : "Resume step"}
          </button>
        )}
        {running && (
          <button type="button" className="btn btn-secondary" onClick={stop}>
            Pause
          </button>
        )}
        {!running && stepIndex > 0 && !done && (
          <button type="button" className="btn btn-ghost" onClick={() => { stop(); setStepIndex((i) => i - 1); setRemaining(0); }}>
            Previous
          </button>
        )}
        {!running && stepIndex < totalSteps - 1 && !done && (
          <button type="button" className="btn btn-ghost" onClick={() => { stop(); setStepIndex((i) => i + 1); setRemaining(0); }}>
            Skip to next
          </button>
        )}
      </div>

      {done && (
        <p className="callout" style={{ marginTop: "0.75rem" }}>
          Warm-up complete — proceed to alankars or palte. Never skip this before demanding taar saptak.
        </p>
      )}
    </figure>
  );
}
